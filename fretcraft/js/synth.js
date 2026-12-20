// Karplus-Strong plucked-string synth and a lookahead scheduler driven by the audio clock.
const cache = new Map();

function pluckBuffer(ctx, midi) {
  const keyName = midi + ':' + ctx.sampleRate;
  if (cache.has(keyName)) return cache.get(keyName);
  const sr = ctx.sampleRate;
  const f = 440 * 2 ** ((midi - 69) / 12);
  // The two-point average reads the newer neighbour, so the loop period is N - 0.5 samples.
  const exact = sr / f + 0.5;
  const N = Math.max(2, Math.round(exact));
  const rate = (N - 0.5) / (sr / f);
  const T = 3.2 - ((midi - 40) / 40) * 1.6; // seconds to -60 dB
  const rho = Math.pow(10, -3 / (T * f)); // per period
  const len = Math.floor(sr * Math.min(3.5, T + 0.3));
  const out = new Float32Array(len);
  const ring = new Float32Array(N);
  // soft flesh pluck: low-passed noise burst
  let prev = 0;
  for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; prev = prev * 0.55 + r * 0.45; ring[i] = prev; }
  let idx = 0, peak = 0;
  const g = Math.pow(rho, 1 / N) * 0.5;
  for (let i = 0; i < len; i++) {
    const a = ring[idx];
    const b = ring[(idx + 1) % N];
    ring[idx] = (a + b) * g;
    out[i] = a;
    peak = Math.max(peak, Math.abs(a));
    idx = (idx + 1) % N;
  }
  const fade = Math.floor(sr * 0.05);
  for (let i = 0; i < len; i++) {
    out[i] /= peak || 1;
    if (i > len - fade) out[i] *= (len - i) / fade;
  }
  const buf = ctx.createBuffer(1, len, sr);
  buf.copyToChannel(out, 0);
  const entry = { buf, rate };
  cache.set(keyName, entry);
  return entry;
}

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
    this.metronome = false;
    this.beatsPerBar = 4;
    this.onEnd = null;
    this.voices = [];
    this.muted = false;
  }
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      const tone = this.ctx.createBiquadFilter();
      tone.type = 'lowpass';
      tone.frequency.value = 4200;
      const body = this.ctx.createBiquadFilter();
      body.type = 'peaking';
      body.frequency.value = 220;
      body.gain.value = 4;
      this.master.connect(body).connect(tone).connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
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
  now() {
    if (!this.playing) return this.beat;
    return this.startBeat + (this.ctx.currentTime - this.startTime) / this.spb;
  }
  play(fromBeat = this.beat) {
    this.ensure();
    if (fromBeat >= this.length - 0.01) fromBeat = 0;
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
    for (const v of this.voices) { try { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, 0.02); v.src.stop(t + 0.1); } catch (e) { /* already stopped */ } }
    this.voices = [];
  }
  timeOf(beat) { return this.startTime + (beat - this.startBeat) * this.spb; }
  tick() {
    if (!this.playing) return;
    const horizon = this.now() + 0.15 / this.spb + 0.1;
    while (this.cursor < this.notes.length && this.notes[this.cursor].t < Math.min(horizon, this.length)) {
      const n = this.notes[this.cursor++];
      if (!this.muted) this.pluck(n.sound ?? n.midi, this.timeOf(n.t), n.role, n.d * this.spb);
    }
    if (this.metronome) {
      while (this.nextClick < Math.min(horizon, this.length)) {
        this.click(this.timeOf(this.nextClick), this.nextClick % this.beatsPerBar === 0);
        this.nextClick++;
      }
    }
    if (this.now() >= this.length) {
      if (this.loop) { this.play(0); return; }
      this.playing = false;
      clearInterval(this.timer);
      this.beat = this.length;
      if (this.onEnd) this.onEnd();
    }
    this.voices = this.voices.filter((v) => v.end > this.ctx.currentTime);
  }
  pluck(midi, when, role = 'melody', durSec = 1) {
    const ctx = this.ensure();
    const { buf, rate } = pluckBuffer(ctx, midi);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    const vol = role === 'melody' ? 0.9 : role === 'bass' ? 0.55 : 0.38;
    g.gain.value = vol;
    const ring = Math.max(0.25, durSec + 0.35);
    g.gain.setValueAtTime(vol, when + ring);
    g.gain.setTargetAtTime(0, when + ring, 0.08);
    src.connect(g).connect(this.master);
    src.start(Math.max(when, ctx.currentTime));
    src.stop(when + ring + 0.5);
    this.voices.push({ src, g, end: when + ring + 0.5 });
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
