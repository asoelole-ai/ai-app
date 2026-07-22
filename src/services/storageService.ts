import { UserProfile, OrderItem, BoostPackage, TikTokLinkInfo, OrderLog } from '../types';

const USER_SESSION_KEY = 'tiktok_boost_active_user';
const USERS_LIST_KEY = 'tiktok_boost_users';
const ORDERS_KEY = 'tiktok_boost_orders';

// Default Demo User with Rp 50,000 initial bonus
const DEFAULT_DEMO_USER: UserProfile = {
  id: 'user-demo-1',
  name: 'Budi TikToker',
  phone: '081234567890',
  balance: 50000,
  registeredAt: new Date().toISOString()
};

export function getActiveUser(): UserProfile {
  const data = localStorage.getItem(USER_SESSION_KEY);
  if (!data) {
    // Auto initialize demo account with free Rp 50.000 bonus
    setActiveUser(DEFAULT_DEMO_USER);
    return DEFAULT_DEMO_USER;
  }
  try {
    return JSON.parse(data);
  } catch {
    setActiveUser(DEFAULT_DEMO_USER);
    return DEFAULT_DEMO_USER;
  }
}

export function setActiveUser(user: UserProfile): void {
  localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
  updateUserInList(user);
}

export function registerUser(name: string, phone: string, password?: string): { user: UserProfile; isNew: boolean } {
  const users = getAllUsers();
  const existing = users.find(u => u.phone === phone);

  if (existing) {
    setActiveUser(existing);
    return { user: existing, isNew: false };
  }

  const newUser: UserProfile = {
    id: `user-${Date.now()}`,
    name,
    phone,
    balance: 50000, // FREE Rp 50.000 bonus on registration
    registeredAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
  setActiveUser(newUser);

  return { user: newUser, isNew: true };
}

export function loginUser(phone: string): UserProfile | null {
  const users = getAllUsers();
  const user = users.find(u => u.phone === phone);
  if (user) {
    setActiveUser(user);
    return user;
  }
  return null;
}

export function logoutUser(): void {
  localStorage.removeItem(USER_SESSION_KEY);
}

export function getAllUsers(): UserProfile[] {
  const data = localStorage.getItem(USERS_LIST_KEY);
  if (!data) {
    return [DEFAULT_DEMO_USER];
  }
  try {
    return JSON.parse(data);
  } catch {
    return [DEFAULT_DEMO_USER];
  }
}

function updateUserInList(user: UserProfile): void {
  const users = getAllUsers();
  const index = users.findIndex(u => u.id === user.id);
  if (index >= 0) {
    users[index] = user;
  } else {
    users.push(user);
  }
  localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
}

export function topUpBalance(userId: string, amount: number): UserProfile {
  const user = getActiveUser();
  user.balance += amount;
  setActiveUser(user);
  return user;
}

// ORDER MANAGEMENT
export function getOrders(userId?: string): OrderItem[] {
  const data = localStorage.getItem(ORDERS_KEY);
  let orders: OrderItem[] = [];
  if (data) {
    try {
      orders = JSON.parse(data);
    } catch {
      orders = [];
    }
  }

  if (userId) {
    return orders.filter(o => o.userId === userId);
  }
  return orders;
}

export function getOrderById(orderId: string): OrderItem | null {
  const orders = getOrders();
  return orders.find(o => o.id === orderId) || null;
}

export function saveOrders(orders: OrderItem[]): void {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function createOrder(
  pkg: BoostPackage,
  tiktokUrl: string,
  linkInfo: TikTokLinkInfo
): { success: boolean; order?: OrderItem; message: string; remainingBalance?: number } {
  const user = getActiveUser();

  // Check balance
  if (user.balance < pkg.price) {
    return {
      success: false,
      message: `Saldo tidak cukup! Saldo Anda saat ini ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(user.balance)}, sedangkan total tagihan ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(pkg.price)}.`
    };
  }

  // Deduct balance
  user.balance -= pkg.price;
  setActiveUser(user);

  const now = new Date();
  const estimatedCompletion = new Date(now.getTime() + pkg.estimatedTimeMin * 60 * 1000);

  const initialLog: OrderLog = {
    timestamp: new Date().toLocaleTimeString('id-ID'),
    message: `[API TikTok] Pesanan baru diterima. Mengirim request boost ${pkg.quantity.toLocaleString('id-ID')} ${pkg.category.toUpperCase()} ke server node TikTok Gateway.`,
    type: 'info'
  };

  const newOrder: OrderItem = {
    id: `TTB-${Math.floor(100000 + Math.random() * 900000)}`,
    userId: user.id,
    category: pkg.category,
    packageId: pkg.id,
    packageName: `${pkg.quantity.toLocaleString('id-ID')} ${pkg.category.charAt(0).toUpperCase() + pkg.category.slice(1)}`,
    quantity: pkg.quantity,
    price: pkg.price,
    tiktokUrl,
    linkInfo,
    status: 'Processing',
    progressPercent: 10,
    createdAt: now.toISOString(),
    estimatedCompletionAt: estimatedCompletion.toISOString(),
    logs: [
      initialLog,
      {
        timestamp: new Date().toLocaleTimeString('id-ID'),
        message: `Saldo terpotong ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(pkg.price)}. Sisa saldo: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(user.balance)}.`,
        type: 'success'
      }
    ]
  };

  const orders = getOrders();
  orders.unshift(newOrder);
  saveOrders(orders);

  return {
    success: true,
    order: newOrder,
    remainingBalance: user.balance,
    message: 'Pesanan berhasil dibuat!'
  };
}

// Simulation background update
export function updateSimulatedOrdersProgress(): void {
  const orders = getOrders();
  if (orders.length === 0) return;

  let modified = false;
  const updatedOrders = orders.map(order => {
    if (order.status === 'Completed') return order;

    modified = true;
    let newProgress = order.progressPercent + Math.floor(Math.random() * 25) + 15;
    let newStatus: OrderItem['status'] = order.status;
    let newLogs = [...order.logs];

    if (newProgress >= 100) {
      newProgress = 100;
      newStatus = 'Completed';
      newLogs.push({
        timestamp: new Date().toLocaleTimeString('id-ID'),
        message: `[API TikTok] Delivery selesai 100%! Total ${order.quantity.toLocaleString('id-ID')} ${order.category} berhasil terkirim ke target link.`,
        type: 'success'
      });
    } else {
      newStatus = 'In Progress';
      if (order.status === 'Processing') {
        newLogs.push({
          timestamp: new Date().toLocaleTimeString('id-ID'),
          message: `[API TikTok] Node server terhubung. Mulai mengirim ${order.category}... (${newProgress}% selesai)`,
          type: 'info'
        });
      }
    }

    return {
      ...order,
      progressPercent: newProgress,
      status: newStatus as OrderItem['status'],
      logs: newLogs,
      completedAt: newStatus === 'Completed' ? new Date().toISOString() : undefined
    };
  });

  if (modified) {
    saveOrders(updatedOrders);
  }
}
