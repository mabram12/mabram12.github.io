"use strict";
// Wobble pitch engine: YIN pitch tracking, note segmentation and key-invariant melody similarity.
const Pitch = (() => {
  const TARGET_SR = 11025;

  function downsample(samples, sr) {
    const f = Math.max(1, Math.round(sr / TARGET_SR));
    const n = Math.floor(samples.length / f), out = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < f; k++) s += samples[i * f + k]; out[i] = s / f; }
    return { data: out, sr: sr / f };
  }

  // YIN on one frame. Returns { hz, clarity } or null.
  function yin(buf, start, W, sr, thresh = 0.15) {
    const minTau = Math.max(2, Math.floor(sr / 1100)), maxTau = Math.min(W - 2, Math.ceil(sr / 65));
    const d = new Float32Array(maxTau + 2);
    for (let tau = 1; tau <= maxTau + 1; tau++) {
      let s = 0;
      for (let i = 0; i < W; i++) { const x = buf[start + i] - buf[start + i + tau]; s += x * x; }
      d[tau] = s;
    }
    d[0] = 1; let run = 0;
    for (let tau = 1; tau <= maxTau + 1; tau++) { run += d[tau]; d[tau] = run ? (d[tau] * tau) / run : 1; }
    let tau = -1;
    for (let t = minTau; t <= maxTau; t++) {
      if (d[t] < thresh) { while (t + 1 <= maxTau && d[t + 1] < d[t]) t++; tau = t; break; }
    }
    if (tau < 0) return null;
    const x0 = d[tau - 1], x1 = d[tau], x2 = d[tau + 1], den = x0 + x2 - 2 * x1;
    const shift = den ? (x0 - x2) / (2 * den) : 0;
    return { hz: sr / (tau + shift), clarity: 1 - x1 };
  }

  const hzToMidi = (hz) => 69 + 12 * Math.log2(hz / 440);
  const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function median(a) { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }

  // Frame-level pitch contour. Returns { hop (s), midi: [number|null], rms: [] }
  function contour(samples, sr) {
    const { data, sr: dsr } = downsample(samples, sr);
    const W = 512, hop = 128, frames = [], rms = [];
    for (let s = 0; s + W + Math.ceil(dsr / 65) + 2 < data.length; s += hop) {
      let e = 0; for (let i = 0; i < W; i++) e += data[s + i] * data[s + i];
      rms.push(Math.sqrt(e / W));
      frames.push(s);
    }
    const loud = [...rms].sort((a, b) => a - b)[Math.floor(rms.length * 0.9)] || 0;
    const gate = Math.max(0.004, loud * 0.18);
    const raw = frames.map((s, i) => {
      if (rms[i] < gate) return null;
      const r = yin(data, s, W, dsr);
      if (!r || r.hz < 65 || r.hz > 1100) return null;
      return hzToMidi(r.hz);
    });
    // Median-smooth voiced runs (5 frames) and drop isolated blips.
    const midi = raw.map((v, i) => {
      if (v == null) return null;
      const win = []; for (let k = -2; k <= 2; k++) { const w = raw[i + k]; if (w != null) win.push(w); }
      return win.length >= 3 ? median(win) : null;
    });
    return { hop: hop / dsr, midi, rms };
  }

  // Group the contour into notes: { midi, t, dur }.
  function notes(ct) {
    const out = []; let cur = null, pending = 0;
    const r = ct.rms || [];
    // An energy dip (local minimum well below its neighbours) marks a re-articulated note, e.g. "hm-hm".
    const dip = (i) => {
      if (!r.length || i < 2 || i >= r.length - 2) return false;
      if (!(r[i] <= r[i - 1] && r[i] <= r[i + 1])) return false;
      let lo = 0, hi = 0; for (let k = 1; k <= 6; k++) { lo = Math.max(lo, r[i - k] || 0); hi = Math.max(hi, r[i + k] || 0); }
      return r[i] < 0.55 * Math.min(lo, hi);
    };
    const flush = () => { if (cur && cur.vals.length * ct.hop >= 0.07) out.push({ midi: median(cur.vals), t: cur.start * ct.hop, dur: cur.vals.length * ct.hop }); cur = null; };
    ct.midi.forEach((m, i) => {
      if (m == null || dip(i)) { pending = 0; flush(); return; }
      if (!cur) { cur = { start: i, vals: [m] }; return; }
      const center = median(cur.vals.slice(-8));
      if (Math.abs(m - center) < 0.75) { cur.vals.push(m); pending = 0; return; }
      pending++;
      if (pending >= 3) { const keep = cur.vals.splice(cur.vals.length - (pending - 1)); flush(); cur = { start: i - keep.length, vals: [...keep, m] }; pending = 0; }
      else cur.vals.push(m);
    });
    flush();
    // Merge neighbours that ended up on the same pitch after a tiny gap.
    const merged = [];
    for (const n of out) {
      const p = merged[merged.length - 1];
      if (p && Math.abs(p.midi - n.midi) < 0.5 && n.t - (p.t + p.dur) < 0.012) { p.dur = n.t + n.dur - p.t; }
      else merged.push({ ...n });
    }
    return merged;
  }

  function analyse(samples, sr) { const ct = contour(samples, sr); return { contour: ct, notes: notes(ct) }; }

  // Key- and octave-invariant similarity between two note lists, 0..100.
  function centre(ns) {
    const w = []; ns.forEach((n) => { for (let k = 0; k < Math.max(1, Math.round(n.dur * 20)); k++) w.push(n.midi); });
    const m = median(w);
    return ns.map((n) => n.midi - m);
  }
  function dtw(a, b, off) {
    const INF = 1e9, n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1).fill(INF)), L = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
    D[0][0] = 0;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      const c = Math.min(4, Math.abs(a[i - 1] - (b[j - 1] + off)));
      const opts = [[D[i - 1][j - 1], L[i - 1][j - 1], 0], [D[i - 1][j], L[i - 1][j], 0.6], [D[i][j - 1], L[i][j - 1], 0.6]];
      let best = opts[0]; for (const o of opts) if (o[0] + o[2] < best[0] + best[2]) best = o;
      D[i][j] = best[0] + best[2] + c; L[i][j] = best[1] + 1;
    }
    return D[n][m] / Math.max(1, L[n][m]);
  }
  function similarity(na, nb) {
    if (!na.length || !nb.length) return 0;
    const a = centre(na), b = centre(nb);
    let best = Infinity;
    for (let off = -2; off <= 2.001; off += 0.5) best = Math.min(best, dtw(a, b, off));
    const countPenalty = Math.abs(na.length - nb.length) / Math.max(na.length, nb.length);
    return Math.round(100 * Math.exp(-best / 1.4) * (1 - 0.35 * countPenalty));
  }

  return { analyse, contour, notes, similarity, hzToMidi, midiToHz, median, centre };
})();
if (typeof module !== "undefined") module.exports = Pitch;
