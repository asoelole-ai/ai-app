import React, { useState } from 'react';
import { UserProfile } from '../types';
import { topUpBalance, logoutUser } from '../services/storageService';
import { formatRupiah } from '../services/tiktokService';
import { 
  User, Wallet, Plus, ShieldCheck, CheckCircle2, Phone, Calendar, 
  QrCode, CreditCard, Sparkles, LogOut, ArrowRight, Zap 
} from 'lucide-react';

interface ProfilePageProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
  onLogout: () => void;
  onGoToBuy: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  onUpdateUser,
  onLogout,
  onGoToBuy
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(50000);
  const [selectedMethod, setSelectedMethod] = useState<'QRIS' | 'BCA' | 'Mandiri' | 'DANA' | 'OVO'>('QRIS');
  const [isSuccessMessage, setIsSuccessMessage] = useState(false);

  const handleTopUp = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = topUpBalance(user.id, selectedAmount);
    onUpdateUser(updated);
    setIsSuccessMessage(true);

    setTimeout(() => {
      setIsSuccessMessage(false);
    }, 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-2">
          <User className="w-4 h-4 text-emerald-400" />
          <span>PROFIL & AKUN SMM</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Informasi Pengguna & Saldo
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Kelola saldo deposit, data akun, dan metode pembayaran Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Profile Card */}
        <div className="md:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-500 to-cyan-400 p-0.5 shadow-lg shadow-pink-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-black text-2xl text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <div>
                <h2 className="text-lg font-black text-white">{user.name}</h2>
                <p className="text-xs font-mono text-cyan-400">{user.phone}</p>
                <span className="inline-block mt-1 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                  Akun Terverifikasi
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800 text-xs">
              <div className="flex justify-between text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  Tanggal Bergabung:
                </span>
                <span className="font-bold text-white">
                  {new Date(user.registeredAt).toLocaleDateString('id-ID', { dateStyle: 'medium' })}
                </span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                  Keamanan Akun:
                </span>
                <span className="font-bold text-emerald-400">Tersambung (TLS)</span>
              </div>
            </div>

            {/* Current Balance Display */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Wallet className="w-3.5 h-3.5 text-emerald-400" />
                Saldo Aktif
              </div>
              <div className="text-2xl font-black text-emerald-400 tracking-tight">
                {formatRupiah(user.balance)}
              </div>
              <p className="text-[10px] text-slate-500">
                Saldo dapat digunakan sewaktu-waktu untuk memesan boost TikTok.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={onGoToBuy}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:opacity-95 text-white font-extrabold text-xs rounded-xl shadow-md transition-opacity flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Gunakan Saldo Beli Boost</span>
            </button>

            <button
              onClick={onLogout}
              className="w-full py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-400" />
              <span>Keluar dari Akun</span>
            </button>
          </div>
        </div>

        {/* Top-Up / Deposit Simulator */}
        <div className="md:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div>
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-400" />
              <span>Isi Ulang Saldo (Top Up Instant)</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Pilih nominal deposit untuk menambah saldo secara otomatis tanpa waktu tunggu.
            </p>
          </div>

          {isSuccessMessage ? (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 animate-bounce" />
              <div>
                <div className="text-sm font-black text-white">Deposit Berhasil!</div>
                <div>Saldo sebesar {formatRupiah(selectedAmount)} berhasil ditambahkan ke akun Anda.</div>
              </div>
            </div>
          ) : null}

          <form onSubmit={handleTopUp} className="space-y-6">
            
            {/* Amount Selection Grid */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">Pilih Nominal Deposit</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[10000, 25000, 50000, 100000, 250000, 500000].map((amount) => {
                  const isSelected = selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setSelectedAmount(amount)}
                      className={`py-3 px-3 rounded-2xl border text-center transition-all ${
                        isSelected
                          ? 'bg-slate-950 border-emerald-500 text-emerald-400 font-extrabold ring-2 ring-emerald-500/30'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-950'
                      }`}
                    >
                      <span className="text-xs block font-bold">{formatRupiah(amount)}</span>
                      {amount === 50000 && (
                        <span className="text-[9px] text-pink-400 font-extrabold block">Paling Laris</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">Metode Pembayaran</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'QRIS', label: 'QRIS Instant (All e-Wallet)', icon: QrCode },
                  { id: 'BCA', label: 'Bank BCA Transfer', icon: CreditCard },
                  { id: 'Mandiri', label: 'Bank Mandiri Transfer', icon: CreditCard },
                  { id: 'DANA', label: 'E-Wallet DANA', icon: Zap },
                  { id: 'OVO', label: 'E-Wallet OVO', icon: Zap }
                ].map((method) => {
                  const Icon = method.icon;
                  const isSelected = selectedMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setSelectedMethod(method.id as any)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        isSelected
                          ? 'bg-slate-950 border-cyan-500 text-cyan-400 font-extrabold'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-950'
                      }`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="text-xs">{method.id}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Proses Deposit {formatRupiah(selectedAmount)} Sekarang</span>
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};
