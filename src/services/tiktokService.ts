import { TikTokLinkInfo } from '../types';

export function parseTikTokUrl(inputUrl: string, category: 'views' | 'likes' | 'followers'): TikTokLinkInfo {
  const trimmed = inputUrl.trim();
  if (!trimmed) {
    return {
      url: '',
      type: category === 'followers' ? 'profile' : 'video',
      isValid: false
    };
  }

  // Handle @username direct format or full URLs
  let cleanUrl = trimmed;
  if (trimmed.startsWith('@')) {
    cleanUrl = `https://www.tiktok.com/${trimmed}`;
  } else if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    cleanUrl = `https://${trimmed}`;
  }

  // Extract username
  let username: string | undefined;
  let videoId: string | undefined;

  // Check username match
  const userMatch = cleanUrl.match(/tiktok\.com\/@([a-zA-Z0-9_\.\-]+)/i);
  if (userMatch && userMatch[1]) {
    username = userMatch[1];
  }

  // Check video ID match
  const videoMatch = cleanUrl.match(/\/video\/(\d+)/i);
  if (videoMatch && videoMatch[1]) {
    videoId = videoMatch[1];
  }

  // Check vt.tiktok.com short links
  const isShortLink = cleanUrl.includes('vt.tiktok.com') || cleanUrl.includes('vm.tiktok.com');

  const isValidFormat = (
    cleanUrl.includes('tiktok.com') || 
    cleanUrl.includes('vt.tiktok.com') ||
    cleanUrl.includes('vm.tiktok.com')
  );

  let type: 'video' | 'profile' = category === 'followers' ? 'profile' : 'video';
  
  if (category === 'followers') {
    type = 'profile';
  } else {
    type = 'video';
  }

  let title = '';
  let thumbnailUrl = '';

  if (type === 'video') {
    title = videoId 
      ? `TikTok Video #${videoId} - @${username || 'creator'}`
      : `Konten TikTok - @${username || 'creator'}`;
    thumbnailUrl = `https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&auto=format&fit=crop&q=80`;
  } else {
    title = `@${username || 'user_tiktok'}`;
    thumbnailUrl = `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80`;
  }

  return {
    url: cleanUrl,
    type,
    username: username || (isShortLink ? 'tiktok_creator' : 'user'),
    videoId,
    title,
    thumbnailUrl,
    isValid: isValidFormat
  };
}

export async function fetchTikTokMetaData(url: string, category: 'views' | 'likes' | 'followers'): Promise<TikTokLinkInfo> {
  const parsed = parseTikTokUrl(url, category);
  if (!parsed.isValid) {
    return parsed;
  }

  try {
    // Attempt real TikTok oEmbed endpoint if video URL
    if (parsed.type === 'video' && parsed.url.includes('tiktok.com')) {
      const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(parsed.url)}`;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);

      const res = await fetch(oembedUrl, { signal: controller.signal }).catch(() => null);
      clearTimeout(timeoutId);

      if (res && res.ok) {
        const data = await res.json();
        return {
          ...parsed,
          title: data.title || parsed.title,
          username: data.author_unique_id || data.author_name || parsed.username,
          thumbnailUrl: data.thumbnail_url || parsed.thumbnailUrl,
        };
      }
    }
  } catch {
    // Fallback on network error or CORS limits
  }

  return parsed;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}
