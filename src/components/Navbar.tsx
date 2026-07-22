import React from 'react';
import { UserProfile } from '../types';
import { formatRupiah } from '../services/tiktokService';
import { Wallet, Plus, LogOut, ShoppingBag, History, LayoutDashboard, User } from 'lucide-react';

interface NavbarProps {
  user: UserProfile | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenTopUp: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeTab,
  setActiveTab,
  onOpenTopUp,
  onLogout
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <button 
            onClick={() => setActiveTab(user ? 'dashboard' : 'index')}
            className="flex items-center gap-2 text-left focus:outline-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-rose-500 to-cyan-400 p-0.5 shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 text-xl tracking-tighter">
                TT
              </div>
            </div>
            <div>
              <div className="font-bold text-lg leading-none tracking-tight flex items-center gap-1.5">
                <span>TikTok</span>
                <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white uppercase tracking-wider">
                  Boost
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Panel SMM Official #1</p>
            </div>
          </button>

          {/* Navigation Links for Logged-In Users */}
          {user ? (
            <nav className="hidden md:flex items-center gap-1 bg-slate-800/60 p-1.5 rounded-xl border border-slate-700/50">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'dashboard'
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>

              <button
                onClick={() => setActiveTab('buy')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'buy'
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                Beli Boost
              </button>

              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'history'
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <History className="w-4 h-4" />
                Riwayat Order
              </button>
            </nav>
          ) : null}

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {/* Balance Pill */}
                <div className="flex items-center bg-slate-800 border border-slate-700/80 rounded-xl p-1 shadow-sm">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 text-slate-200">
                    <Wallet className="w-4 h-4 text-emerald-400" />
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold text-slate-400 leading-none">Saldo</span>
                      <span className="text-xs font-extrabold text-emerald-400 tracking-tight leading-snug">
                        {formatRupiah(user.balance)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={onOpenTopUp}
                    title="Tambah Saldo"
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold p-1.5 rounded-lg transition-colors shadow-sm flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                </div>

                {/* User Menu / Logout */}
                <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                      activeTab === 'profile'
                        ? 'bg-slate-800 text-cyan-400 border-cyan-500/50'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="hidden sm:inline font-semibold">{user.name.split(' ')[0]}</span>
                  </button>
                  <button
                    onClick={onLogout}
                    title="Keluar / Logout"
                    className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={() => setActiveTab('index')}
                className="bg-gradient-to-r from-pink-500 to-cyan-500 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-pink-500/20 hover:opacity-90 transition-opacity"
              >
                Masuk / Daftar
              </button>
            )}
          </div>

        </div>

        {/* Mobile Sub-Navigation Bar */}
        {user ? (
          <div className="md:hidden flex items-center justify-around py-2 border-t border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg ${
                activeTab === 'dashboard' ? 'text-pink-400 font-bold' : 'text-slate-400'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('buy')}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg ${
                activeTab === 'buy' ? 'text-pink-400 font-bold' : 'text-slate-400'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Beli Boost</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg ${
                activeTab === 'history' ? 'text-pink-400 font-bold' : 'text-slate-400'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Riwayat</span>
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg ${
                activeTab === 'profile' ? 'text-pink-400 font-bold' : 'text-slate-400'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profil</span>
            </button>
          </div>
        ) : null}

      </div>
    </header>
  );
};
