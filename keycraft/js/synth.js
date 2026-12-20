// Additive piano voice (inharmonic partials, two detuned strings, two-stage decay, hammer thump)
// rendered once per key, plus a lookahead scheduler driven by the audio clock.
const cache = new Map();

export function pianoBuffer(ctx, midi) {
  const id = midi + ':' + ctx.sampleRate;
  if (cache.has(id)) return cache.get(id);
  const sr = ctx.sampleRate;
  const f0 = 440 * 2 ** ((midi - 69) / 12);
  const lowness = Math.max(0, Math.min(1, (84 - midi) / 60)); // 1 = deep bass, 0 = top
  const T = 1.2 + 6 * lowness * lowness; // seconds for the aftersound to fall ~60 dB
  const len = Math.floor(sr * Math.min(4.5, T * 0.75 + 0.4));
  const out = new Float32Array(len);
  const Binh = 0.00012 * 2 ** ((midi - 60) / 18); // string stiffness
  const bright = 0.75 + 0.5 * (1 - lowness);
  for (let n = 1; n <= 16; n++) {
    const fn = f0 * n * Math.sqrt(1 + Binh * n * n);
    if (fn > Math.min(9000, sr * 0.45)) break;
    const amp = (1 / Math.pow(n, 1.25)) * Math.exp(-(n - 1) * (0.32 - 0.12 * bright)) * (n === 1 && midi < 45 ? 0.6 : 1);
    const tFast = Math.max(0.08, (T * 0.12) / (1 + 0.35 * (n - 1)));
    const tSlow = Math.max(0.25, T / (1 + 0.22 * (n - 1)));
    for (const det of [-0.6, 0.6]) {
      const f = fn * 2 ** (det / 1200);
      const w = (2 * Math.PI * f) / sr;
      // rotate (c, s) instead of calling sin per sample
      const cw = Math.cos(w), sw = Math.sin(w);
      let c = 1, s = 0;
      const k1 = Math.exp(-1 / (tFast * sr)), k2 = Math.exp(-1 / (tSlow * sr));
      let e1 = 0.62 * amp * 0.5, e2 = 0.38 * amp * 0.5;
      const phase = det > 0 ? 0.7 : 0;
      const cp = Math.cos(phase), spp = Math.sin(phase);
      c = cp; s = spp;
      for (let i = 0; i < len; i++) {
        out[i] += (e1 + e2) * s;
        const nc = c * cw - s * sw;
        s = s * cw + c * sw;
        c = nc;
        e1 *= k1; e2 *= k2;
      }
    }
  }
  // hammer thump: a short low-passed noise burst
  let lp = 0;
  const thumpLen = Math.floor(sr * 0.025);
  for (let i = 0; i < thumpLen; i++) {
    lp = lp * 0.82 + (Math.random() * 2 - 1) * 0.18;
    out[i] += lp * 0.35 * (1 - i / thumpLen) * (0.5 + 0.5 * (1 - lowness));
  }
  let peak = 0;
  const att = Math.floor(sr * 0.002);
  for (let i = 0; i < len; i++) {
    if (i < att) out[i] *= i / att;
    peak = Math.max(peak, Math.abs(out[i]));
  }
  const fade = Math.floor(sr * 0.08);
  for (let i = 0; i < len; i++) {
    out[i] /= peak || 1;
    if (i > len - fade) out[i] *= (len - i) / fade;
  }
  const buf = ctx.createBuffer(1, len, sr);
  buf.copyToChannel(out, 0);
  cache.set(id, buf);
  return buf;
}

function reverbImpulse(ctx) {
  const sr = ctx.sampleRate, len = Math.floor(sr * 1.8);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2) * (i < sr * 0.01 ? i / (sr * 0.01) : 1);
  }
  return buf;
}

const VOL = { melody: 0.85, harm: 0.42, bass: 0.55, chord: 0.36 };

export class Player {
  constructor() {
    this.ctx = null;
    this.notes = [];
    this.playing = false;
    this.beat = 0;
    this.bpm = 90;
    this.speed = 1;
    this.length = 0;
    this.loop = false;
    this.loopRange = null; // [startBeat, endBeat]
    this.metronome = false;
    this.beatsPerBar = 4;
    this.onEnd = null;
    this.voices = [];
    this.muted = false;
    this.hands = { R: 1, L: 1 }; // per-hand volume (0 mutes a hand you're practising)
  }
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 3;
      const verb = this.ctx.createConvolver();
      verb.buffer = reverbImpulse(this.ctx);
      const wet = this.ctx.createGain();
      wet.gain.value = 0.16;
      this.master.connect(comp);
      this.master.connect(verb).connect(wet).connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }
  // Render the keys a song uses ahead of time, a few per frame, so playback never stutters.
  warm(midis) {
    const list = [...new Set(midis)].filter((m) => !this.ctx || !cache.has(m + ':' + this.ctx.sampleRate));
    if (!list.length) return;
    const ctx = this.ensure();
    const step = () => {
      const t0 = performance.now();
      while (list.length && performance.now() - t0 < 12) pianoBuffer(ctx, list.shift());
      if (list.length) setTimeout(step, 16);
    };
    setTimeout(step, 0);
  }
  setSong(notes, bpm, length, beatsPerBar) {
    this.stop();
    this.notes = notes.slice().sort((a, b) => a.t - b.t);
    this.bpm = bpm;
    this.length = length;
    this.beatsPerBar = beatsPerBar;
    this.beat = 0;
  }
  get spb() { return 60 / (this.bpm * this.speed); }
  get end() { return this.loop && this.loopRange ? this.loopRange[1] : this.length; }
  now() {
    if (!this.playing) return this.beat;
    return this.startBeat + (this.ctx.currentTime - this.startTime) / this.spb;
  }
  play(fromBeat = this.beat) {
    this.ensure();
    if (fromBeat >= this.end - 0.01) fromBeat = this.loop && this.loopRange ? this.loopRange[0] : 0;
    this.playing = true;
    this.startBeat = fromBeat;
    this.startTime = this.ctx.currentTime + 0.06;
    this.cursor = this.notes.findIndex((n) => n.t >= fromBeat - 1e-6);
    if (this.cursor < 0) this.cursor = this.notes.length;
    this.nextClick = Math.ceil(fromBeat - 1e-6);
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 25);
    this.tick();
  }
  pause() {
    if (!this.playing) return;
    this.beat = Math.min(this.now(), this.length);
    this.playing = false;
    clearInterval(this.timer);
    this.silence();
  }
  stop() {
    this.playing = false;
    clearInterval(this.timer);
    this.silence();
    this.beat = 0;
  }
  seek(b) {
    const was = this.playing;
    if (was) { this.playing = false; clearInterval(this.timer); this.silence(); }
    this.beat = Math.max(0, Math.min(b, this.length));
    if (was) this.play(this.beat);
  }
  setSpeed(s) {
    const was = this.playing;
    const b = this.now();
    if (was) { this.playing = false; clearInterval(this.timer); this.silence(); }
    this.speed = s;
    this.beat = b;
    if (was) this.play(b);
  }
  silence() {
    const t = this.ctx ? this.ctx.currentTime : 0;
    for (const v of this.voices) { try { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, 0.03); v.src.stop(t + 0.2); } catch (e) { /* already stopped */ } }
    this.voices = [];
  }
  timeOf(beat) { return this.startTime + (beat - this.startBeat) * this.spb; }
  tick() {
    if (!this.playing) return;
    const end = this.end;
    const horizon = this.now() + 0.15 / this.spb + 0.1;
    while (this.cursor < this.notes.length && this.notes[this.cursor].t < Math.min(horizon, end - 1e-6)) {
      const n = this.notes[this.cursor++];
      const hv = this.hands[n.hand] ?? 1;
      if (!this.muted && hv > 0) this.strike(n.midi, this.timeOf(n.t), (VOL[n.role] || 0.6) * hv, n.d * this.spb);
    }
    if (this.metronome) {
      while (this.nextClick < Math.min(horizon, end)) {
        this.click(this.timeOf(this.nextClick), this.nextClick % this.beatsPerBar === 0);
        this.nextClick++;
      }
    }
    if (this.now() >= end) {
      if (this.loop) { this.play(this.loopRange ? this.loopRange[0] : 0); return; }
      this.playing = false;
      clearInterval(this.timer);
      this.beat = this.length;
      if (this.onEnd) this.onEnd();
    }
    this.voices = this.voices.filter((v) => v.end > this.ctx.currentTime);
  }
  // durSec: how long the key is held; the damper then stops the string.
  strike(midi, when, vol = 0.7, durSec = 1) {
    const ctx = this.ensure();
    const src = ctx.createBufferSource();
    src.buffer = pianoBuffer(ctx, midi);
    const g = ctx.createGain();
    const v = vol * (0.92 + Math.random() * 0.08);
    g.gain.value = v;
    const hold = Math.max(0.12, durSec * 0.97);
    const at = Math.max(when, ctx.currentTime);
    g.gain.setValueAtTime(v, at + hold);
    g.gain.setTargetAtTime(0, at + hold, 0.09);
    src.connect(g).connect(this.master);
    src.start(at);
    const stopAt = Math.min(at + src.buffer.duration, at + hold + 0.6);
    src.stop(stopAt);
    this.voices.push({ src, g, end: stopAt });
  }
  click(when, accent) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = accent ? 1600 : 1100;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(accent ? 0.25 : 0.14, when + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
    o.connect(g).connect(ctx.destination);
    o.start(when);
    o.stop(when + 0.06);
  }
}
