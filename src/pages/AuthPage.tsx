import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/storageService';
import { UserProfile } from '../types';
import { Gift, Zap, ShieldCheck, User, Phone, Lock, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface AuthPageProps {
  onSuccess: (user: UserProfile, isNew: boolean) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const [isRegister, setIsRegister] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!phone) {
      setErrorMsg('Masukkan nomor HP Anda.');
      return;
    }

    if (isRegister) {
      if (!name) {
        setErrorMsg('Masukkan Nama Lengkap Anda.');
        return;
      }
      if (!password || password.length < 4) {
        setErrorMsg('Kata sandi minimal 4 karakter.');
        return;
      }

      const { user, isNew } = registerUser(name, phone, password);
      onSuccess(user, isNew);
    } else {
      if (!password) {
        setErrorMsg('Masukkan kata sandi.');
        return;
      }
      const user = loginUser(phone);
      if (user) {
        onSuccess(user, false);
      } else {
        setErrorMsg('Nomor HP belum terdaftar. Silakan buat akun baru.');
      }
    }
  };

  const handleDemoLogin = () => {
    const { user, isNew } = registerUser('Budi TikToker', '081234567890', '123456');
    onSuccess(user, isNew);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-white relative overflow-hidden flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-tr from-pink-600/20 via-cyan-600/20 to-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-4xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Column: Hero Information */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-pink-500/30 text-pink-400 text-xs font-extrabold shadow-lg shadow-pink-500/10">
            <Gift className="w-4 h-4 text-pink-400 animate-bounce" />
            <span>PROMO PENDAFTARAN BARU</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Boost TikTok <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-400 to-cyan-400">Instan & Termurah</span> #1 Indonesia
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Tingkatkan Views, Likes, dan Followers TikTok Anda secara otomatis dengan server API berkecepatan tinggi. Garansi proses cepat & aman 100%.
          </p>

          {/* Bonus Highlight Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-emerald-500/40 shadow-xl shadow-emerald-500/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">BONUS SALDO GRATIS</div>
              <div className="text-lg font-black text-white">
                Dapatkan <span className="text-emerald-400 underline decoration-emerald-500 underline-offset-2">Saldo Rp 50.000</span> KREDIT GRATIS!
              </div>
              <p className="text-xs text-slate-400">Bisa langsung dipakai untuk beli Views, Likes, dan Followers saat daftar.</p>
            </div>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
              <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-200">Proses 5-60 Mnt</div>
              <div className="text-[10px] text-slate-400">Serentak Auto API</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-200">Tanpa Password</div>
              <div className="text-[10px] text-slate-400">Cukup Link Video</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
              <Gift className="w-5 h-5 text-pink-400 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-200">Harga Terjangkau</div>
              <div className="text-[10px] text-slate-400">Mulai Rp 3.000</div>
            </div>
          </div>

        </div>

        {/* Right Column: Auth Form */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl relative">
          
          {/* Form Tabs */}
          <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800 mb-6">
            <button
              type="button"
              onClick={() => { setIsRegister(true); setErrorMsg(''); }}
              className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
                isRegister
                  ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Daftar Baru
            </button>
            <button
              type="button"
              onClick={() => { setIsRegister(false); setErrorMsg(''); }}
              className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
                !isRegister
                  ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Masuk Akun
            </button>
          </div>

          <div className="mb-4">
            <h2 className="text-xl font-black text-white">
              {isRegister ? 'Buat Akun TikTok Boost' : 'Masuk ke Dashboard'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {isRegister
                ? 'Isi formulir di bawah ini untuk mengklaim saldo gratis Rp50.000.'
                : 'Masukkan nomor HP dan kata sandi yang telah terdaftar.'}
            </p>
          </div>

          {errorMsg ? (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0 animate-ping" />
              <span>{errorMsg}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister ? (
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required={isRegister}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>
              </div>
            ) : null}

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Nomor HP (WhatsApp)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="081234567890"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors"
                />
              </div>
            </div>

            {isRegister ? (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-slate-300 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Otomatis Dapat Saldo Rp 50.000</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Saldo langsung aktif di akun setelah menekan tombol daftar.
                </p>
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-cyan-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:opacity-95 transition-opacity shadow-xl shadow-pink-500/20 flex items-center justify-center gap-2"
            >
              <span>{isRegister ? 'Daftar & Klaim Rp 50.000' : 'Masuk Sekarang'}</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </form>

          {/* Quick Demo Button */}
          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <p className="text-[11px] text-slate-400 mb-2">Ingin mencoba tanpa isi formulir?</p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 text-xs font-extrabold transition-colors flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>Masuk dengan Akun Demo (Saldo Rp 50.000)</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
