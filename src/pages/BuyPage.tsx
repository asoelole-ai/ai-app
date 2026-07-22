import React, { useState, useEffect } from 'react';
import { UserProfile, OrderCategory, BoostPackage, TikTokLinkInfo } from '../types';
import { BOOST_PACKAGES, CATEGORY_INFO } from '../data/packages';
import { createOrder } from '../services/storageService';
import { parseTikTokUrl, fetchTikTokMetaData, formatRupiah } from '../services/tiktokService';
import { 
  Eye, Heart, UserPlus, CheckCircle2, AlertTriangle, Clock, 
  ExternalLink, Sparkles, ShoppingBag, Wallet, Plus, Check, ArrowRight
} from 'lucide-react';

interface BuyPageProps {
  user: UserProfile;
  onOrderSuccess: (orderId: string) => void;
  onOpenTopUp: () => void;
  initialCategory?: OrderCategory;
}

export const BuyPage: React.FC<BuyPageProps> = ({
  user,
  onOrderSuccess,
  onOpenTopUp,
  initialCategory = 'views'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<OrderCategory>(initialCategory);
  const [selectedPackage, setSelectedPackage] = useState<BoostPackage | null>(null);
  const [tiktokUrl, setTiktokUrl] = useState('');
  const [linkInfo, setLinkInfo] = useState<TikTokLinkInfo | null>(null);
  const [isAnalyzingLink, setIsAnalyzingLink] = useState(false);
  const [errorAlert, setErrorAlert] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Available packages for chosen category
  const filteredPackages = BOOST_PACKAGES.filter(p => p.category === selectedCategory);

  // Auto-select first package or popular package on category change
  useEffect(() => {
    const popular = filteredPackages.find(p => p.badge?.includes('LARIS') || p.badge?.includes('POPULER') || p.badge?.includes('REKOMENDASI'));
    setSelectedPackage(popular || filteredPackages[0] || null);
    setErrorAlert(null);
  }, [selectedCategory]);

  // Handle TikTok Link changes with live analyzer
  useEffect(() => {
    if (!tiktokUrl.trim()) {
      setLinkInfo(null);
      return;
    }

    setIsAnalyzingLink(true);
    const parsed = parseTikTokUrl(tiktokUrl, selectedCategory);
    setLinkInfo(parsed);

    const timer = setTimeout(async () => {
      const fullMeta = await fetchTikTokMetaData(tiktokUrl, selectedCategory);
      setLinkInfo(fullMeta);
      setIsAnalyzingLink(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [tiktokUrl, selectedCategory]);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorAlert(null);

    if (!selectedPackage) {
      setErrorAlert('Silakan pilih salah satu paket boost.');
      return;
    }

    if (!tiktokUrl.trim()) {
      setErrorAlert('Masukkan link video atau profil TikTok target Anda.');
      return;
    }

    if (linkInfo && !linkInfo.isValid) {
      setErrorAlert('Format link TikTok tidak valid. Gunakan format e.g. https://vt.tiktok.com/... atau https://www.tiktok.com/@username/video/...');
      return;
    }

    // Check balance
    if (user.balance < selectedPackage.price) {
      setErrorAlert(`Saldo tidak cukup! Saldo Anda saat ini ${formatRupiah(user.balance)}, sedangkan total tagihan ${formatRupiah(selectedPackage.price)}.`);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const finalLinkInfo = linkInfo || parseTikTokUrl(tiktokUrl, selectedCategory);
      const res = createOrder(selectedPackage, tiktokUrl, finalLinkInfo);

      setIsSubmitting(false);

      if (res.success && res.order) {
        onOrderSuccess(res.order.id);
      } else {
        setErrorAlert(res.message);
      }
    }, 600);
  };

  const currentCategoryInfo = CATEGORY_INFO[selectedCategory];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-pink-500/30 text-pink-400 text-xs font-bold shadow-md shadow-pink-500/10">
          <ShoppingBag className="w-4 h-4 text-pink-400" />
          <span>FORM PEMESANAN OFFICIAL</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Beli Boost <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-cyan-400">TikTok Views, Likes & Followers</span>
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
          Proses otomatis, terintegrasi langsung dengan TikTok API Server Gateway. Tanpa perlu password akun!
        </p>
      </div>

      {/* Step 1: Category Tabs */}
      <div className="bg-slate-900/90 border border-slate-800 p-2 rounded-3xl grid grid-cols-3 gap-2 shadow-xl">
        
        <button
          type="button"
          onClick={() => setSelectedCategory('views')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2.5 p-4 rounded-2xl transition-all ${
            selectedCategory === 'views'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400/50'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <div className={`p-2 rounded-xl ${selectedCategory === 'views' ? 'bg-white/20' : 'bg-slate-800 text-cyan-400'}`}>
            <Eye className="w-5 h-5" />
          </div>
          <div className="text-center sm:text-left">
            <div className="font-black text-sm tracking-tight">TikTok Views</div>
            <div className="text-[10px] opacity-80 hidden sm:block">Tayangan Video</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory('likes')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2.5 p-4 rounded-2xl transition-all ${
            selectedCategory === 'likes'
              ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-500/25 ring-2 ring-pink-400/50'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <div className={`p-2 rounded-xl ${selectedCategory === 'likes' ? 'bg-white/20' : 'bg-slate-800 text-pink-400'}`}>
            <Heart className="w-5 h-5" />
          </div>
          <div className="text-center sm:text-left">
            <div className="font-black text-sm tracking-tight">TikTok Likes</div>
            <div className="text-[10px] opacity-80 hidden sm:block">Suka Postingan</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedCategory('followers')}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2.5 p-4 rounded-2xl transition-all ${
            selectedCategory === 'followers'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25 ring-2 ring-purple-400/50'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <div className={`p-2 rounded-xl ${selectedCategory === 'followers' ? 'bg-white/20' : 'bg-slate-800 text-purple-400'}`}>
            <UserPlus className="w-5 h-5" />
          </div>
          <div className="text-center sm:text-left">
            <div className="font-black text-sm tracking-tight">TikTok Followers</div>
            <div className="text-[10px] opacity-80 hidden sm:block">Pengikut Profil</div>
          </div>
        </button>

      </div>

      {/* Step 2: Package Selection Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <span>Pilih Paket {currentCategoryInfo.title}</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
              {filteredPackages.length} Pilihan
            </span>
          </h2>
          <p className="text-xs text-slate-400 hidden sm:block">
            {currentCategoryInfo.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPackages.map((pkg) => {
            const isSelected = selectedPackage?.id === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => { setSelectedPackage(pkg); setErrorAlert(null); }}
                className={`group relative text-left p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 border-pink-500 shadow-xl shadow-pink-500/10 ring-2 ring-pink-500/40'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                {pkg.badge ? (
                  <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/30">
                    {pkg.badge}
                  </span>
                ) : null}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {pkg.category}
                    </span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      isSelected ? 'bg-pink-500 border-pink-500 text-white' : 'border-slate-700'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>

                  <div className="text-2xl font-black text-white tracking-tight my-1">
                    {pkg.quantity.toLocaleString('id-ID')}
                  </div>

                  <p className="text-xs text-slate-400 mb-4 line-clamp-2">
                    {pkg.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Harga</span>
                    <span className="text-base font-extrabold text-emerald-400">
                      {formatRupiah(pkg.price)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Estimasi</span>
                    <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-cyan-400" />
                      {pkg.estimatedTimeMin}-{pkg.estimatedTimeMax} Mnt
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Input Link & TikTok API Live Inspector */}
      <form onSubmit={handleOrder} className="space-y-6">
        
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-black text-white">
              Masukkan Link {selectedCategory === 'followers' ? 'Profil TikTok' : 'Video TikTok'} Target
            </label>
            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              TikTok API Auto Verification
            </span>
          </div>

          <div className="relative">
            <input
              type="text"
              value={tiktokUrl}
              onChange={(e) => setTiktokUrl(e.target.value)}
              placeholder={currentCategoryInfo.placeholder}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-4 pr-24 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors font-mono"
            />
            {tiktokUrl ? (
              <button
                type="button"
                onClick={() => setTiktokUrl('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs text-slate-400 hover:text-white bg-slate-800 rounded-lg"
              >
                Hapus
              </button>
            ) : null}
          </div>

          <p className="text-xs text-slate-400">
            {selectedCategory === 'followers'
              ? 'Contoh link profil: https://www.tiktok.com/@username atau masukan @username Anda.'
              : 'Contoh link video: https://vt.tiktok.com/ZS2x... atau https://www.tiktok.com/@user/video/712345...'}
          </p>

          {/* TikTok Live Card Inspector Result */}
          {tiktokUrl ? (
            <div className="mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 overflow-hidden relative flex-shrink-0 border border-slate-700">
                {linkInfo?.thumbnailUrl ? (
                  <img
                    src={linkInfo.thumbnailUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold text-xs">
                    TikTok
                  </div>
                )}
                {isAnalyzingLink && (
                  <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center">
                    <span className="w-4 h-4 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-xs font-black text-pink-400 uppercase tracking-wider">
                    {linkInfo?.type === 'video' ? 'KONTEN VIDEO' : 'PROFIL TIKTOK'}
                  </span>
                  {linkInfo?.isValid ? (
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Link Valid & Terhubung API
                    </span>
                  ) : (
                    <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">
                      Format Belum Valid
                    </span>
                  )}
                </div>

                <div className="font-bold text-white text-sm">
                  {linkInfo?.title || 'Sedang memuat data link TikTok...'}
                </div>

                <div className="text-xs text-slate-400 font-mono">
                  Username: <span className="text-cyan-400 font-bold">@{linkInfo?.username || 'user'}</span>
                </div>
              </div>
            </div>
          ) : null}

        </div>

        {/* Balance Error Banner if Insufficient */}
        {errorAlert ? (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 space-y-3 shadow-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm text-rose-200">Gagal Memproses Pesanan</div>
                <div className="text-xs text-rose-300 mt-0.5">{errorAlert}</div>
              </div>
            </div>

            {errorAlert.includes('Saldo tidak cukup') ? (
              <div className="pt-2 border-t border-rose-500/20 flex items-center justify-between">
                <span className="text-xs text-slate-300">Isi ulang saldo Anda secara instan untuk melanjutkan:</span>
                <button
                  type="button"
                  onClick={onOpenTopUp}
                  className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl transition-colors shadow-md flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Isi Saldo Sekarang</span>
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Step 4: Order Summary Box */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
          <h3 className="text-sm font-black text-white uppercase tracking-wider">Ringkasan Pembayaran</h3>

          <div className="space-y-2 text-xs divide-y divide-slate-800">
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Layanan Dipilih</span>
              <span className="font-bold text-white capitalize">TikTok {selectedCategory}</span>
            </div>

            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Jumlah Paket</span>
              <span className="font-extrabold text-cyan-400">
                {selectedPackage ? selectedPackage.quantity.toLocaleString('id-ID') : 0} {selectedCategory}
              </span>
            </div>

            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Estimasi Waktu Selesai</span>
              <span className="font-bold text-slate-200">
                {selectedPackage ? `${selectedPackage.estimatedTimeMin} - ${selectedPackage.estimatedTimeMax} Menit` : '-'}
              </span>
            </div>

            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Saldo Anda Saat Ini</span>
              <span className="font-bold text-emerald-400">{formatRupiah(user.balance)}</span>
            </div>

            <div className="flex justify-between py-2 text-sm font-black text-white">
              <span>Total Biaya</span>
              <span className="text-lg text-pink-400">
                {selectedPackage ? formatRupiah(selectedPackage.price) : 'Rp 0'}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !selectedPackage}
            className={`w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-cyan-500 text-slate-950 font-black text-sm uppercase tracking-wider shadow-xl shadow-pink-500/25 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 ${
              isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <>
                <span className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Memproses Pesanan...</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Pesan Sekarang ({selectedPackage ? formatRupiah(selectedPackage.price) : ''})</span>
              </>
            )}
          </button>

          <div className="text-center">
            <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Sistem akan memotong saldo otomatis dan langsung mengirimkan tugas ke API TikTok Node.
            </p>
          </div>
        </div>

      </form>

    </div>
  );
};
