"use strict";
// Boss fights, ported from SkyLink's BossEngine. Arena is 360 × 640 units.
(function () {
  const W = 360, H = 640, HP = { thunderhead: 260, ironGull: 340, wyrm: 420 };
  let raf = null;
  window.stopBoss = () => { if (raf) cancelAnimationFrame(raf); raf = null; };

  function Engine(kind) {
    const R = rng(7);
    const rd = (a, b) => a + R.next() * (b - a);
    const e = { kind, phase: "ready", time: 0, fight: 0, player: { x: 180, y: 560 }, target: null, hearts: 3, hits: 0, inv: -1,
      boss: { x: 180, y: 140 }, hp: HP[kind], hitAt: -10, bolts: [], shots: [], beams: [] };
    let cd = 0, timers = [1.2, kind === "ironGull" ? 4 : 2.5, 1.0], mp = 0, spin = 0, lastStage = 1, dive = null, diveFrom, diveTo, diveDone = false;
    const frac = () => Math.max(0, e.hp) / HP[kind];
    const stage = () => (frac() > 0.5 ? 1 : frac() > 0.25 ? 2 : 3);
    e.stage = stage;
    const home = () => kind === "thunderhead" ? { x: 180 + 120 * Math.sin(mp * 0.6), y: 130 + 18 * Math.sin(mp * 1.1) }
      : kind === "ironGull" ? { x: 180 + 130 * Math.sin(mp * 0.9), y: 150 + 30 * Math.sin(mp * 1.7) }
      : { x: 180 + 110 * Math.sin(mp * 0.7), y: 150 + 45 * Math.sin(mp * 1.4) };
    const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const ring = (n, sp, off, o) => { for (let i = 0; i < n; i++) { const a = off + i * 2 * Math.PI / n; e.shots.push({ x: o.x, y: o.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 6, s: 0 }); } };
    const fan = (n, spread, sp) => { const aim = Math.atan2(e.player.y - e.boss.y, e.player.x - e.boss.x); for (let i = 0; i < n; i++) { const a = aim + (i - (n - 1) / 2) * spread; e.shots.push({ x: e.boss.x, y: e.boss.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 6, s: 0 }); } };
    const strike = (x) => e.beams.push({ x, w: 34, warn: e.time + 0.9, end: e.time + 1.25 });
    e.boss = home();
    e.step = (raw) => {
      const dt = Math.min(Math.max(raw, 0), 1 / 30);
      e.time += dt; if (e.phase !== "fighting") return;
      e.fight += dt;
      if (e.target) {
        const t = { x: Math.min(Math.max(e.target.x, 14), W - 14), y: Math.min(Math.max(e.target.y, 230), H - 24) };
        const dx = t.x - e.player.x, dy = t.y - e.player.y, L = Math.hypot(dx, dy), m = 1100 * dt;
        e.player = L <= m ? t : { x: e.player.x + dx * m / L, y: e.player.y + dy * m / L };
      }
      cd -= dt; if (cd <= 0) { cd += 0.1; e.bolts.push({ x: e.player.x, y: e.player.y - 18 }); }
      e.bolts = e.bolts.filter((b) => { b.y -= 760 * dt; if (dist(b, e.boss) < 46) { e.hp--; e.hitAt = e.time; return false; } return b.y > -12; });
      const s = stage();
      mp += dt * [1, 1, 1.3, 1.6][s];
      if (dive == null) e.boss = home();
      else {
        const t = e.time - dive, raised = { x: diveFrom.x, y: diveFrom.y - 24 };
        if (t < 0.4) e.boss = lerp(diveFrom, raised, t / 0.4);
        else if (t < 0.85) { const k = (t - 0.4) / 0.45; e.boss = lerp(raised, diveTo, k * k); }
        else if (t < 1.5) { if (!diveDone) { diveDone = true; ring(10, 150, 0, e.boss); } e.boss = lerp(diveTo, home(), (t - 0.85) / 0.65); }
        else { dive = null; e.boss = home(); }
      }
      if (s !== lastStage) { lastStage = s; e.shots = []; e.stageAt = e.time; }
      for (let i = 0; i < 3; i++) timers[i] -= dt;
      if (kind === "thunderhead") {
        if (timers[0] <= 0) { timers[0] = [0, 1.7, 1.3, 1.0][s]; spin += Math.PI / 12; ring([0, 12, 16, 20][s], [0, 120, 140, 155][s], spin, e.boss); }
        if (timers[1] <= 0) { timers[1] = [0, 3.2, 2.6, 2.0][s]; strike(e.player.x); for (let k = 1; k < s; k++) strike(rd(20, W - 20)); }
        if (s === 3 && timers[2] <= 0) { timers[2] = 0.22; e.shots.push({ x: rd(8, W - 8), y: -8, vx: rd(-20, 20), vy: rd(170, 230), r: 4.5, s: 1 }); }
      } else if (kind === "ironGull") {
        if (timers[0] <= 0 && dive == null) { timers[0] = [0, 1.2, 0.95, 0.8][s]; fan([0, 5, 7, 9][s], 0.2, [0, 170, 190, 210][s]); }
        if (timers[1] <= 0 && dive == null) { timers[1] = [0, 6, 4.5, 3.5][s]; dive = e.time; diveFrom = { ...e.boss }; diveTo = { x: e.player.x, y: Math.min(e.player.y, 560) }; diveDone = false; }
        if (s >= 2 && timers[2] <= 0) { timers[2] = s === 2 ? 0.5 : 0.32; e.shots.push({ x: e.boss.x, y: e.boss.y, vx: rd(-70, 70), vy: rd(80, 120), r: 6, s: 1 }); }
      } else {
        if (timers[0] <= 0) {
          timers[0] = [0, 0.09, 0.075, 0.06][s];
          const arms = s + 1, dir = s === 3 && Math.floor(e.fight / 4) % 2 === 1 ? -1 : 1; spin += 0.27 * dir;
          for (let a = 0; a < arms; a++) { const ang = spin + a * 2 * Math.PI / arms, sp = [0, 130, 145, 160][s]; e.shots.push({ x: e.boss.x, y: e.boss.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: 5, s: 0 }); }
        }
        if (timers[1] <= 0) { timers[1] = [0, 2, 1.6, 1.3][s]; fan(3, 0.12, 230); }
        if (s === 3 && timers[2] <= 0) { timers[2] = 3.5; strike(e.player.x); strike(rd(20, W - 20)); }
      }
      e.shots = e.shots.filter((q) => { q.x += q.vx * dt; q.y += q.vy * dt; return q.x > -30 && q.x < W + 30 && q.y > -30 && q.y < H + 30; });
      e.beams = e.beams.filter((b) => e.time < b.end);
      if (e.time >= e.inv) {
        const p = e.player;
        const hit = e.shots.some((q) => dist(q, p) < q.r + 5) || e.beams.some((b) => e.time >= b.warn && Math.abs(b.x - p.x) < b.w / 2 + 5) || dist(e.boss, p) < 46 * 0.75 + 5;
        if (hit) {
          e.hearts--; e.hits++; e.inv = e.time + 1.6; buzz(60);
          e.shots = e.shots.filter((q) => dist(q, p) >= 90);
          if (e.hearts <= 0) { e.hearts = 0; e.phase = "lost"; e.beams = []; }
        }
      }
      if (e.hp <= 0) { e.hp = 0; e.phase = "won"; e.shots = []; e.beams = []; }
    };
    e.score = () => Math.round((e.fight + e.hits * 5) * 100);
    return e;
  }

  window.renderBossFight = function (b) {
    stopBoss();
    $app.innerHTML = `<div class="top"><button class="back" onclick="back()">‹ Back</button><b>${b.emoji} ${b.title}</b><span class="timer" id="bt">0:00.0</span></div>
      <canvas id="boss"></canvas><div id="bossmsg"></div>`;
    const cv = document.getElementById("boss"), ctx = cv.getContext("2d");
    const availH = window.innerHeight - cv.getBoundingClientRect().top - 16, availW = Math.min(document.querySelector("main").clientWidth, 560);
    const scale = Math.min(availW / W, availH / H), dpr = window.devicePixelRatio || 1;
    cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.width = W * scale * dpr; cv.height = H * scale * dpr;
    let e = Engine(b.id), last = performance.now(), saved = false;
    // Relative drag: the plane follows your finger's movement, so your thumb never covers it.
    let drag = null;
    const toArena = (ev) => { const r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) / scale, y: (ev.clientY - r.top) / scale }; };
    cv.onpointerdown = (ev) => {
      cv.setPointerCapture(ev.pointerId);
      if (e.phase === "ready") e.phase = "fighting";
      else if (e.phase !== "fighting") { e = Engine(b.id); saved = false; e.phase = "fighting"; }
      drag = { f: toArena(ev), p: { ...e.player } }; e.target = { ...e.player };
    };
    cv.onpointerup = cv.onpointercancel = () => { drag = null; e.target = null; };
    const frame = (now) => {
      e.step((now - last) / 1000); last = now;
      draw(); raf = requestAnimationFrame(frame);
    };
    // keep relative drag stable: re-anchor each frame to current finger
    cv.onpointermove = (ev) => {
      if (!drag) return; const f = toArena(ev);
      if (drag.f) e.target = { x: e.player.x + (f.x - drag.f.x) * 1.3, y: e.player.y + (f.y - drag.f.y) * 1.3 };
      drag.f = f;
    };
    function draw() {
      ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#132a5e"); g.addColorStop(1, "#3d6fb8"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.08)";
      for (let i = 0; i < 6; i++) { const y = ((e.time * 40 + i * 120) % 760) - 60; ctx.beginPath(); ctx.ellipse((i * 97) % W, y, 60, 18, 0, 0, 7); ctx.fill(); }
      for (const bm of e.beams) {
        const on = e.time >= bm.warn;
        ctx.fillStyle = on ? "rgba(255,240,120,.85)" : `rgba(255,240,120,${0.12 + 0.12 * Math.sin(e.time * 30)})`;
        ctx.fillRect(bm.x - bm.w / 2, 0, bm.w, H);
      }
      const flash = e.time - e.hitAt < 0.05;
      ctx.font = "84px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.globalAlpha = flash ? 0.85 : 1; ctx.fillText(b.emoji, e.boss.x, e.boss.y); ctx.globalAlpha = 1;
      ctx.fillStyle = "#ffe58a"; for (const bo of e.bolts) ctx.fillRect(bo.x - 2, bo.y - 7, 4, 14);
      for (const q of e.shots) { ctx.fillStyle = q.s ? "#bfe3ff" : "#ff6b8b"; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke(); }
      if (!(e.time < e.inv && Math.floor(e.time * 12) % 2)) {
        ctx.save(); ctx.translate(e.player.x, e.player.y); ctx.rotate(-Math.PI / 4); ctx.font = "30px system-ui"; ctx.fillText("✈️", 0, 0); ctx.restore();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(e.player.x, e.player.y, 3, 0, 7); ctx.fill();
      }
      // HUD
      ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(16, 16, W - 32, 10);
      ctx.fillStyle = e.stage() === 3 ? "#ff5a6e" : e.stage() === 2 ? "#ffb547" : "#4fd58a"; ctx.fillRect(16, 16, (W - 32) * e.hp / HP[b.id], 10);
      ctx.font = "18px system-ui"; ctx.textAlign = "left"; ctx.fillText("❤️".repeat(e.hearts) + "🖤".repeat(3 - e.hearts), 14, 44);
      document.getElementById("bt").textContent = fmt(e.fight + e.hits * 5);
      if (e.phase !== "fighting") {
        ctx.fillStyle = "rgba(5,10,30,.6)"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#fff"; ctx.textAlign = "center";
        ctx.font = "bold 28px system-ui";
        const best = load("boss." + b.id, null);
        if (e.phase === "won" && !saved) { saved = true; if (best == null || e.score() < best) save("boss." + b.id, e.score()); buzz([30, 40, 80]); }
        const lines = e.phase === "ready" ? [b.title, "", "Touch and drag to fly", "Your plane fires by itself"]
          : e.phase === "won" ? ["Victory! 🏆", `Time ${fmt(e.score() / 100)}`, e.hits ? `(${e.hits} hit${e.hits > 1 ? "s" : ""} · +${e.hits * 5}s)` : "Flawless!", "Tap to fight again"]
          : ["Shot down 💥", `Boss at ${Math.round(e.hp / HP[b.id] * 100)}%`, "", "Tap to try again"];
        lines.forEach((l, i) => { ctx.font = i === 0 ? "bold 30px system-ui" : "18px system-ui"; ctx.fillText(l, W / 2, H / 2 - 50 + i * 34); });
        if (best != null) { ctx.font = "15px system-ui"; ctx.fillText(`Best ${fmt(load("boss." + b.id, best) / 100)}`, W / 2, H / 2 + 110); }
      }
    }
    raf = requestAnimationFrame(frame);
  };
})();
