export type OrderCategory = 'views' | 'likes' | 'followers';

export type OrderStatus = 'Processing' | 'In Progress' | 'Completed' | 'Failed';

export interface BoostPackage {
  id: string;
  category: OrderCategory;
  quantity: number;
  price: number; // in IDR
  estimatedTimeMin: number;
  estimatedTimeMax: number;
  badge?: string;
  description: string;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  balance: number; // in IDR
  registeredAt: string;
}

export interface TikTokLinkInfo {
  url: string;
  type: 'video' | 'profile';
  username?: string;
  videoId?: string;
  title?: string;
  thumbnailUrl?: string;
  isValid: boolean;
}

export interface OrderLog {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}

export interface OrderItem {
  id: string;
  userId: string;
  category: OrderCategory;
  packageId: string;
  packageName: string;
  quantity: number;
  price: number;
  tiktokUrl: string;
  linkInfo: TikTokLinkInfo;
  status: OrderStatus;
  progressPercent: number;
  createdAt: string;
  estimatedCompletionAt: string;
  completedAt?: string;
  logs: OrderLog[];
}

export interface TopUpRequest {
  id: string;
  userId: string;
  amount: number;
  method: 'QRIS' | 'BCA' | 'Mandiri' | 'DANA' | 'OVO';
  status: 'Success';
  timestamp: string;
}
