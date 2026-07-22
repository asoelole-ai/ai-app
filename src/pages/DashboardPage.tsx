import React from 'react';
import { UserProfile, OrderItem } from '../types';
import { formatRupiah } from '../services/tiktokService';
import { 
  Wallet, Plus, ShoppingBag, History, User, Eye, Heart, UserPlus, 
  TrendingUp, Activity, CheckCircle2, Clock, ShieldCheck, ArrowRight, Sparkles 
} from 'lucide-react';

interface DashboardPageProps {
  user: UserProfile;
  orders: OrderItem[];
  setActiveTab: (tab: string) => void;
  onOpenTopUp: () => void;
  onSelectOrder: (orderId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  user,
  orders,
  setActiveTab,
  onOpenTopUp,
  onSelectOrder
}) => {
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === 'Completed').length;
  const processingOrders = orders.filter(o => o.status === 'Processing' || o.status === 'In Progress').length;
  const totalSpent = orders.reduce((acc, curr) => acc + curr.price, 0);

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-gradient-to-tr from-pink-500/10 via-cyan-500/10 to-purple-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AKUN AKTIF & SALDO TERHUBUNG</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Selamat datang, <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400">{user.name}</span>!
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
              Panel Layanan TikTok Boost Resmi. Gunakan saldo Anda untuk memperbanyak Views, Likes, atau Followers TikTok secara otomatis.
            </p>
          </div>

          {/* Balance Widget Card */}
          <div className="bg-slate-950/90 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between min-w-[280px] shadow-xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold mb-2">
              <span className="flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-emerald-400" />
                SALDO UTAMA
              </span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                Aktif
              </span>
            </div>

            <div className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight my-1">
              {formatRupiah(user.balance)}
            </div>

            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-900">
              <button
                onClick={onOpenTopUp}
                className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Isi Saldo</span>
              </button>
              <button
                onClick={() => setActiveTab('buy')}
                className="flex-1 py-2 px-3 bg-gradient-to-r from-pink-500 to-rose-600 hover:opacity-90 text-white font-black text-xs rounded-xl transition-opacity flex items-center justify-center gap-1.5 shadow-md shadow-pink-500/10"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Beli Boost</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <button
          onClick={() => setActiveTab('buy')}
          className="group text-left p-6 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-pink-500/50 transition-all shadow-xl relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-pink-500/25">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-white group-hover:text-pink-400 transition-colors flex items-center gap-2">
            <span>Beli Boost TikTok</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Pilih paket Views, Likes, atau Followers sesuai kebutuhan konten Anda.
          </p>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className="group text-left p-6 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all shadow-xl relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-cyan-500/25">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-white group-hover:text-cyan-400 transition-colors flex items-center gap-2">
            <span>Riwayat Order</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Pantau status proses pengiriman boost & estimasi waktu selesai.
          </p>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className="group text-left p-6 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all shadow-xl relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/25">
            <User className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-white group-hover:text-emerald-400 transition-colors flex items-center gap-2">
            <span>Profil & Saldo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Lihat detail informasi akun & isi ulang saldo menggunakan QRIS/Bank.
          </p>
        </button>

      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center flex-shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Order</div>
            <div className="text-xl font-black text-white">{totalOrders}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dalam Proses</div>
            <div className="text-xl font-black text-amber-400">{processingOrders}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Selesai</div>
            <div className="text-xl font-black text-emerald-400">{completedOrders}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Transaksi</div>
            <div className="text-xl font-black text-cyan-400">{formatRupiah(totalSpent)}</div>
          </div>
        </div>

      </div>

      {/* TikTok API Health Indicator */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 absolute top-0 right-0 animate-ping" />
          </div>
          <div>
            <div className="font-extrabold text-white flex items-center gap-2">
              <span>Server API TikTok Gateway v2</span>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px]">
                ONLINE (99.9%)
              </span>
            </div>
            <div className="text-slate-400 text-[11px]">
              Koneksi terhubung langsung dengan Graph API & Server Node Jakarta #1
            </div>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('buy')}
          className="hidden sm:flex items-center gap-1.5 text-xs text-pink-400 font-extrabold hover:underline"
        >
          <span>Uji Coba Order</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-white">Pesanan Terbaru</h2>
            <p className="text-xs text-slate-400">Daftar order boost TikTok yang pernah Anda pesan</p>
          </div>
          {orders.length > 0 ? (
            <button
              onClick={() => setActiveTab('history')}
              className="text-xs text-pink-400 hover:text-pink-300 font-bold flex items-center gap-1"
            >
              <span>Lihat Semua ({orders.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>

        {recentOrders.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-slate-800 rounded-2xl">
            <Sparkles className="w-10 h-10 text-slate-600 mx-auto mb-2 animate-bounce" />
            <p className="text-sm font-bold text-slate-300">Belum ada pesanan</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
              Gunakan saldo gratis Rp50.000 Anda untuk mencoba memesan Views, Likes, atau Followers TikTok sekarang!
            </p>
            <button
              onClick={() => setActiveTab('buy')}
              className="py-2.5 px-5 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-pink-500/20 hover:opacity-95 transition-opacity"
            >
              Beli Boost Sekarang
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                  <th className="py-3 px-3">Order ID</th>
                  <th className="py-3 px-3">Layanan</th>
                  <th className="py-3 px-3">Jumlah</th>
                  <th className="py-3 px-3">Harga</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-3 font-mono font-bold text-pink-400">
                      {order.id}
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-white capitalize flex items-center gap-1.5">
                      {order.category === 'views' && <Eye className="w-3.5 h-3.5 text-cyan-400" />}
                      {order.category === 'likes' && <Heart className="w-3.5 h-3.5 text-pink-400" />}
                      {order.category === 'followers' && <UserPlus className="w-3.5 h-3.5 text-purple-400" />}
                      <span>TikTok {order.category}</span>
                    </td>
                    <td className="py-3.5 px-3 font-extrabold text-slate-200">
                      {order.quantity.toLocaleString('id-ID')}
                    </td>
                    <td className="py-3.5 px-3 font-bold text-slate-300">
                      {formatRupiah(order.price)}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        order.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'Completed' ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`} />
                        {order.status === 'Completed' ? 'Completed' : 'Processing'}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => onSelectOrder(order.id)}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg text-xs font-extrabold border border-slate-700 transition-colors"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
