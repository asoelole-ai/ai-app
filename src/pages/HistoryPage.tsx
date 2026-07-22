import React, { useState } from 'react';
import { OrderItem, OrderCategory, OrderStatus } from '../types';
import { formatRupiah } from '../services/tiktokService';
import { 
  History, Search, Filter, Eye, Heart, UserPlus, 
  Clock, CheckCircle2, ExternalLink, ArrowRight, ShoppingBag 
} from 'lucide-react';

interface HistoryPageProps {
  orders: OrderItem[];
  onSelectOrder: (orderId: string) => void;
  onGoToBuy: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  orders,
  onSelectOrder,
  onGoToBuy
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.tiktokUrl.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.linkInfo?.username && order.linkInfo.username.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = categoryFilter === 'all' || order.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-2">
            <History className="w-4 h-4 text-cyan-400" />
            <span>RIWAYAT ORDER TIKTOK BOOST</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Semua Transaksi ({orders.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Daftar pesanan Views, Likes, dan Followers yang pernah Anda pesan sebelumnya.
          </p>
        </div>

        <button
          onClick={onGoToBuy}
          className="px-4 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 hover:opacity-95 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-pink-500/20 transition-opacity flex items-center justify-center gap-2 self-start md:self-auto"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Buat Pesanan Baru</span>
        </button>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-3">
        
        {/* Search Box */}
        <div className="md:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari berdasarkan Order ID (misal: TTB-12345) atau username..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
          />
        </div>

        {/* Category Filter */}
        <div className="md:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
          >
            <option value="all">Semua Kategori</option>
            <option value="views">TikTok Views</option>
            <option value="likes">TikTok Likes</option>
            <option value="followers">TikTok Followers</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
          >
            <option value="all">Semua Status</option>
            <option value="Processing">Processing / In Progress</option>
            <option value="Completed">Completed (Selesai)</option>
          </select>
        </div>

      </div>

      {/* Orders Table / Cards */}
      {filteredOrders.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
          <History className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-black text-white">Tidak Ada Pesanan Ditemukan</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
              ? 'Coba ubah kata kunci pencarian atau filter status untuk menemukan pesanan Anda.'
              : 'Anda belum pernah memesan boost. Gunakan saldo gratis Rp50.000 Anda sekarang!'}
          </p>
          <button
            onClick={onGoToBuy}
            className="px-4 py-2 bg-pink-500 hover:bg-pink-400 text-white font-extrabold text-xs rounded-xl transition-colors inline-flex items-center gap-1.5"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Mulai Beli Boost</span>
          </button>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400 font-bold uppercase text-[10px]">
                  <th className="py-3.5 px-4">Order ID & Tanggal</th>
                  <th className="py-3.5 px-4">Layanan & Target Link</th>
                  <th className="py-3.5 px-4">Jumlah Target</th>
                  <th className="py-3.5 px-4">Total Harga</th>
                  <th className="py-3.5 px-4">Progress</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-800/50 transition-colors">
                    
                    {/* ID & Date */}
                    <td className="py-4 px-4">
                      <div className="font-mono font-bold text-pink-400 text-xs">
                        #{order.id}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}
                      </div>
                    </td>

                    {/* Service & Link */}
                    <td className="py-4 px-4 max-w-xs">
                      <div className="font-bold text-white capitalize flex items-center gap-1.5">
                        {order.category === 'views' && <Eye className="w-3.5 h-3.5 text-cyan-400" />}
                        {order.category === 'likes' && <Heart className="w-3.5 h-3.5 text-pink-400" />}
                        {order.category === 'followers' && <UserPlus className="w-3.5 h-3.5 text-purple-400" />}
                        <span>TikTok {order.category}</span>
                      </div>
                      <div className="text-[11px] font-mono text-cyan-400 truncate mt-0.5" title={order.tiktokUrl}>
                        @{order.linkInfo?.username || 'user'} • {order.tiktokUrl}
                      </div>
                    </td>

                    {/* Quantity */}
                    <td className="py-4 px-4 font-extrabold text-white">
                      {order.quantity.toLocaleString('id-ID')}
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 font-bold text-emerald-400">
                      {formatRupiah(order.price)}
                    </td>

                    {/* Progress */}
                    <td className="py-4 px-4">
                      <div className="w-24">
                        <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-1">
                          <span>{order.progressPercent}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-pink-500 to-cyan-400 rounded-full"
                            style={{ width: `${order.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        order.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'Completed' ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`} />
                        {order.status === 'Completed' ? 'Completed' : 'Processing'}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => onSelectOrder(order.id)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-white rounded-lg text-xs font-extrabold border border-slate-700 transition-colors inline-flex items-center gap-1"
                      >
                        <span>Detail</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
