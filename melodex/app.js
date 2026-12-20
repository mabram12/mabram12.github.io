"use strict";
// Melodex: keep every song idea, then find any of them again by humming it.
const $ = document.getElementById("app");
const STORE_SR = 22050;
let ideas = [], tab = "ideas", filter = "", results = null, lastQuery = null;
let ctx = null;
const audio = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; };
const fmtT = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// ---------- Audio helpers ----------
function resample(x, from, to) {
  if (from === to) return x; const ratio = from / to, n = Math.floor(x.length / ratio), out = new Float32Array(n);
  for (let i = 0; i < n; i++) { const p = i * ratio, k = Math.floor(p), f = p - k; out[i] = (x[k] || 0) * (1 - f) + (x[k + 1] || 0) * f; } return out;
}
const toPCM = (f) => { const o = new Int16Array(f.length); for (let i = 0; i < f.length; i++) o[i] = Math.max(-1, Math.min(1, f[i])) * 32767; return o.buffer; };
const fromPCM = (b) => { const i16 = new Int16Array(b), o = new Float32Array(i16.length); for (let i = 0; i < i16.length; i++) o[i] = i16[i] / 32767; return o; };

let player = null;
function stopPlay() { if (player) { try { player.src.stop(); } catch {} cancelAnimationFrame(player.raf); player = null; } document.querySelectorAll("[data-playing]").forEach((b) => { b.textContent = "▶︎"; b.removeAttribute("data-playing"); }); }
function play(idea, from = 0, btn) {
  stopPlay(); const c = audio(), data = fromPCM(idea.pcm), buf = c.createBuffer(1, data.length, idea.sr); buf.getChannelData(0).set(data);
  const src = c.createBufferSource(); src.buffer = buf; src.connect(c.destination); src.start(0, Math.max(0, from));
  const t0 = c.currentTime - from; player = { src, id: idea.id };
  if (btn) { btn.textContent = "⏸"; btn.setAttribute("data-playing", "1"); }
  const head = () => { const el = document.getElementById("head-" + idea.id); if (el) el.style.left = Math.min(100, ((c.currentTime - t0) / idea.dur) * 100) + "%"; if (player && player.id === idea.id) player.raf = requestAnimationFrame(head); };
  head(); src.onended = () => { if (player && player.src === src) stopPlay(); };
}

// ---------- Recording ----------
let mic = null;
async function startMic() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
  const c = audio(), src = c.createMediaStreamSource(stream), proc = c.createScriptProcessor(4096, 1, 1), sink = c.createGain(); sink.gain.value = 0;
  src.connect(proc); proc.connect(sink); sink.connect(c.destination);
  mic = { stream, proc, chunks: [], start: performance.now(), trace: [] };
  proc.onaudioprocess = (e) => mic && mic.chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
}
function stopMic() {
  const m = mic; mic = null; m.proc.disconnect(); m.stream.getTracks().forEach((t) => t.stop());
  const n = m.chunks.reduce((s, c) => s + c.length, 0), out = new Float32Array(n); let o = 0; for (const c of m.chunks) { out.set(c, o); o += c.length; }
  return out;
}
function liveLoop(canvasId, timerId, limit, onLimit) {
  if (!mic) return; const el = (performance.now() - mic.start) / 1000;
  const tEl = document.getElementById(timerId); if (tEl) tEl.textContent = fmtT(el);
  const recent = mic.chunks.slice(-2);
  if (recent.length) { const n = recent.reduce((s, c) => s + c.length, 0), buf = new Float32Array(n); let o = 0; for (const c of recent) { buf.set(c, o); o += c.length; }
    const v = Pitch.contour(buf, audio().sampleRate).midi.filter((x) => x != null); mic.trace.push(v.length ? Pitch.median(v.slice(-4)) : null); drawTrace(canvasId, mic.trace); }
  if (limit && el >= limit) return onLimit();
  mic.raf = requestAnimationFrame(() => liveLoop(canvasId, timerId, limit, onLimit));
}
function drawTrace(id, trace) {
  const cv = document.getElementById(id); if (!cv) return; const g = cv.getContext("2d"), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
  const vals = trace.filter((v) => v != null); if (!vals.length) return; const mid = Pitch.median(vals), step = W / Math.max(150, trace.length);
  g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--acc"); g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); let pen = false;
  trace.forEach((v, i) => { if (v == null) { pen = false; return; } const x = i * step, y = H / 2 - Math.max(-12, Math.min(12, v - mid)) * (H / 28); pen ? g.lineTo(x, y) : g.moveTo(x, y); pen = true; }); g.stroke();
}

// Analyse in slices so long imports don't freeze the page.
async function analyse(samples, sr, onProgress) {
  const slice = sr * 20, notes = [];
  for (let s = 0; s < samples.length; s += slice) {
    const part = samples.subarray(s, Math.min(samples.length, s + slice + sr * 0.3));
    Pitch.analyse(part, sr).notes.forEach((n) => { const t = n.t + s / sr; if (!notes.length || t > notes[notes.length - 1].t + 0.05) notes.push({ ...n, t }); });
    if (onProgress) onProgress(Math.min(1, (s + slice) / samples.length));
    await new Promise((r) => setTimeout(r, 0));
  }
  return notes;
}
async function makeIdea(samples, sr, title, source) {
  const stored = resample(samples, sr, STORE_SR);
  const notes = await analyse(stored, STORE_SR, (p) => K.toast(`Indexing the melody… ${Math.round(p * 100)}%`));
  return { id: K.uid(), title, created: Date.now(), dur: stored.length / STORE_SR, sr: STORE_SR, pcm: toPCM(stored), notes, key: Match.key(notes), tags: [], source };
}
function similarTo(notes, exceptId) {
  if (notes.length < 5) return [];
  const probe = notes.slice(0, Math.min(16, notes.length));
  return ideas.filter((i) => i.id !== exceptId).map((i) => ({ idea: i, ...Match.find(probe, i.notes) })).filter((r) => r.score >= 72).sort((a, b) => b.score - a.score);
}

// ---------- Rendering ----------
function roll(idea, h = 44) {
  const ns = idea.notes; if (!ns.length) return `<div class="roll" style="height:${h}px"><span class="small" style="padding:4px 8px">No melody found</span></div>`;
  const cen = Pitch.centre(ns), dur = Math.max(idea.dur, 0.5);
  return `<div class="roll" style="height:${h}px"><svg viewBox="0 0 1000 ${h}" preserveAspectRatio="none">${ns.map((n, i) => `<rect x="${(n.t / dur) * 1000}" y="${h / 2 - Math.max(-11, Math.min(11, cen[i])) * (h / 26) - 2}" width="${Math.max(4, (n.dur / dur) * 1000 - 2)}" height="4" rx="2"/>`).join("")}</svg><i class="head" id="head-${idea.id}"></i></div>`;
}
function setTab(t) { stopPlay(); tab = t; render(); window.scrollTo(0, 0); }
function render() {
  K.tabs([["ideas", "🎼", "Ideas"], ["record", "🎙️", "Record"], ["find", "🔎", "Hum to find"]], tab, setTab);
  ({ ideas: list, record, find: findView })[tab]();
}
function list() {
  const shown = ideas.filter((i) => !filter || (i.title + " " + i.tags.join(" ") + " " + i.key).toLowerCase().includes(filter.toLowerCase()));
  $.innerHTML = `<header class="top"><h1>Ideas</h1><label class="btn gray" style="font-size:15px;padding:9px 12px">Import<input type="file" accept="audio/*" multiple hidden onchange="importFiles(this.files)"></label></header>
    <button class="wide" onclick="setTab('find')" style="margin:4px 0 10px">🔎 Hum to find an idea</button>
    <input class="search" placeholder="Search titles, tags or keys" value="${K.esc(filter)}" oninput="filter=this.value;list();document.querySelector('.search').focus();document.querySelector('.search').setSelectionRange(9999,9999)">
    ${shown.length ? `<div class="list">${shown.map((i) => `<div class="item idea" onclick="detail('${i.id}')"><div class="grow"><b>${K.esc(i.title)}</b>
      <span class="small">${K.fmtDate(i.created, { month: "short", day: "numeric", year: "numeric" })} · ${fmtT(i.dur)}${i.key ? " · " + i.key : ""}${i.tags.length ? " · " + i.tags.map((t) => "#" + K.esc(t)).join(" ") : ""}</span>${roll(i, 30)}</div>
      <button class="round gray" onclick="event.stopPropagation();this.dataset.playing?stopPlay():play(ideas.find(x=>x.id==='${i.id}'),0,this)">▶︎</button></div>`).join("")}</div>`
      : `<div class="empty"><div class="e">🎼</div>${ideas.length ? "No ideas match that search." : "No ideas yet.<br>Record a melody, riff or hook, or import voice memos.<br>Later, hum a few notes to find it again."}<br><br>${ideas.length ? "" : `<button onclick="setTab('record')">Record an idea</button>`}</div>`}
    ${ideas.length ? `<p class="small" style="text-align:center">${ideas.length} idea${ideas.length > 1 ? "s" : ""}, all stored in this browser.</p>` : ""}`;
}
function record() {
  $.innerHTML = `<header class="top"><h1>Record</h1></header>
    <p class="sub">Sing, hum, whistle or play a single-line melody. Melodex indexes the tune so you can find it later by humming.</p>
    <canvas id="tr" class="trace" width="600" height="160"></canvas>
    <div style="text-align:center"><button id="rb" class="recbtn" onclick="toggleRecord()"><span></span></button><div id="rt" class="sub" style="margin-top:8px">Tap to record</div></div>`;
}
async function toggleRecord() {
  if (mic) { cancelAnimationFrame(mic.raf); const sr = audio().sampleRate, samples = stopMic(); return saveRecording(samples, sr); }
  try { await startMic(); } catch { K.toast("Melodex needs the microphone to record"); return; }
  document.getElementById("rb").classList.add("on"); liveLoop("tr", "rt", 600, () => toggleRecord());
}
async function saveRecording(samples, sr) {
  if (samples.length < sr * 0.8) { K.toast("That was too short"); record(); return; }
  document.getElementById("rt").textContent = "Indexing the melody…";
  const n = ideas.length + 1, idea = await makeIdea(samples, sr, `Idea ${n}`, "recorded");
  const dupes = similarTo(idea.notes, idea.id);
  K.sheet("Save idea", `<div class="form"><div class="field"><label>Title</label><input id="it" value="${K.esc(idea.title)}"></div><div class="field"><label>Tags</label><input id="ig" placeholder="chorus, sad, 6/8"></div></div>
    ${roll(idea, 60)}<p class="small">${idea.notes.length} notes${idea.key ? " · sounds like " + idea.key : ""} · ${fmtT(idea.dur)}</p>
    ${dupes.length ? `<div class="card dejavu">🔁 <b>Déjà vu?</b> This sounds a lot like <b>${K.esc(dupes[0].idea.title)}</b> from ${K.fmtDate(dupes[0].idea.created)} (${dupes[0].score}% match).<br><button class="ghost" onclick="play(ideas.find(x=>x.id==='${dupes[0].idea.id}'),${dupes[0].t})">▶︎ Hear the old one</button></div>` : ""}`,
    { onSave: () => { idea.title = K.val("it").trim() || idea.title; idea.tags = K.val("ig").split(",").map((s) => s.trim()).filter(Boolean); saveIdea(idea); }, saveLabel: "Save" });
  record();
}
async function saveIdea(idea) { await DB.put(idea); ideas = [idea, ...ideas.filter((i) => i.id !== idea.id)].sort((a, b) => b.created - a.created); K.toast("Saved 🎼"); if (tab === "ideas") list(); }
async function importFiles(files) {
  for (const f of files) {
    try {
      const buf = await audio().decodeAudioData(await f.arrayBuffer());
      const ch = buf.getChannelData(0), idea = await makeIdea(ch, buf.sampleRate, f.name.replace(/\.[^.]+$/, ""), "imported");
      idea.created = f.lastModified || Date.now(); await saveIdea(idea);
    } catch { K.toast(`Couldn't read ${f.name}`); }
  }
  tab = "ideas"; render();
}
function findView() {
  $.innerHTML = `<header class="top"><h1>Hum to find</h1></header>
    <p class="sub">Hum, sing or whistle a few seconds of the idea you're looking for. Any key, any speed.</p>
    <canvas id="qt" class="trace" width="600" height="160"></canvas>
    <div style="text-align:center"><button id="qb" class="recbtn" onclick="toggleQuery()" ${ideas.length ? "" : "disabled"}><span></span></button><div id="qtime" class="sub" style="margin-top:8px">${ideas.length ? "Tap and hum" : "Record or import some ideas first"}</div></div>
    <div id="res">${results ? resultsHTML() : ""}</div>`;
}
function resultsHTML() {
  if (!results.length) return `<div class="empty">Nothing close. Try humming a longer part, with a clear start to each note.</div>`;
  return `<div class="sec">Best matches</div><div class="list">${results.slice(0, 8).map((r, k) => `<div class="item"><div class="grow"><b>${k === 0 && r.score >= 60 ? "🎯 " : ""}${K.esc(r.idea.title)}</b>
    <span class="small">${r.score}% match · at ${fmtT(r.t)} · ${K.fmtDate(r.idea.created)}</span>${roll(r.idea, 30)}</div>
    <button class="gray" style="font-size:14px;padding:8px 10px" onclick="play(ideas.find(x=>x.id==='${r.idea.id}'),${Math.max(0, r.t - 0.3)},this)">▶︎ ${fmtT(r.t)}</button></div>`).join("")}</div>`;
}
async function toggleQuery() {
  if (mic) { cancelAnimationFrame(mic.raf); const sr = audio().sampleRate, s = stopMic(); return search(s, sr); }
  stopPlay(); results = null; try { await startMic(); } catch { K.toast("Melodex needs the microphone to hear you hum"); return; }
  document.getElementById("qb").classList.add("on"); document.getElementById("res").innerHTML = ""; liveLoop("qt", "qtime", 15, () => toggleQuery());
}
async function search(samples, sr) {
  const q = Pitch.analyse(samples, sr).notes; lastQuery = q;
  if (q.length < 3) { results = null; findView(); document.getElementById("qtime").textContent = "Melodex couldn't hear a tune. Hum a little louder."; return; }
  results = ideas.map((idea) => ({ idea, ...Match.find(q, idea.notes) })).filter((r) => r.score > 15).sort((a, b) => b.score - a.score);
  findView();
  if (results[0] && results[0].score >= 60) play(results[0].idea, Math.max(0, results[0].t - 0.3), document.querySelector("#res button"));
}
function detail(id) {
  const i = ideas.find((x) => x.id === id), sims = similarTo(i.notes, i.id);
  K.sheet(K.esc(i.title), `${roll(i, 80)}<div class="grid2" style="margin:10px 0"><button onclick="play(ideas.find(x=>x.id==='${i.id}'),0,this)">▶︎ Play</button><button class="gray" onclick="stopPlay()">Stop</button></div>
    <div class="form"><div class="field"><label>Title</label><input id="dt" value="${K.esc(i.title)}"></div><div class="field"><label>Tags</label><input id="dg" value="${K.esc(i.tags.join(", "))}"></div></div>
    <p class="small">${K.fmtDate(i.created, { weekday: "short", month: "short", day: "numeric", year: "numeric" })} · ${fmtT(i.dur)} · ${i.notes.length} notes${i.key ? " · " + i.key : ""} · ${i.source}</p>
    ${sims.length ? `<div class="sec">Sounds like</div><div class="list">${sims.slice(0, 4).map((s) => `<div class="item" onclick="detail('${s.idea.id}')"><div class="grow"><b>${K.esc(s.idea.title)}</b><span class="small">${s.score}% similar</span></div></div>`).join("")}</div>` : ""}
    <button class="danger wide" onclick="if(confirmDelete('${i.id}'))K.closeSheet()">Delete idea</button>`,
    { onSave: () => { i.title = K.val("dt").trim() || i.title; i.tags = K.val("dg").split(",").map((s) => s.trim()).filter(Boolean); saveIdea(i); }, saveLabel: "Save" });
}
function confirmDelete(id) {
  const b = document.querySelector(".sheet .danger");
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Tap again to delete"; return false; }
  stopPlay(); DB.del(id); ideas = ideas.filter((x) => x.id !== id); list(); K.toast("Deleted"); return true;
}
(async () => { try { ideas = (await DB.all()).sort((a, b) => b.created - a.created); } catch { ideas = []; } render(); })();
