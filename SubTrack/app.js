"use strict";
// SubTrack for the web. Data is kept in this browser (localStorage). Pro features are all unlocked here.
const CYCLES = { weekly: ["Weekly", "/wk", 52, "d", 7], monthly: ["Monthly", "/mo", 12, "m", 1], quarterly: ["Every 3 months", "/qtr", 4, "m", 3], semiannual: ["Every 6 months", "/6mo", 2, "m", 6], yearly: ["Yearly", "/yr", 1, "m", 12] };
const CATS = { entertainment: ["Streaming & TV", "📺", "#ff3b30"], music: ["Music & Audio", "🎵", "#ff2d55"], productivity: ["Productivity", "💼", "#007aff"], cloud: ["Cloud & Storage", "☁️", "#32ade6"],
  utilities: ["Bills & Utilities", "⚡️", "#ffcc00"], health: ["Health & Fitness", "❤️", "#34c759"], news: ["News & Reading", "📰", "#ff9500"], gaming: ["Gaming", "🎮", "#af52de"],
  education: ["Education", "🎓", "#5856d6"], finance: ["Finance & Insurance", "🏦", "#30b0c7"], shopping: ["Shopping & Delivery", "🛍️", "#a2845e"], other: ["Other", "▦", "#8e8e93"] };
const TEMPLATES = [["Netflix", "entertainment", "#FF453A", "monthly"], ["Disney+", "entertainment", "#0A84FF", "monthly"], ["YouTube Premium", "entertainment", "#FF375F", "monthly"], ["Spotify", "music", "#30D158", "monthly"],
  ["Apple Music", "music", "#FF375F", "monthly"], ["iCloud+", "cloud", "#64D2FF", "monthly"], ["Google One", "cloud", "#0A84FF", "monthly"], ["AI assistant", "productivity", "#1C1C1E", "monthly"], ["Microsoft 365", "productivity", "#FF9F0A", "yearly"],
  ["Gym membership", "health", "#30D158", "monthly"], ["Xbox Game Pass", "gaming", "#30D158", "monthly"], ["PlayStation Plus", "gaming", "#0A84FF", "yearly"], ["Amazon Prime", "shopping", "#FF9F0A", "yearly"],
  ["Phone plan", "utilities", "#5E5CE6", "monthly"], ["Internet", "utilities", "#64D2FF", "monthly"], ["Electricity", "utilities", "#FFD60A", "monthly"], ["Rent", "utilities", "#AC8E68", "monthly"], ["Car insurance", "finance", "#8E8E93", "yearly"]];
const COLORS = ["#5E5CE6", "#0A84FF", "#64D2FF", "#30D158", "#FFD60A", "#FF9F0A", "#FF453A", "#FF375F", "#BF5AF2", "#AC8E68", "#8E8E93", "#1C1C1E"];
let subs = K.get("subs", []), tab = "overview", calMonth = K.day(), calSel = null, listSort = K.get("sort", "date");
const save = () => K.set("subs", subs);
const $ = document.getElementById("app");
const yearly = (s) => (s.active ? s.price * CYCLES[s.cycle][2] : 0), monthly = (s) => yearly(s) / 12;
function step(base, cycle, k) { const c = CYCLES[cycle]; return c[3] === "d" ? K.addDays(base, c[4] * k) : K.addMonths(base, c[4] * k); }
function nextDate(s, ref = new Date()) { const today = K.day(ref), base = K.parse(s.first); let k = 0, d = base; while (d < today && k < 10000) { k++; d = step(base, s.cycle, k); } return d; }
function datesIn(s, start, end) { if (!s.active) return []; const out = [], base = nextDate(s, start); let i = 0, d = base; while (d < end && i < 1000) { out.push(d); i++; d = step(base, s.cycle, i); } return out; }
const daysUntil = (s) => K.diffDays(new Date(), nextDate(s));
const ico = (s) => `<div class="icon" style="background:${s.color}">${CATS[s.cat][1]}</div>`;
const dueLabel = (n) => (n === 0 ? "Today" : n === 1 ? "Tomorrow" : `in ${n} days`);

function setTab(t) { tab = t; render(); window.scrollTo(0, 0); }
function render() {
  K.tabs([["overview", "📊", "Overview"], ["list", "💳", "Subscriptions"], ["calendar", "📅", "Calendar"], ["insights", "📈", "Insights"], ["settings", "⚙️", "Settings"]], tab, setTab);
  ({ overview, list, calendar, insights, settings })[tab]();
}
const addBtn = `<button class="round" onclick="edit()">＋</button>`;
function overview() {
  const act = subs.filter((s) => s.active), m = act.reduce((a, s) => a + monthly(s), 0);
  const upcoming = act.map((s) => ({ s, d: nextDate(s), n: daysUntil(s) })).filter((x) => x.n <= 30).sort((a, b) => a.n - b.n);
  const week = upcoming.filter((x) => x.n <= 7).reduce((a, x) => a + x.s.price, 0), trials = act.filter((s) => s.trial && daysUntil(s) <= 7);
  $.innerHTML = `<header class="top"><h1>Overview</h1>${addBtn}</header>
    <div class="card"><div class="sub">Monthly spend</div><div class="big">${K.money(m)}</div>
      <div class="grid2" style="margin-top:10px"><div><div class="small">Per year</div><b>${K.money(m * 12)}</b></div><div><div class="small">Per day</div><b>${K.money(m * 12 / 365)}</b></div></div></div>
    <div class="grid2"><div class="card"><div class="small">Due in 7 days</div><b style="font-size:22px">${K.money(week)}</b></div><div class="card"><div class="small">Active</div><b style="font-size:22px">${act.length}</b></div></div>
    ${trials.length ? `<div class="card" style="border:1px solid var(--orange)"><b>⚠️ Free trial ending</b>${trials.map((s) => `<div class="small">${K.esc(s.name)} starts charging ${dueLabel(daysUntil(s))} (${K.money(s.price)})</div>`).join("")}</div>` : ""}
    <div class="sec">Next 30 days</div>
    ${upcoming.length ? `<div class="list">${upcoming.map(({ s, d, n }) => `<div class="item" onclick="edit('${s.id}')">${ico(s)}<div class="grow"><b>${K.esc(s.name)}</b><span class="small">${K.fmtDate(d, { weekday: "short", month: "short", day: "numeric" })} · ${dueLabel(n)}</span></div><div class="right"><b>${K.money(s.price)}</b>${s.trial ? '<span class="pill orange">Trial</span>' : ""}</div></div>`).join("")}</div>`
      : `<div class="empty"><div class="e">🧾</div>${subs.length ? "Nothing due in the next 30 days." : "Add your first subscription or bill to see what's coming up."}<br><br><button onclick="edit()">Add subscription</button></div>`}
    ${donut()}`;
}
function donut() {
  const by = {}; subs.filter((s) => s.active).forEach((s) => (by[s.cat] = (by[s.cat] || 0) + monthly(s)));
  const total = Object.values(by).reduce((a, b) => a + b, 0); if (!total) return "";
  let a0 = 0; const R = 50, C = 2 * Math.PI * R;
  const segs = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([c, v]) => { const len = (v / total) * C, s = `<circle r="${R}" cx="60" cy="60" fill="none" stroke="${CATS[c][2]}" stroke-width="18" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-a0}"/>`; a0 += len; return s; });
  return `<div class="sec">By category</div><div class="card donut"><svg width="120" height="120" viewBox="0 0 120 120" style="transform:rotate(-90deg)">${segs.join("")}</svg>
    <div class="legend">${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([c, v]) => `<div><i style="background:${CATS[c][2]}"></i>${CATS[c][0]} · ${K.money(v)}</div>`).join("")}</div></div>`;
}
function list() {
  const sorted = subs.slice().sort((a, b) => listSort === "price" ? monthly(b) - monthly(a) : listSort === "name" ? a.name.localeCompare(b.name) : (b.active - a.active) || daysUntil(a) - daysUntil(b));
  $.innerHTML = `<header class="top"><h1>Subscriptions</h1>${addBtn}</header>
    <div class="seg">${[["date", "Next due"], ["price", "Price"], ["name", "Name"]].map(([k, l]) => `<button class="${listSort === k ? "on" : ""}" onclick="listSort='${k}';K.set('sort',listSort);render()">${l}</button>`).join("")}</div>
    ${subs.length ? `<div class="list">${sorted.map((s) => `<div class="item" onclick="edit('${s.id}')" style="${s.active ? "" : "opacity:.5"}">${ico(s)}<div class="grow"><b>${K.esc(s.name)}</b><span class="small">${s.active ? `Next: ${K.fmtDate(nextDate(s))}` : "Paused"} · ${CATS[s.cat][0]}</span></div>
      <div class="right"><b>${K.money(s.price)}</b><div class="small">${CYCLES[s.cycle][1]}</div></div></div>`).join("")}</div>
      <p class="small" style="text-align:center">${subs.filter((s) => s.active).length} active · ${K.money(subs.reduce((a, s) => a + monthly(s), 0))} per month</p>`
      : `<div class="empty"><div class="e">💳</div>No subscriptions yet.<br><br><button onclick="edit()">Add subscription</button></div>`}
    <div class="sec">Quick add</div><div class="chips">${TEMPLATES.map((t, i) => `<span class="chip" onclick="edit(null,${i})">${CATS[t[1]][1]} ${t[0]}</span>`).join("")}</div>`;
}
function calendar() {
  const y = calMonth.getFullYear(), m = calMonth.getMonth(), first = new Date(y, m, 1), last = new Date(y, m + 1, 1), today = K.iso(new Date());
  const pays = {}; let monthTotal = 0;
  subs.forEach((s) => datesIn(s, first, last).forEach((d) => { (pays[K.iso(d)] = pays[K.iso(d)] || []).push(s); monthTotal += s.price; }));
  const lead = (first.getDay() + 6) % 7, cells = [];
  for (let i = 0; i < lead; i++) cells.push("<div></div>");
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
    const k = K.iso(new Date(y, m, d)), p = pays[k] || [];
    cells.push(`<div class="d ${k === today ? "today" : ""} ${k === calSel ? "sel" : ""}" onclick="calSel='${k}';render()">${d}<div class="dots">${p.slice(0, 4).map((s) => `<i style="background:${s.color}"></i>`).join("")}</div></div>`);
  }
  const selList = calSel && pays[calSel] ? pays[calSel] : [];
  $.innerHTML = `<header class="top"><h1>Calendar</h1>${addBtn}</header>
    <div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><button class="ghost" onclick="calMonth=K.addMonths(calMonth,-1);render()">‹</button>
      <b>${first.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</b><button class="ghost" onclick="calMonth=K.addMonths(calMonth,1);render()">›</button></div>
      <div class="cal">${["M", "T", "W", "T", "F", "S", "S"].map((h) => `<div class="h">${h}</div>`).join("")}${cells.join("")}</div>
      <p class="small" style="text-align:center;margin:10px 0 0">${K.money(monthTotal)} due this month</p></div>
    ${calSel ? `<div class="sec">${K.fmtDate(K.parse(calSel), { weekday: "long", month: "long", day: "numeric" })}</div>${selList.length ? `<div class="list">${selList.map((s) => `<div class="item" onclick="edit('${s.id}')">${ico(s)}<div class="grow"><b>${K.esc(s.name)}</b></div><b>${K.money(s.price)}</b></div>`).join("")}</div>` : `<p class="small">Nothing due.</p>`}` : ""}`;
}
function insights() {
  const act = subs.filter((s) => s.active), now = K.day(), months = [];
  for (let i = 0; i < 12; i++) { const a = K.addMonths(new Date(now.getFullYear(), now.getMonth(), 1), i), b = K.addMonths(a, 1); months.push([a, act.reduce((t, s) => t + datesIn(s, a, b).length * s.price, 0)]); }
  const max = Math.max(1, ...months.map((x) => x[1])), top = act.slice().sort((a, b) => yearly(b) - yearly(a)).slice(0, 5);
  const ideas = [];
  act.filter((s) => s.cycle === "monthly" && monthly(s) >= 5).forEach((s) => ideas.push(`Switching <b>${K.esc(s.name)}</b> to a yearly plan often saves ~15-20% (about ${K.money(yearly(s) * 0.17)} a year).`));
  const byCat = {}; act.forEach((s) => (byCat[s.cat] = (byCat[s.cat] || []).concat(s)));
  Object.entries(byCat).filter(([, v]) => v.length >= 3).forEach(([c, v]) => ideas.push(`You have ${v.length} ${CATS[c][0]} subscriptions. Rotating them (one at a time) could save ${K.money(v.slice(1).reduce((a, s) => a + monthly(s), 0))} a month.`));
  $.innerHTML = `<header class="top"><h1>Insights</h1></header>
    <div class="sec">12-month forecast</div><div class="card"><div class="bars">${months.map(([d, v]) => `<div><i style="height:${(v / max) * 100}%"></i>${d.toLocaleDateString(undefined, { month: "narrow" })}</div>`).join("")}</div>
      <p class="small" style="text-align:center;margin:8px 0 0">${K.money(months.reduce((a, x) => a + x[1], 0))} over the next 12 months</p></div>
    <div class="sec">Most expensive</div>${top.length ? `<div class="list">${top.map((s, i) => `<div class="item" onclick="edit('${s.id}')"><b style="width:20px">${i + 1}</b>${ico(s)}<div class="grow"><b>${K.esc(s.name)}</b></div><div class="right"><b>${K.money(yearly(s))}</b><div class="small">per year</div></div></div>`).join("")}</div>` : `<p class="small">Add subscriptions to see rankings.</p>`}
    ${cancelPlanner()}
    <div class="sec">Savings ideas</div><div class="card">${ideas.length ? ideas.map((t) => `<p style="margin:6px 0">💡 ${t}</p>`).join("") : `<p class="small" style="margin:0">No ideas yet. You're running lean!</p>`}</div>`;
}
function settings() {
  $.innerHTML = `<header class="top"><h1>Settings</h1></header>
    <div class="form"><div class="field"><label>Currency</label><select onchange="K.set('currency',this.value);render()">${["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "INR", "CHF", "SEK", "NZD"].map((c) => `<option ${K.get("currency", "USD") === c ? "selected" : ""}>${c}</option>`).join("")}</select></div></div>
    <div class="list"><div class="item" onclick="exportCSV()">📤<div class="grow">Export CSV</div>›</div><div class="item" onclick="enableNotifs()">🔔<div class="grow">Renewal alerts in this browser</div>›</div>
      <div class="item" onclick="if(confirm('Delete all subscriptions on this device?')){subs=[];save();render()}" style="color:var(--red)">🗑️<div class="grow">Delete all data</div></div></div>
    <p class="small">This is the web version of SubTrack. Your data stays in this browser on this device. Pro features (unlimited subscriptions, forecast, savings ideas, CSV export) are unlocked here. Browser alerts only show when the page is open; the iPhone app sends real reminders.</p>`;
}
function exportCSV() { K.download("subtrack.csv", K.csv([["Name", "Price", "Cycle", "Category", "First billing", "Next billing", "Yearly cost", "Active", "Trial", "Notes"], ...subs.map((s) => [s.name, s.price, CYCLES[s.cycle][0], CATS[s.cat][0], s.first, K.iso(nextDate(s)), yearly(s).toFixed(2), s.active, s.trial, s.notes])])); }
async function enableNotifs() { if (await K.notifyPermission()) { K.set("notify", true); K.toast("Alerts on"); checkDue(); } else K.toast("Notifications not allowed in this browser"); }
function checkDue() { if (!K.get("notify", false)) return; const key = K.iso(new Date()); if (K.get("notified", "") === key) return; subs.filter((s) => s.active && s.remind && daysUntil(s) === s.remindDays).forEach((s) => K.notify(`${s.name} renews ${dueLabel(daysUntil(s))}`, K.money(s.price))); K.set("notified", key); }

// ---------- What-if cancel planner + money saved by cancelling ----------
let whatIf = new Set();
const savedSoFar = (s) => (!s.active && s.cancelledOn ? Math.max(0, K.diffDays(K.parse(s.cancelledOn), new Date()) / 30.44) * (s.wasMonthly || 0) : 0);
function cancelPlanner() {
  const act = subs.filter((s) => s.active).sort((a, b) => monthly(b) - monthly(a)), gone = subs.filter((s) => !s.active && s.cancelledOn);
  const m = act.filter((s) => whatIf.has(s.id)).reduce((a, s) => a + monthly(s), 0), total = gone.reduce((a, s) => a + savedSoFar(s), 0);
  return `<div class="sec">What if I cancelled…</div><div class="list">${act.map((s) => `<div class="item" onclick="whatIf.has('${s.id}')?whatIf.delete('${s.id}'):whatIf.add('${s.id}');render()">${ico(s)}<div class="grow"><b>${K.esc(s.name)}</b><span class="small">${K.money(monthly(s))} a month</span></div><span style="font-size:22px">${whatIf.has(s.id) ? "✂️" : "⚪️"}</span></div>`).join("") || `<div class="item"><span class="sub">No active subscriptions.</span></div>`}</div>
    ${m ? `<div class="card"><b>You'd save ${K.money(m)} a month</b><div class="small">${K.money(m * 12)} a year · ${K.money(m * 60)} over 5 years</div>
      <button class="wide" style="margin-top:10px" onclick="cancelPicked()">I've cancelled these</button></div>` : ""}
    ${gone.length ? `<div class="card"><div class="small">Saved since you cancelled</div><b class="big" style="color:var(--green)">${K.money(total)}</b>
      <div class="small">${gone.map((s) => `${K.esc(s.name)} (${K.fmtDate(K.parse(s.cancelledOn))})`).join(" · ")}</div></div>` : ""}`;
}
function cancelPicked() {
  const picked = subs.filter((s) => whatIf.has(s.id));
  if (!picked.length || !confirm(`Mark ${picked.length} subscription${picked.length > 1 ? "s" : ""} as cancelled? You can switch them back on in Edit.`)) return;
  for (const s of picked) { s.wasMonthly = monthly(s); s.active = false; s.cancelledOn = K.iso(new Date()); }
  whatIf.clear(); save(); render(); K.toast("Nice! Savings are tracked in Insights");
}
function edit(id, tpl) {
  const ex = subs.find((s) => s.id === id), t = tpl != null ? TEMPLATES[tpl] : null;
  const s = ex ? { ...ex } : { id: K.uid(), name: t ? t[0] : "", price: "", cycle: t ? t[3] : "monthly", cat: t ? t[1] : "other", first: K.iso(new Date()), remind: true, remindDays: 1, notes: "", color: t ? t[2] : COLORS[0], active: true, trial: false };
  window._c = s.color;
  const html = `<div class="form"><div class="field"><label>Name</label><input id="f-name" value="${K.esc(s.name)}" placeholder="Netflix"></div>
    <div class="field"><label>Price</label><input id="f-price" type="number" inputmode="decimal" step="0.01" value="${s.price}" placeholder="9.99"></div>
    <div class="field"><label>Billing</label><select id="f-cycle">${Object.entries(CYCLES).map(([k, c]) => `<option value="${k}" ${s.cycle === k ? "selected" : ""}>${c[0]}</option>`).join("")}</select></div>
    <div class="field"><label>First bill</label><input id="f-first" type="date" value="${s.first}"></div>
    <div class="field"><label>Category</label><select id="f-cat">${Object.entries(CATS).map(([k, c]) => `<option value="${k}" ${s.cat === k ? "selected" : ""}>${c[1]} ${c[0]}</option>`).join("")}</select></div></div>
    <div class="colors">${COLORS.map((c) => `<i style="background:${c}" class="${c === s.color ? "on" : ""}" onclick="_c='${c}';this.parentNode.querySelectorAll('i').forEach(x=>x.classList.remove('on'));this.classList.add('on')"></i>`).join("")}</div>
    <div class="form"><div class="field"><label>Free trial</label><span style="flex:1"></span><input id="f-trial" type="checkbox" ${s.trial ? "checked" : ""}></div>
    <div class="field"><label>Active</label><span style="flex:1"></span><input id="f-active" type="checkbox" ${s.active ? "checked" : ""}></div>
    <div class="field"><label>Remind me</label><span style="flex:1"></span><input id="f-remind" type="checkbox" ${s.remind ? "checked" : ""}></div>
    <div class="field"><label>Days before</label><input id="f-days" type="number" min="0" max="30" value="${s.remindDays}"></div></div>
    <div class="form"><div class="field"><textarea id="f-notes" placeholder="Notes">${K.esc(s.notes)}</textarea></div></div>
    ${ex ? `<button class="danger wide" onclick="if(confirm('Delete ${K.esc(s.name).replace(/'/g, "")}?')){subs=subs.filter(x=>x.id!=='${s.id}');save();K.closeSheet();render()}">Delete subscription</button>` : ""}`;
  K.sheet(ex ? "Edit" : "New subscription", html, { onSave: () => {
    const name = K.val("f-name").trim(), price = parseFloat(K.val("f-price"));
    if (!name || !(price >= 0)) { K.toast("Add a name and a price"); return false; }
    Object.assign(s, { name, price, cycle: K.val("f-cycle"), first: K.val("f-first") || K.iso(new Date()), cat: K.val("f-cat"), color: _c, trial: K.val("f-trial"), active: K.val("f-active"), remind: K.val("f-remind"), remindDays: Math.max(0, Math.min(30, +K.val("f-days") || 0)), notes: K.val("f-notes") });
    if (s.active) { delete s.cancelledOn; delete s.wasMonthly; } else if (ex && ex.active) { s.cancelledOn = K.iso(new Date()); s.wasMonthly = monthly(ex); }
    if (ex) subs[subs.indexOf(ex)] = s; else subs.push(s);
    save(); render(); K.toast("Saved");
  } });
  if (!ex) setTimeout(() => { const f = document.getElementById(t ? "f-price" : "f-name"); if (f) f.focus(); }, 250);
}
render(); checkDue();
