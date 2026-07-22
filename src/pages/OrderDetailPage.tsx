import React, { useState, useEffect } from 'react';
import { OrderItem } from '../types';
import { getOrderById, updateSimulatedOrdersProgress } from '../services/storageService';
import { formatRupiah } from '../services/tiktokService';
import { 
  CheckCircle2, Clock, ExternalLink, ArrowLeft, RefreshCw, 
  Terminal, ShieldCheck, Activity, Eye, Heart, UserPlus, Sparkles 
} from 'lucide-react';

interface OrderDetailPageProps {
  orderId: string;
  onBack: () => void;
  onOrderAgain: () => void;
}

export const OrderDetailPage: React.FC<OrderDetailPageProps> = ({
  orderId,
  onBack,
  onOrderAgain
}) => {
  const [order, setOrder] = useState<OrderItem | null>(null);

  useEffect(() => {
    const current = getOrderById(orderId);
    setOrder(current);

    // Live polling timer to simulate real-time progress updates
    const interval = setInterval(() => {
      updateSimulatedOrdersProgress();
      const updated = getOrderById(orderId);
      if (updated) {
        setOrder(updated);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [orderId]);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Pesanan Tidak Ditemukan</h2>
        <p className="text-xs text-slate-400">Order ID #{orderId} tidak ada atau telah dihapus.</p>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold"
        >
          Kembali ke Riwayat Order
        </button>
      </div>
    );
  }

  // Calculate remaining time simulation
  const now = new Date();
  const estimatedEnd = new Date(order.estimatedCompletionAt);
  const diffMs = estimatedEnd.getTime() - now.getTime();
  const diffMin = Math.max(0, Math.ceil(diffMs / (1000 * 60)));

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Top Header Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Riwayat Order</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              updateSimulatedOrdersProgress();
              const refreshed = getOrderById(orderId);
              if (refreshed) setOrder(refreshed);
            }}
            className="p-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
            title="Muat Ulang Status API"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            <span className="hidden sm:inline">Refresh Status</span>
          </button>
        </div>
      </div>

      {/* Main Order Status Card */}
      <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-pink-500/10 via-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">DETAIL ORDER</span>
              <span className="font-mono text-xs font-black text-pink-400 bg-pink-500/10 border border-pink-500/20 px-2 py-0.5 rounded">
                #{order.id}
              </span>
            </div>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              {order.packageName}
            </h1>
            <p className="text-xs text-slate-400">
              Dipesan pada {new Date(order.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
            </p>
          </div>

          {/* Status Badge */}
          <div className="flex flex-col sm:items-end">
            <span className="text-[10px] text-slate-500 uppercase font-bold mb-1">Status Pengerjaan</span>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black ${
              order.status === 'Completed'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                : 'bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-lg shadow-amber-500/10'
            }`}>
              <span className={`w-2 h-2 rounded-full ${order.status === 'Completed' ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`} />
              {order.status === 'Completed' ? 'Selesai (Completed)' : 'Proses (In Progress)'}
            </span>
          </div>
        </div>

        {/* Live Progress Bar Section */}
        <div className="space-y-2 bg-slate-950 p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              Progress Delivery TikTok API
            </span>
            <span className="text-cyan-400 font-extrabold text-sm">{order.progressPercent}%</span>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-pink-500 via-rose-500 to-cyan-400 rounded-full transition-all duration-500 relative"
              style={{ width: `${order.progressPercent}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
            <span>Terikirim: <strong className="text-white">{Math.round((order.progressPercent / 100) * order.quantity).toLocaleString('id-ID')}</strong> / {order.quantity.toLocaleString('id-ID')}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Estimasi tersisa: <strong className="text-amber-400">{order.status === 'Completed' ? '0 Menit' : `${diffMin} Menit`}</strong>
            </span>
          </div>
        </div>

        {/* Link Info Preview Box */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Target Link TikTok</span>
            <a
              href={order.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
            >
              <span>Buka Link TikTok</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-800 overflow-hidden flex-shrink-0 border border-slate-700">
              {order.linkInfo?.thumbnailUrl ? (
                <img src={order.linkInfo.thumbnailUrl} alt="Target" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-[10px]">
                  TikTok
                </div>
              )}
            </div>

            <div className="flex-1 overflow-hidden">
              <div className="text-xs font-bold text-white truncate">
                {order.linkInfo?.title || order.tiktokUrl}
              </div>
              <div className="text-[11px] font-mono text-cyan-400 truncate">
                @{order.linkInfo?.username || 'user'} • {order.tiktokUrl}
              </div>
            </div>
          </div>
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Kategori</div>
            <div className="text-xs font-extrabold text-white capitalize flex items-center gap-1 mt-0.5">
              {order.category === 'views' && <Eye className="w-3.5 h-3.5 text-cyan-400" />}
              {order.category === 'likes' && <Heart className="w-3.5 h-3.5 text-pink-400" />}
              {order.category === 'followers' && <UserPlus className="w-3.5 h-3.5 text-purple-400" />}
              <span>TikTok {order.category}</span>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Jumlah Target</div>
            <div className="text-xs font-extrabold text-white mt-0.5">
              {order.quantity.toLocaleString('id-ID')}
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Total Biaya</div>
            <div className="text-xs font-extrabold text-emerald-400 mt-0.5">
              {formatRupiah(order.price)}
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Garansi Refill</div>
            <div className="text-xs font-extrabold text-cyan-400 mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Garansi 30 Hari
            </div>
          </div>
        </div>

      </div>

      {/* Real-Time TikTok API Terminal Logs */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-3 font-mono">
        <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-900">
          <div className="flex items-center gap-2 font-bold text-white">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>TikTok API Console Real-Time Logs</span>
          </div>
          <span className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-emerald-400">
            Node Server #JKT-04
          </span>
        </div>

        <div className="space-y-2 text-xs max-h-48 overflow-y-auto pr-2">
          {order.logs && order.logs.length > 0 ? (
            order.logs.map((log, index) => (
              <div key={index} className="flex items-start gap-2 text-[11px] leading-relaxed">
                <span className="text-slate-600 font-bold">[{log.timestamp}]</span>
                <span className={log.type === 'success' ? 'text-emerald-400' : log.type === 'warning' ? 'text-amber-400' : 'text-slate-300'}>
                  {log.message}
                </span>
              </div>
            ))
          ) : (
            <div className="text-slate-600 text-[11px]">Memulai log koneksi API...</div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={onBack}
          className="px-5 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 font-bold text-xs rounded-xl transition-colors"
        >
          Lihat Semua Order
        </button>

        <button
          onClick={onOrderAgain}
          className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-600 hover:opacity-95 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-pink-500/20 transition-opacity flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Beli Boost Lagi</span>
        </button>
      </div>

    </div>
  );
};
