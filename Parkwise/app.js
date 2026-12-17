"use strict";
// Parkwise for the web. Parking data stays in this browser (localStorage). Pro features (custom alert times, unlimited history, spend insights, CSV) are unlocked here.
let active = K.get("active", null), stays = K.get("history", []), tab = "park", walking = false, here = null, heading = null, watchId = null, draft = null, openId = null;
const $ = document.getElementById("app");
const save = () => { try { K.set("active", active); K.set("history", stays); return true; } catch { K.toast("Browser storage is full. Delete some old stays."); return false; } };
const dur = (ms) => { const m = Math.max(0, Math.round(ms / 6e4)), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : `${m} min`; };
const clock = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
const distStr = (m) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`);
const summary = (s) => [s.level && `Floor ${s.level}`, s.spot && `Bay ${s.spot}`].filter(Boolean).join(" · ") || s.address || "Saved spot";
const est = (s, at = Date.now()) => (s.rate > 0 ? Math.round(s.rate * (Math.max(0, (s.ended || at) - s.started) / 36e5) * 100) / 100 : null);
const costOf = (s) => (s.cost != null ? s.cost : est(s) || 0);
const mapSrc = (lat, lon) => { const d = 0.003; return `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d},${lat - d},${lon + d},${lat + d}&layer=mapnik&marker=${lat},${lon}`; };
const mapsLink = (s) => (/iPhone|iPad|Mac/.test(navigator.userAgent) ? `https://maps.apple.com/?daddr=${s.lat},${s.lon}&dirflg=w` : `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}&travelmode=walking`);
function haversine(a, b) { const R = 6371e3, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r, x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
function bearing(a, b) { const r = Math.PI / 180, y = Math.sin((b.lon - a.lon) * r) * Math.cos(b.lat * r), x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lon - a.lon) * r); return (Math.atan2(y, x) / r + 360) % 360; }

function setTab(t) { tab = t; walking = false; openId = null; stopWatch(); render(); scrollTo(0, 0); }
function render() {
  K.tabs([["park", "🚗", "Park"], ["history", "🕘", "History"], ["spend", "📊", "Spend"], ["settings", "⚙️", "Settings"]], tab, setTab);
  ({ park, history: hist, spend, settings })[tab]();
}
function park() {
  if (walking && active) return walkBack();
  if (!active) {
    $.innerHTML = `<header class="top"><h1>Park</h1></header><div class="hero"><div class="e">🅿️</div><h2>Where's the car?</h2><p class="sub">Save your spot when you park. Add the floor, bay, a photo and a meter timer, and Parkwise walks you back.</p></div>
      <button class="park-btn" onclick="startSave()">🚗 I parked here</button>`; return;
  }
  const s = active, left = s.expires ? s.expires - Date.now() : null, cls = left == null ? "" : left <= 0 ? "over" : left <= 10 * 6e4 ? "warn" : "", e = est(s);
  $.innerHTML = `<header class="top"><h1>Parked</h1><button class="ghost" onclick="startSave(true)">Edit</button></header>
    <iframe class="map" src="${mapSrc(s.lat, s.lon)}" loading="lazy" title="Map of your car"></iframe>
    <div class="card"><b style="font-size:20px">${K.esc(summary(s))}</b><div class="small">${s.address && (s.level || s.spot) ? K.esc(s.address) + " · " : ""}Parked ${new Date(s.started).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} · ${dur(Date.now() - s.started)} ago</div>
      ${s.note ? `<p style="margin:8px 0 0">${K.esc(s.note)}</p>` : ""}${s.photo ? `<img class="photo" src="${s.photo}" alt="Photo of the spot">` : ""}</div>
    ${s.expires ? `<div class="card timer ${cls}"><div class="small">${left > 0 ? "Meter runs out in" : "Meter ran out"}</div><div class="t" id="tm">${left > 0 ? clock(left) : dur(-left) + " ago"}</div>
        <div class="small">at ${new Date(s.expires).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div>
        <div class="chips" style="justify-content:center;margin-top:8px">${[15, 30, 60].map((m) => `<span class="chip" onclick="extend(${m})">+${m} min</span>`).join("")}</div></div>`
      : `<button class="gray wide" onclick="startSave(true)">⏱ Add a meter timer</button>`}
    ${e != null ? `<div class="card" style="display:flex;justify-content:space-between"><span>💳 Cost so far</span><b>${K.money(e)}</b></div>` : ""}
    <button class="wide" style="margin-top:12px" onclick="walking=true;render()">🚶 Walk me back to my car</button>
    <div class="grid2" style="margin-top:10px"><a class="button gray" href="${mapsLink(s)}" target="_blank" rel="noopener" style="text-align:center;padding:12px;border-radius:12px;background:var(--line);color:var(--text);text-decoration:none;font-weight:600">🗺 Open in Maps</a>
      <button class="gray" onclick="shareSpot()">Share</button></div>
    <button class="danger wide" style="margin-top:14px" onclick="endPark()">🏁 I've left, end parking</button>`;
}
function startSave(edit) {
  draft = edit && active ? { ...active } : { id: K.uid(), lat: null, lon: null, acc: null, address: "", level: "", spot: "", note: "", photo: null, started: Date.now(), expires: null, leads: [10, 0], rate: null, cost: null, ended: null };
  const mins = draft.expires ? Math.max(0, Math.round((draft.expires - Date.now()) / 6e4)) : 0;
  K.sheet(edit ? "Edit spot" : "Save my spot", `<div id="gps" class="small" style="margin:0 4px 8px">${draft.lat != null ? "📍 Location saved" : "📍 Finding your location…"}</div>
    <div class="form"><div class="field"><label>Floor / level</label><input id="f-l" value="${K.esc(draft.level)}" placeholder="P2"></div>
      <div class="field"><label>Bay / spot</label><input id="f-s" value="${K.esc(draft.spot)}" placeholder="114"></div>
      <div class="field"><label>Place name</label><input id="f-a" value="${K.esc(draft.address)}" placeholder="Station car park"></div>
      <div class="field"><textarea id="f-n" rows="2" placeholder="Note (near the blue stairs)">${K.esc(draft.note)}</textarea></div></div>
    <button class="gray wide" id="f-ph" onclick="document.getElementById('cam').click()">${draft.photo ? "📷 Photo added ✓" : "📷 Add a photo"}</button>
    <div class="sec">Meter</div><div class="form"><div class="field"><label>Time left (min)</label><input id="f-m" type="number" min="0" inputmode="numeric" value="${mins || ""}" placeholder="No meter"></div>
      <div class="field"><label>Alert me</label><select id="f-ld">${[[10, "10 min before"], [5, "5 min before"], [15, "15 min before"], [30, "30 min before"]].map(([v, l]) => `<option value="${v}" ${draft.leads[0] === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
      <div class="field"><label>Hourly rate</label><input id="f-r" type="number" step="0.01" inputmode="decimal" value="${draft.rate || ""}" placeholder="Optional"></div></div>
    <div class="chips">${[30, 60, 120, 240].map((m) => `<span class="chip" onclick="document.getElementById('f-m').value=${m}">${m < 60 ? m + " min" : m / 60 + " h"}</span>`).join("")}</div>`,
    { saveLabel: edit ? "Save" : "Park", onSave: () => {
      if (draft.lat == null) { K.toast("Still finding your location…"); return false; }
      const m = +K.val("f-m") || 0;
      Object.assign(draft, { level: K.val("f-l").trim(), spot: K.val("f-s").trim(), address: K.val("f-a").trim(), note: K.val("f-n").trim(), expires: m ? Date.now() + m * 6e4 : null, leads: [+K.val("f-ld"), 0], rate: parseFloat(K.val("f-r")) || null });
      if (m && (!edit || !active.expires || Math.abs(active.expires - draft.expires) > 6e4)) draft.fired = [];
      const prev = active; active = draft; if (!save()) { active = prev; return false; }
      if (m) K.notifyPermission(); render(); K.toast(edit ? "Saved" : "Spot saved 🚗");
    } });
  if (draft.lat == null) locate();
}
function locate() {
  const g = document.getElementById("gps");
  if (!navigator.geolocation) { if (g) g.textContent = "Location isn't available in this browser."; return; }
  navigator.geolocation.getCurrentPosition((p) => { Object.assign(draft, { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy }); const g2 = document.getElementById("gps"); if (g2) g2.textContent = `📍 GPS accurate to about ${distStr(p.coords.accuracy)}`; },
    () => { const g2 = document.getElementById("gps"); if (g2) g2.innerHTML = `Couldn't get your location. Allow location for this site, then <a href="#" onclick="event.preventDefault();locate()">try again</a>.`; }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
}
document.getElementById("cam").addEventListener("change", (e) => {
  const f = e.target.files[0]; if (!f || !draft) return; const img = new Image();
  img.onload = () => { const s = Math.min(1, 800 / Math.max(img.width, img.height)), cv = document.createElement("canvas"); cv.width = img.width * s; cv.height = img.height * s;
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); draft.photo = cv.toDataURL("image/jpeg", 0.7); URL.revokeObjectURL(img.src); const b = document.getElementById("f-ph"); if (b) b.textContent = "📷 Photo added ✓"; };
  img.src = URL.createObjectURL(f); e.target.value = "";
});
function extend(m) { active.expires = Math.max(active.expires, Date.now()) + m * 6e4; active.fired = []; save(); render(); K.toast(`Meter extended ${m} min`); }
function endPark() {
  const e = est(active);
  K.sheet("End parking", `<p class="sub" style="margin:4px">Parked for ${dur(Date.now() - active.started)}.</p><div class="form"><div class="field"><label>What did it cost?</label><input id="f-c" type="number" step="0.01" inputmode="decimal" value="${e != null ? e.toFixed(2) : ""}" placeholder="0.00"></div></div>`,
    { saveLabel: "End", onSave: () => { const c = K.val("f-c"); active.ended = Date.now(); active.cost = c === "" ? null : parseFloat(c) || 0; delete active.fired; stays.unshift(active); active = null; save(); render(); K.toast("Parking ended"); } });
}
function shareSpot() {
  const s = active, url = `https://maps.apple.com/?ll=${s.lat},${s.lon}&q=My%20car`, t = `My car: ${summary(s)}`;
  if (navigator.share) navigator.share({ title: "My car", text: t, url }).catch(() => {}); else navigator.clipboard?.writeText(`${t}\n${url}`).then(() => K.toast("Copied"));
}
// ---- Walk back ----
function walkBack() {
  const s = active;
  $.innerHTML = `<header class="top"><button class="ghost" onclick="walking=false;stopWatch();render()">‹ Back</button></header>
    <h1 style="margin:0 4px">Back to your car</h1><p class="sub" style="margin:4px">${K.esc(summary(s))}</p>
    <div class="compass"><span class="n">N</span><div class="arrow" id="arrow">⬆︎</div></div>
    <div class="dist" id="dist">…</div><p class="small" style="text-align:center" id="hint">Finding you…</p>
    <button class="gray wide" id="cbtn" onclick="enableCompass()">🧭 Turn on compass</button>
    <a href="${mapsLink(s)}" target="_blank" rel="noopener" style="display:block;text-align:center;margin:14px;font-weight:600;color:var(--acc)">Open walking directions in Maps ›</a>
    ${s.photo ? `<img class="photo" src="${s.photo}" alt="">` : ""}`;
  startWatch(); updateWalk();
}
function startWatch() { if (watchId == null && navigator.geolocation) watchId = navigator.geolocation.watchPosition((p) => { here = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy }; updateWalk(); }, () => { const h = document.getElementById("hint"); if (h) h.textContent = "Allow location for this site to see the distance."; }, { enableHighAccuracy: true }); }
function stopWatch() { if (watchId != null) navigator.geolocation.clearWatch(watchId); watchId = null; }
function updateWalk() {
  if (!walking || !active || !here) return; const d = haversine(here, active), b = bearing(here, active);
  const a = document.getElementById("arrow"), t = document.getElementById("dist"), h = document.getElementById("hint"); if (!a) return;
  t.textContent = d < 15 ? "You're here 🎉" : distStr(d);
  a.style.transform = `rotate(${b - (heading ?? 0)}deg)`;
  h.textContent = d < 15 ? "Look around for your car." : `About a ${Math.max(1, Math.round(d / 80))} min walk${heading == null ? " · arrow points from north" : ""} · GPS ±${Math.round(here.acc)} m`;
}
async function enableCompass() {
  try { if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission) { if ((await DeviceOrientationEvent.requestPermission()) !== "granted") return K.toast("Compass not allowed"); } } catch { return K.toast("Compass not available"); }
  const on = (e) => { const h = e.webkitCompassHeading ?? (e.absolute && e.alpha != null ? 360 - e.alpha : null); if (h != null) { heading = h; updateWalk(); } };
  addEventListener("deviceorientationabsolute", on); addEventListener("deviceorientation", on);
  const c = document.getElementById("cbtn"); if (c) c.remove(); K.toast("Hold your phone flat");
}
// ---- History & spend ----
function hist() {
  if (openId) { const s = stays.find((x) => x.id === openId); if (!s) { openId = null; return hist(); }
    $.innerHTML = `<header class="top"><button class="ghost" onclick="openId=null;render()">‹ History</button></header><h1 style="margin:0 4px">${K.esc(summary(s))}</h1>
      <p class="sub" style="margin:4px">${K.fmtDate(s.started, { weekday: "short", month: "short", day: "numeric", year: "numeric" })} · ${dur(s.ended - s.started)} · ${K.money(costOf(s))}</p>
      <iframe class="map" src="${mapSrc(s.lat, s.lon)}" loading="lazy" title="Map"></iframe>${s.note ? `<div class="card">${K.esc(s.note)}</div>` : ""}${s.photo ? `<img class="photo" src="${s.photo}" alt="">` : ""}
      <button class="danger wide" style="margin-top:14px" onclick="stays=stays.filter(x=>x.id!=='${s.id}');save();openId=null;render()">Delete stay</button>`; return; }
  $.innerHTML = `<header class="top"><h1>History</h1></header>${stays.length ? `<div class="list">${stays.map((s) => `<div class="item" onclick="openId='${s.id}';render();scrollTo(0,0)"><div class="icon" style="background:#0a84ff22">🚗</div>
      <div class="grow"><b>${K.esc(summary(s))}</b><span class="small">${K.fmtDate(s.started, { weekday: "short", month: "short", day: "numeric" })} · ${dur(s.ended - s.started)}</span></div><b>${K.money(costOf(s))}</b></div>`).join("")}</div>`
    : `<div class="empty"><div class="e">🕘</div>No past stays yet.<br>End a parking session to see it here.</div>`}`;
}
function spend() {
  const now = new Date(), som = (k) => new Date(now.getFullYear(), now.getMonth() + k, 1).getTime();
  const sum = (a, b) => stays.filter((s) => s.started >= a && s.started < b).reduce((t, s) => t + costOf(s), 0);
  const months = [...Array(6)].map((_, i) => [new Date(som(i - 5)).toLocaleDateString(undefined, { month: "short" }), sum(som(i - 5), som(i - 4))]), mx = Math.max(1, ...months.map((m) => m[1]));
  const places = Object.values(stays.reduce((m, s) => { const n = summary(s); (m[n] ||= { n, t: 0, c: 0 }).t += costOf(s); m[n].c++; return m; }, {})).sort((a, b) => b.t - a.t).slice(0, 5);
  const year = sum(new Date(now.getFullYear(), 0, 1).getTime(), Infinity);
  $.innerHTML = `<header class="top"><h1>Spend</h1></header>
    <div class="grid2"><div class="card"><div class="small">This month</div><b style="font-size:24px">${K.money(sum(som(0), som(1)))}</b><div class="small">Last month ${K.money(sum(som(-1), som(0)))}</div></div>
      <div class="card"><div class="small">This year</div><b style="font-size:24px">${K.money(year)}</b><div class="small">Avg ${K.money(stays.length ? stays.reduce((t, s) => t + costOf(s), 0) / stays.length : 0)} a stay</div></div></div>
    <div class="sec">Last 6 months</div><div class="card"><div class="bars2">${months.map(([m, v]) => `<div><span>${v ? K.money(v).replace(/\.00$/, "") : ""}</span><i style="height:${(v / mx) * 90}%"></i>${m}</div>`).join("")}</div></div>
    <div class="sec">Top places</div><div class="list">${places.length ? places.map((p) => `<div class="item"><div class="grow"><b>${K.esc(p.n)}</b><span class="small">${p.c} stay${p.c > 1 ? "s" : ""}</span></div><b>${K.money(p.t)}</b></div>`).join("") : `<div class="item sub">No spending logged yet.</div>`}</div>
    <div class="list"><div class="item" onclick="exportCSV()">📤<div class="grow">Export history as CSV</div>›</div></div>`;
}
function exportCSV() { K.download("parkwise.csv", K.csv([["started", "ended", "minutes", "place", "floor", "bay", "cost", "latitude", "longitude"], ...stays.map((s) => [new Date(s.started).toISOString(), new Date(s.ended).toISOString(), Math.round((s.ended - s.started) / 6e4), s.address, s.level, s.spot, costOf(s).toFixed(2), s.lat, s.lon])])); }
function settings() {
  const cur = K.get("currency", "USD");
  $.innerHTML = `<header class="top"><h1>Settings</h1></header>
    <div class="form"><div class="field"><label>Meter alerts</label><span style="flex:1"></span><button class="gray" onclick="K.notifyPermission().then(ok=>K.toast(ok?'Alerts on':'Not allowed in this browser'))">Enable</button></div>
      <div class="field"><label>Currency</label><select onchange="K.set('currency',this.value);render()">${["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "INR"].map((c) => `<option ${c === cur ? "selected" : ""}>${c}</option>`).join("")}</select></div></div>
    <p class="small" style="margin:6px 16px">Web alerts fire while Parkwise is open. On iPhone, add it to your Home Screen and allow notifications for the best results.</p>
    <div class="list" style="margin-top:14px"><div class="item" style="color:var(--red)" onclick="if(confirm('Delete all parking history?')){stays=[];save();render()}">🗑️<div class="grow">Clear history</div></div></div>
    <p class="small" style="text-align:center;margin:16px">Your spots stay in this browser. Pro is unlocked on the web.<br>Maps © OpenStreetMap contributors.<br><a href="https://github.com/mabram12/Parkwise">Source on GitHub</a></p>`;
}
function tick() {
  if (!active || !active.expires) return; const left = active.expires - Date.now(); active.fired ||= [];
  for (const lead of active.leads) if (left <= lead * 6e4 && !active.fired.includes(lead)) { active.fired.push(lead); save(); K.buzz([200, 100, 200]);
    const msg = lead ? `Your meter runs out in ${lead} minutes.` : "Your meter has run out."; K.notify("Parkwise", msg); K.toast("⏰ " + msg); if (tab === "park" && !walking) render(); }
  const t = document.getElementById("tm"); if (t && left > 0) t.textContent = clock(left); else if (t && tab === "park" && !walking && t.textContent.indexOf("ago") < 0) render();
}
render(); setInterval(tick, 1000);
