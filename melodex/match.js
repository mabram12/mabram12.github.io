"use strict";
// Melodex matching: key-invariant subsequence search of a hummed query inside longer recordings.
const Match = (() => {
  const wrap = (d) => { while (d > 12) d -= 12; while (d < -12) d += 12; return d; };
  // Successive pitch intervals (semitones). Key- and octave-invariant.
  const intervals = (notes) => { const out = []; for (let i = 1; i < notes.length; i++) out.push(wrap(notes[i].midi - notes[i - 1].midi)); return out; };

  // Subsequence DTW: best place in `ref` where `q` fits. Returns { cost, start, end } (note indices into ref notes).
  function subseq(q, ref) {
    const n = q.length, m = ref.length, INF = 1e9;
    if (!n || !m) return { cost: INF, start: 0, end: 0 };
    let prev = new Float64Array(m + 1), prevS = new Int32Array(m + 1);
    for (let j = 0; j <= m; j++) { prev[j] = 0; prevS[j] = j; }
    for (let i = 1; i <= n; i++) {
      const cur = new Float64Array(m + 1).fill(INF), curS = new Int32Array(m + 1);
      for (let j = 1; j <= m; j++) {
        const c = Math.min(3, Math.abs(q[i - 1] - ref[j - 1]));
        let best = prev[j - 1], s = prevS[j - 1];
        if (prev[j] + 0.8 < best) { best = prev[j] + 0.8; s = prevS[j]; }
        if (cur[j - 1] + 0.8 < best) { best = cur[j - 1] + 0.8; s = curS[j - 1]; }
        cur[j] = best + c; curS[j] = s;
      }
      prev = cur; prevS = curS;
    }
    let bj = 1; for (let j = 1; j <= m; j++) if (prev[j] < prev[bj]) bj = j;
    return { cost: prev[bj] / n, start: prevS[bj], end: bj };
  }

  // Score 0..100 of a hummed query against an idea's notes, plus the time where the match starts.
  function find(queryNotes, ideaNotes) {
    const q = intervals(queryNotes), r = intervals(ideaNotes);
    if (q.length < 2 || r.length < 2) return { score: 0, t: 0 };
    const { cost, start } = subseq(q, r);
    const coverage = Math.min(1, r.length / q.length); // an idea shorter than the query can't fully match
    const score = Math.round(100 * Math.exp(-cost / 1.1) * (0.5 + 0.5 * coverage));
    return { score, t: ideaNotes[Math.min(start, ideaNotes.length - 1)].t };
  }

  // Krumhansl-Schmuckler key estimate from note pitch classes weighted by duration.
  const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], MIN = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  const NAMES = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
  function key(notes) {
    if (notes.length < 4) return "";
    const h = new Array(12).fill(0); notes.forEach((n) => { h[((Math.round(n.midi) % 12) + 12) % 12] += n.dur; });
    const corr = (prof, r) => { const xs = h, ys = prof.map((_, i) => prof[(i - r + 12) % 12]); const mx = xs.reduce((a, b) => a + b) / 12, my = ys.reduce((a, b) => a + b) / 12;
      let num = 0, dx = 0, dy = 0; for (let i = 0; i < 12; i++) { num += (xs[i] - mx) * (ys[i] - my); dx += (xs[i] - mx) ** 2; dy += (ys[i] - my) ** 2; } return num / Math.sqrt(dx * dy || 1); };
    let best = [-2, ""]; for (let r = 0; r < 12; r++) { const a = corr(MAJ, r), b = corr(MIN, r); if (a > best[0]) best = [a, NAMES[r] + " major"]; if (b > best[0]) best = [b, NAMES[r] + " minor"]; }
    return best[1];
  }
  return { intervals, subseq, find, key };
})();
if (typeof module !== "undefined") module.exports = Match;
