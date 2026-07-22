import { BoostPackage } from '../types';

export const BOOST_PACKAGES: BoostPackage[] = [
  // TikTok Views
  {
    id: 'v-1000',
    category: 'views',
    quantity: 1000,
    price: 3000,
    estimatedTimeMin: 5,
    estimatedTimeMax: 15,
    description: 'Proses kilat, server stabil & aman'
  },
  {
    id: 'v-5000',
    category: 'views',
    quantity: 5000,
    price: 12000,
    estimatedTimeMin: 10,
    estimatedTimeMax: 30,
    badge: 'PALING LARIS',
    description: 'Cocok untuk video promosi & FYP'
  },
  {
    id: 'v-10000',
    category: 'views',
    quantity: 10000,
    price: 22000,
    estimatedTimeMin: 15,
    estimatedTimeMax: 45,
    description: 'Tingkatkan jangkauan algoritma TikTok'
  },
  {
    id: 'v-50000',
    category: 'views',
    quantity: 50000,
    price: 90000,
    estimatedTimeMin: 30,
    estimatedTimeMax: 60,
    badge: 'HEMAT 25%',
    description: 'Paket Sultan untuk viralitas maksimal'
  },

  // TikTok Likes
  {
    id: 'l-500',
    category: 'likes',
    quantity: 500,
    price: 5000,
    estimatedTimeMin: 5,
    estimatedTimeMax: 20,
    description: 'Likes dari akun aktif & berkualitas'
  },
  {
    id: 'l-1000',
    category: 'likes',
    quantity: 1000,
    price: 9000,
    estimatedTimeMin: 10,
    estimatedTimeMax: 30,
    badge: 'REKOMENDASI',
    description: 'Booster interaksi postingan Anda'
  },
  {
    id: 'l-5000',
    category: 'likes',
    quantity: 5000,
    price: 35000,
    estimatedTimeMin: 20,
    estimatedTimeMax: 60,
    badge: 'HARGA TERBAIK',
    description: 'Meningkatkan rasio engagement tinggi'
  },

  // TikTok Followers
  {
    id: 'f-100',
    category: 'followers',
    quantity: 100,
    price: 8000,
    estimatedTimeMin: 10,
    estimatedTimeMax: 25,
    description: 'Sangat cocok untuk penambahan bertahap'
  },
  {
    id: 'f-500',
    category: 'followers',
    quantity: 500,
    price: 35000,
    estimatedTimeMin: 20,
    estimatedTimeMax: 45,
    badge: 'POPULER',
    description: 'Syarat cepat buka TikTok Shop / Live'
  },
  {
    id: 'f-1000',
    category: 'followers',
    quantity: 1000,
    price: 65000,
    estimatedTimeMin: 30,
    estimatedTimeMax: 60,
    badge: 'PAKET LENGKAP',
    description: '1.000 Followers permanen garansi refill'
  }
];

export const CATEGORY_INFO = {
  views: {
    title: 'TikTok Views',
    subtitle: 'Tingkatkan jumlah tayangan video agar berpeluang masuk FYP',
    icon: 'Eye',
    color: 'from-cyan-500 to-blue-600',
    placeholder: 'https://www.tiktok.com/@username/video/7123456789012345678'
  },
  likes: {
    title: 'TikTok Likes',
    subtitle: 'Perbanyak suka pada postingan untuk menambah kepercayaan',
    icon: 'Heart',
    color: 'from-pink-500 to-rose-600',
    placeholder: 'https://vt.tiktok.com/ZS2xXyZ...'
  },
  followers: {
    title: 'TikTok Followers',
    subtitle: 'Tambah pengikut profil TikTok secara instan & aman',
    icon: 'UserPlus',
    color: 'from-purple-500 to-indigo-600',
    placeholder: 'https://www.tiktok.com/@username'
  }
};
