// YouTube search through the official YouTube Data API v3 (needs a browser API key).
// A key can be built in (config.js, restricted to this site's address) or pasted in by the user.
// Each search costs 100 of the key's 10,000 free daily units, so results are cached per query.
import { YOUTUBE_API_KEY } from './config.js';

const API = 'https://www.googleapis.com/youtube/v3/';
export function makeYouTubeSearch(prefix) {
  const keyName = prefix + 'ytKey';
  const cacheName = prefix + 'ytCache';
  // the hub's apps share one site, so a key saved in any of them works in all
  const SHARED = ['fretcraft.ytKey', 'keycraft.ytKey', 'versa.ytKey'];
  const getKey = () => localStorage.getItem(keyName) || SHARED.map((k) => localStorage.getItem(k)).find(Boolean) || YOUTUBE_API_KEY || '';
  const setKey = (k) => { if (k) localStorage.setItem(keyName, k.trim()); else [keyName, ...SHARED].forEach((n) => localStorage.removeItem(n)); };
  const userKey = () => !!(localStorage.getItem(keyName) || SHARED.some((k) => localStorage.getItem(k)));
  const cache = () => { try { return JSON.parse(sessionStorage.getItem(cacheName) || '{}'); } catch { return {}; } };
  const iso = (d) => {
    const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(d || '');
    if (!m) return '';
    const h = +(m[1] || 0), mi = +(m[2] || 0), s = +(m[3] || 0);
    return (h ? h + ':' + String(mi).padStart(2, '0') : mi) + ':' + String(s).padStart(2, '0');
  };
  const decode = (t) => { const e = document.createElement('textarea'); e.innerHTML = t; return e.value; };
  async function call(path, params) {
    const r = await fetch(API + path + '?' + new URLSearchParams({ ...params, key: getKey() }));
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      const reason = (j.error && j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || '';
      const err = new Error(
        /quota/i.test(reason) ? "Today's YouTube search allowance is used up. It resets at midnight US Pacific time. Pasting a YouTube link still works."
          : /keyInvalid|badRequest/i.test(reason) || r.status === 400 ? 'That YouTube API key was not accepted. Check it was copied in full.'
          : r.status === 403 ? 'YouTube refused the search. The key may not have “YouTube Data API v3” turned on, or it is restricted to another website.'
          : 'YouTube search failed. Check your connection and try again.');
      err.reason = reason; err.status = r.status;
      throw err;
    }
    return j;
  }
  async function search(q) {
    q = q.trim();
    const c = cache();
    if (c[q.toLowerCase()]) return c[q.toLowerCase()];
    const s = await call('search', { part: 'snippet', type: 'video', videoEmbeddable: 'true', maxResults: 12, q, safeSearch: 'none' });
    const items = (s.items || []).filter((i) => i.id && i.id.videoId);
    let durs = {};
    if (items.length) {
      try {
        const v = await call('videos', { part: 'contentDetails', id: items.map((i) => i.id.videoId).join(',') });
        for (const it of v.items || []) durs[it.id] = iso(it.contentDetails && it.contentDetails.duration);
      } catch { durs = {}; }
    }
    const out = items.map((i) => ({
      id: i.id.videoId,
      title: decode(i.snippet.title || ''),
      channel: decode(i.snippet.channelTitle || ''),
      thumb: (i.snippet.thumbnails && (i.snippet.thumbnails.medium || i.snippet.thumbnails.default) || {}).url || `https://i.ytimg.com/vi/${i.id.videoId}/mqdefault.jpg`,
      duration: durs[i.id.videoId] || '',
    }));
    c[q.toLowerCase()] = out;
    try { sessionStorage.setItem(cacheName, JSON.stringify(c)); } catch { /* full */ }
    return out;
  }
  return { search, getKey, setKey, userKey, hasKey: () => !!getKey() };
}
