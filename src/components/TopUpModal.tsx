import React, { useState } from 'react';
import { UserProfile } from '../types';
import { topUpBalance } from '../services/storageService';
import { formatRupiah } from '../services/tiktokService';
import { X, Wallet, Plus, CheckCircle2, QrCode, CreditCard, Zap } from 'lucide-react';

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onBalanceUpdated: (user: UserProfile) => void;
}

export const TopUpModal: React.FC<TopUpModalProps> = ({
  isOpen,
  onClose,
  user,
  onBalanceUpdated
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(50000);
  const [selectedMethod, setSelectedMethod] = useState<'QRIS' | 'BCA' | 'Mandiri' | 'DANA' | 'OVO'>('QRIS');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleTopUp = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = topUpBalance(user.id, selectedAmount);
    onBalanceUpdated(updated);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white">Isi Ulang Saldo Instant</h2>
            <p className="text-xs text-slate-400">Saldo saat ini: <strong className="text-emerald-400">{formatRupiah(user.balance)}</strong></p>
          </div>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-base font-black text-white">Deposit {formatRupiah(selectedAmount)} Berhasil!</h3>
            <p className="text-xs text-slate-400">Saldo Anda otomatis terisi dan siap digunakan.</p>
          </div>
        ) : (
          <form onSubmit={handleTopUp} className="space-y-5">
            
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">Pilih Nominal Saldo</label>
              <div className="grid grid-cols-3 gap-2">
                {[10000, 25000, 50000, 100000, 250000, 500000].map((amount) => {
                  const isSelected = selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setSelectedAmount(amount)}
                      className={`py-2.5 px-2 rounded-xl border text-center text-xs transition-all ${
                        isSelected
                          ? 'bg-slate-950 border-emerald-500 text-emerald-400 font-extrabold ring-2 ring-emerald-500/30'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-950'
                      }`}
                    >
                      {formatRupiah(amount)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">Metode Pembayaran</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'QRIS', label: 'QRIS Instant' },
                  { id: 'BCA', label: 'BCA Transfer' },
                  { id: 'DANA', label: 'E-Wallet DANA' },
                  { id: 'OVO', label: 'E-Wallet OVO' }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id as any)}
                    className={`py-2 px-3 rounded-xl border text-left font-bold transition-all ${
                      selectedMethod === m.id
                        ? 'bg-slate-950 border-cyan-500 text-cyan-400'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Tambah Saldo {formatRupiah(selectedAmount)}</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
