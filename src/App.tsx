import React, { useState, useEffect } from 'react';
import { UserProfile, OrderItem } from './types';
import { getActiveUser, getOrders, logoutUser, updateSimulatedOrdersProgress } from './services/storageService';
import { Navbar } from './components/Navbar';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { BuyPage } from './pages/BuyPage';
import { OrderDetailPage } from './pages/OrderDetailPage';
import { HistoryPage } from './pages/HistoryPage';
import { ProfilePage } from './pages/ProfilePage';
import { TopUpModal } from './components/TopUpModal';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(() => getActiveUser());
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [orders, setOrders] = useState<OrderItem[]>([]);

  // Load orders for active user
  const refreshUserDataAndOrders = () => {
    const active = getActiveUser();
    setUser(active);
    if (active) {
      const userOrders = getOrders(active.id);
      setOrders(userOrders);
    } else {
      setOrders([]);
    }
  };

  // Sync hash routing e.g. #dashboard.html -> dashboard view
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('buy') || hash.includes('buy.html')) {
        setActiveTab('buy');
      } else if (hash.includes('order-detail') || hash.includes('order-detail.html')) {
        setActiveTab('order-detail');
      } else if (hash.includes('history') || hash.includes('history.html')) {
        setActiveTab('history');
      } else if (hash.includes('dashboard') || hash.includes('dashboard.html')) {
        setActiveTab('dashboard');
      } else if (hash.includes('index') || hash.includes('index.html')) {
        if (!user) setActiveTab('index');
      }
    };

    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [user]);

  // Initial load & background updates interval
  useEffect(() => {
    refreshUserDataAndOrders();

    const interval = setInterval(() => {
      updateSimulatedOrdersProgress();
      if (user) {
        setOrders(getOrders(user.id));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [user?.id]);

  const handleAuthSuccess = (authUser: UserProfile) => {
    setUser(authUser);
    setActiveTab('dashboard');
    refreshUserDataAndOrders();
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setActiveTab('index');
  };

  const handleOrderSuccess = (newOrderId: string) => {
    refreshUserDataAndOrders();
    setSelectedOrderId(newOrderId);
    setActiveTab('order-detail');
  };

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    setActiveTab('order-detail');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col selection:bg-pink-500 selection:text-white">
      
      {/* Navbar */}
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.location.hash = `#${tab}.html`;
        }}
        onOpenTopUp={() => setIsTopUpOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Not Logged In View or Auth View */}
        {!user || activeTab === 'index' ? (
          <AuthPage onSuccess={handleAuthSuccess} />
        ) : (
          <>
            {/* Dashboard Page */}
            {activeTab === 'dashboard' && (
              <DashboardPage
                user={user}
                orders={orders}
                setActiveTab={(tab) => {
                  setActiveTab(tab);
                  window.location.hash = `#${tab}.html`;
                }}
                onOpenTopUp={() => setIsTopUpOpen(true)}
                onSelectOrder={handleSelectOrder}
              />
            )}

            {/* Buy Boost Page */}
            {activeTab === 'buy' && (
              <BuyPage
                user={user}
                onOrderSuccess={handleOrderSuccess}
                onOpenTopUp={() => setIsTopUpOpen(true)}
              />
            )}

            {/* Order Detail Page */}
            {activeTab === 'order-detail' && (
              <OrderDetailPage
                orderId={selectedOrderId || (orders.length > 0 ? orders[0].id : '')}
                onBack={() => setActiveTab('history')}
                onOrderAgain={() => setActiveTab('buy')}
              />
            )}

            {/* History Page */}
            {activeTab === 'history' && (
              <HistoryPage
                orders={orders}
                onSelectOrder={handleSelectOrder}
                onGoToBuy={() => setActiveTab('buy')}
              />
            )}

            {/* Profile & Saldo Page */}
            {activeTab === 'profile' && (
              <ProfilePage
                user={user}
                onUpdateUser={(updated) => {
                  setUser(updated);
                  refreshUserDataAndOrders();
                }}
                onLogout={handleLogout}
                onGoToBuy={() => setActiveTab('buy')}
              />
            )}
          </>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/90 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <div className="flex items-center justify-center gap-2 font-bold text-slate-400">
            <span>TikTok Boost Panel SMM Official</span>
            <span>•</span>
            <span className="text-emerald-400">Garansi Refill 100%</span>
          </div>
          <p>© {new Date().getFullYear()} TikTok Boost. Layanan Otomatis Server Node TikTok Gateway.</p>
        </div>
      </footer>

      {/* Quick Top-Up Modal */}
      {user ? (
        <TopUpModal
          isOpen={isTopUpOpen}
          onClose={() => setIsTopUpOpen(false)}
          user={user}
          onBalanceUpdated={(updatedUser) => {
            setUser(updatedUser);
            refreshUserDataAndOrders();
          }}
        />
      ) : null}

    </div>
  );
}
