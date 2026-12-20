// Line-by-line translation (+ romanisation for non-Latin scripts) through Google Translate's public web endpoint.
const GT = 'https://translate.googleapis.com/translate_a/single';

export const LANGS = [
  ['en', 'English'], ['es', 'Spanish'], ['fr', 'French'], ['de', 'German'], ['it', 'Italian'], ['pt', 'Portuguese'],
  ['nl', 'Dutch'], ['pl', 'Polish'], ['ru', 'Russian'], ['uk', 'Ukrainian'], ['tr', 'Turkish'], ['el', 'Greek'],
  ['ar', 'Arabic'], ['he', 'Hebrew'], ['fa', 'Persian'], ['hi', 'Hindi'], ['ur', 'Urdu'], ['bn', 'Bengali'], ['pa', 'Punjabi'],
  ['ja', 'Japanese'], ['ko', 'Korean'], ['zh-CN', 'Chinese (Simplified)'], ['zh-TW', 'Chinese (Traditional)'],
  ['vi', 'Vietnamese'], ['th', 'Thai'], ['id', 'Indonesian'], ['tl', 'Filipino'], ['sw', 'Swahili'], ['sv', 'Swedish'],
  ['no', 'Norwegian'], ['da', 'Danish'], ['fi', 'Finnish'], ['ro', 'Romanian'], ['hu', 'Hungarian'], ['cs', 'Czech'], ['ga', 'Irish'],
];
const NAMES = Object.fromEntries(LANGS);
const EXTRA = { zh: 'Chinese', 'zh-CN': 'Chinese', 'zh-TW': 'Chinese', iw: 'Hebrew', jw: 'Javanese', la: 'Latin', ca: 'Catalan', gl: 'Galician', eu: 'Basque', yo: 'Yoruba', ha: 'Hausa', ig: 'Igbo', zu: 'Zulu', af: 'Afrikaans', ht: 'Haitian Creole', haw: 'Hawaiian', sr: 'Serbian', hr: 'Croatian', bs: 'Bosnian', sk: 'Slovak', bg: 'Bulgarian', ta: 'Tamil', te: 'Telugu', ml: 'Malayalam', mr: 'Marathi', gu: 'Gujarati', kn: 'Kannada', ms: 'Malay', km: 'Khmer', lo: 'Lao', my: 'Burmese', ne: 'Nepali', si: 'Sinhala', ka: 'Georgian', hy: 'Armenian', az: 'Azerbaijani', kk: 'Kazakh', mn: 'Mongolian' };
export const langName = (code) => NAMES[code] || EXTRA[code] || EXTRA[(code || '').split('-')[0]] || (code ? code.toUpperCase() : 'Unknown');

const LATIN = /^[\p{Script=Latin}\p{N}\p{P}\p{S}\s]*$/u;
export const isLatin = (s) => LATIN.test(s || '');

// Parse the endpoint's nested-array answer.
export function parseGt(data) {
  const segs = (data && data[0]) || [];
  let text = '', rom = '';
  for (const s of segs) {
    if (!Array.isArray(s)) continue;
    if (typeof s[0] === 'string') text += s[0];
    else if (s[0] == null && typeof s[3] === 'string') rom += s[3];
  }
  const dict = Array.isArray(data && data[1]) ? data[1].map((d) => ({ pos: d[0], terms: (d[1] || []).slice(0, 6) })).filter((d) => d.terms.length) : [];
  return { text: text.trim(), rom: rom.trim(), lang: (data && data[2]) || '', dict };
}

export async function translateText(q, { to = 'en', from = 'auto', dict = false, fetchImpl = fetch, signal } = {}) {
  const url = `${GT}?client=gtx&sl=${encodeURIComponent(from)}&tl=${encodeURIComponent(to)}&dt=t&dt=rm${dict ? '&dt=bd' : ''}&q=${encodeURIComponent(q)}`;
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetchImpl(url, { signal });
      if (r.status === 429) { await new Promise((res) => setTimeout(res, 800 * (attempt + 1))); lastErr = new Error('busy'); continue; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return parseGt(await r.json());
    } catch (e) {
      if (signal && signal.aborted) throw e;
      lastErr = e;
      await new Promise((res) => setTimeout(res, 400 * (attempt + 1)));
    }
  }
  throw lastErr || new Error('translation failed');
}

// Translate every distinct line once (choruses repeat). onLine(text, result) fires as each lands.
// cache: { [text]: {tr, rom} } is reused and filled in. Returns the detected source language.
export async function translateLines(texts, { to, cache = {}, onLine, fetchImpl, concurrency = 4, signal } = {}) {
  const todo = [...new Set(texts.filter((t) => t && /[\p{L}]/u.test(t) && !cache[t]))];
  const votes = {};
  for (const v of Object.values(cache)) if (v.lang) votes[v.lang] = (votes[v.lang] || 0) + 1;
  let i = 0, failures = 0;
  async function worker() {
    while (i < todo.length) {
      if (signal && signal.aborted) return;
      const t = todo[i++];
      try {
        const r = await translateText(t, { to, fetchImpl, signal });
        const rom = r.rom && !isLatin(t) && r.rom.toLowerCase() !== t.toLowerCase() ? r.rom : '';
        cache[t] = { tr: r.text, rom, lang: r.lang };
        if (r.lang) votes[r.lang] = (votes[r.lang] || 0) + 1;
        if (onLine) onLine(t, cache[t]);
      } catch (e) {
        if (signal && signal.aborted) return;
        failures++;
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, todo.length) }, worker));
  const lang = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
  return { lang: lang ? lang[0] : '', failures, total: todo.length };
}

export function defaultTarget() {
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('zh')) return /tw|hk|hant/.test(nav) ? 'zh-TW' : 'zh-CN';
  const base = nav.split('-')[0];
  return NAMES[base] ? base : 'en';
}
