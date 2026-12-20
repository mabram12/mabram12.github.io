// Lyrics: LRC parsing, plain-text parsing, and lookup on LRCLIB (free, open, CORS-enabled lyrics database).
export const LRCLIB = 'https://lrclib.net/api';

// Parse "[mm:ss.xx] text" lines. Several stamps on one line repeat it. Returns null when nothing is timed.
export function parseLrc(text) {
  if (!text) return null;
  const out = [];
  const off = /^\[offset:\s*([+-]?\d+)\]/im.exec(text);
  const offset = off ? Number(off[1]) / 1000 : 0;
  for (const raw of text.split(/\r?\n/)) {
    const stamps = [];
    let rest = raw.trim();
    let m;
    while ((m = /^\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/.exec(rest))) {
      stamps.push(Number(m[1]) * 60 + Number(m[2].replace(':', '.')));
      rest = rest.slice(m[0].length).trim();
    }
    if (!stamps.length) continue;
    rest = rest.replace(/<\d{1,3}:\d{1,2}(?:\.\d{1,3})?>/g, '').trim(); // enhanced (word-level) LRC tags
    for (const t of stamps) out.push({ t: Math.max(0, t - offset), text: rest });
  }
  if (!out.length) return null;
  out.sort((a, b) => a.t - b.t);
  return out;
}

// Plain lyrics: one line per line, blank lines dropped, [Chorus]-style headings dropped.
export function parsePlain(text) {
  return (text || '').split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !/^\[[^\]]*\]$/.test(s)).map((text) => ({ t: null, text }));
}

// Lyrics pasted by the user: LRC if it has stamps, else plain.
export function parseAny(text) {
  return parseLrc(text) || parsePlain(text);
}

const strip = (s) => (s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)|\[.*?\]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

// Clean a YouTube / file title and guess "Artist - Title".
export function guessTitle(raw) {
  let s = (raw || '').replace(/\.[a-z0-9]{2,4}$/i, '').replace(/_/g, ' ');
  s = s.replace(/\s*[([][^)\]]*(official|video|audio|lyric|letra|visuali[sz]er|hd|4k|remaster|mv|m\/v|clip|en vivo|live)[^)\]]*[)\]]/gi, '');
  s = s.replace(/\s*\|.*$/, '').replace(/^\d{1,2}[\s.-]+(?=\D)/, '').replace(/\s+/g, ' ').trim();
  const parts = s.split(/\s[-–—~]\s/);
  if (parts.length >= 2) return { artist: parts[0].trim(), title: parts.slice(1).join(' - ').trim() };
  return { artist: '', title: s };
}

// Score an LRCLIB record against what we know. Higher is better.
export function scoreRecord(r, { title = '', artist = '', duration = 0 } = {}) {
  let sc = 0;
  const t = strip(title), a = strip(artist), rt = strip(r.trackName), ra = strip(r.artistName);
  if (t && rt === t) sc += 6; else if (t && (rt.includes(t) || t.includes(rt))) sc += 3;
  if (a && (ra === a || ra.includes(a) || a.includes(ra))) sc += 4;
  if (r.syncedLyrics) sc += 3;
  if (r.instrumental || (!r.syncedLyrics && !r.plainLyrics)) sc -= 10;
  if (duration && r.duration) { const d = Math.abs(duration - r.duration); sc += d < 3 ? 3 : d < 10 ? 1 : 0; }
  return sc;
}

// Search LRCLIB. Returns records sorted best first.
export async function searchLyrics({ title, artist, duration }, fetchImpl = fetch) {
  const tries = [];
  if (title && artist) tries.push(`${LRCLIB}/search?track_name=${encodeURIComponent(title)}&artist_name=${encodeURIComponent(artist)}`);
  if (title) tries.push(`${LRCLIB}/search?q=${encodeURIComponent([artist, title].filter(Boolean).join(' '))}`);
  if (title && artist) tries.push(`${LRCLIB}/search?q=${encodeURIComponent(title)}`);
  const seen = new Map();
  let failed = 0;
  for (const url of tries) {
    try {
      const r = await fetchImpl(url);
      if (!r.ok) { failed++; continue; }
      for (const rec of await r.json()) if (!seen.has(rec.id)) seen.set(rec.id, rec);
    } catch { failed++; }
    if ([...seen.values()].some((x) => x.syncedLyrics && scoreRecord(x, { title, artist }) >= 9)) break;
  }
  if (!seen.size && failed === tries.length) throw new Error('offline');
  return [...seen.values()].filter((r) => r.syncedLyrics || r.plainLyrics)
    .sort((x, y) => scoreRecord(y, { title, artist, duration }) - scoreRecord(x, { title, artist, duration }));
}

export function linesFromRecord(rec) {
  const synced = parseLrc(rec.syncedLyrics);
  return synced ? { lines: synced, synced: true } : { lines: parsePlain(rec.plainLyrics), synced: false };
}

// Index of the line being sung at time t (seconds). -1 before the first line.
export function lineAt(lines, t) {
  let lo = 0, hi = lines.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (lines[mid].t != null && lines[mid].t <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return ans;
}
