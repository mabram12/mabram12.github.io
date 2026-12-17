"use strict";
// FreshKeep for the web. Your food list stays in this browser (localStorage). Premium features are all unlocked here.
const LOCS = { fridge: ["Fridge", "🧊"], freezer: ["Freezer", "❄️"], pantry: ["Pantry", "🗄️"] };
const CATS = { dairy: ["🧀", 7], meat: ["🥩", 3], fish: ["🐟", 2], produce: ["🥦", 6], fruit: ["🍎", 6], bakery: ["🍞", 4], eggs: ["🥚", 21], leftovers: ["🍱", 3], drinks: ["🧃", 10],
  condiments: ["🫙", 60], grains: ["🍚", 180], frozen: ["🧊", 90], snacks: ["🍪", 45], other: ["🛒", 7] };
const URG = [["Expired", "#ff3b30"], ["Expires today", "#ff9500"], ["Next 2 days", "#e6b800"], ["This week", "#00c7be"], ["Later", "#34c759"]];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const shelf = (cat, loc) => (loc === "freezer" ? 90 : CATS[cat][1]);
let items = K.get("items", null), tab = "kitchen", filter = "all", openRecipe = null;
if (!items) { const d = (n) => K.iso(K.addDays(K.day(), n));
  items = [["Milk", "dairy", "fridge", 1, 2, 1.5], ["Spinach", "produce", "fridge", 1, 1, 1.2], ["Chicken breast", "meat", "fridge", 1, 3, 4.5], ["Bananas", "fruit", "pantry", 5, 4, 1],
    ["Bread", "bakery", "pantry", 1, 0, 1.3], ["Eggs", "eggs", "fridge", 6, 14, 2.2], ["Peas", "frozen", "freezer", 1, 120, 1.1]]
    .map(([name, cat, loc, qty, days, price]) => ({ id: K.uid(), name, cat, loc, qty, exp: d(days), added: K.iso(K.day()), price, notes: "", status: "active", resolved: null }));
  K.set("items", items); }
const save = () => K.set("items", items);
const $ = document.getElementById("app");
const daysLeft = (it) => K.diffDays(K.day(), K.parse(it.exp));
const urg = (d) => (d < 0 ? 0 : d === 0 ? 1 : d <= 2 ? 2 : d <= 7 ? 3 : 4);
const label = (d) => (d < 0 ? (d === -1 ? "Expired yesterday" : `Expired ${-d} days ago`) : d === 0 ? "Expires today" : d === 1 ? "Expires tomorrow" : `${d} days left`);
const active = () => items.filter((i) => i.status === "active").sort((a, b) => a.exp.localeCompare(b.exp));

function setTab(t) { tab = t; openRecipe = null; render(); window.scrollTo(0, 0); }
function render() {
  K.tabs([["kitchen", "🧺", "Kitchen"], ["recipes", "🍳", "Use It Up"], ["impact", "📊", "Impact"], ["settings", "⚙️", "Settings"]], tab, setTab);
  ({ kitchen, recipes, impact, settings })[tab]();
}
function kitchen() {
  const list = active().filter((i) => filter === "all" || i.loc === filter);
  const groups = URG.map((u, n) => [u, list.filter((i) => urg(daysLeft(i)) === n)]).filter(([, l]) => l.length);
  $.innerHTML = `<header class="top"><h1>Kitchen</h1><button class="round" onclick="edit()">＋</button></header>
    <div class="seg">${[["all", "All"], ...Object.entries(LOCS).map(([k, v]) => [k, v[1] + " " + v[0]])].map(([k, l]) => `<button class="${filter === k ? "on" : ""}" onclick="filter='${k}';render()">${l}</button>`).join("")}</div>
    ${groups.length ? groups.map(([u, l]) => `<div class="sec"><span class="dot" style="background:${u[1]}"></span>${u[0]} · ${l.length}</div><div class="list">${l.map(row).join("")}</div>`).join("")
      : `<div class="empty"><div class="e">🧺</div>Nothing here yet.<br>Add food to start tracking expiry dates.<br><br><button onclick="edit()">Add food</button></div>`}
    ${list.length ? `<p class="small" style="text-align:center;margin:14px">Tap ✓ when you've used something, 🗑 if it was binned.</p>` : ""}`;
}
function row(i) {
  const d = daysLeft(i), u = URG[urg(d)];
  return `<div class="item food" onclick="edit('${i.id}')"><div class="icon" style="background:${u[1]}22">${CATS[i.cat][0]}</div>
    <div class="grow"><b>${K.esc(i.name)}${i.qty > 1 ? ` <span class="small">×${i.qty}</span>` : ""}</b><span class="small"><span style="color:${u[1]};font-weight:600">${label(d)}</span> · ${LOCS[i.loc][0]}</span></div>
    <div class="acts"><button class="gray" onclick="event.stopPropagation();mark('${i.id}','used')" aria-label="Used">✓</button><button class="gray" onclick="event.stopPropagation();mark('${i.id}','wasted')" aria-label="Binned">🗑</button></div></div>`;
}
function mark(id, st) { const i = items.find((x) => x.id === id); i.status = st; i.resolved = K.iso(K.day()); save(); render(); K.buzz(); K.toast(st === "used" ? `Nice, ${i.name} rescued 🎉` : `${i.name} binned`); }
function edit(id) {
  const ex = items.find((x) => x.id === id);
  const it = ex ? { ...ex } : { id: K.uid(), name: "", cat: "other", loc: "fridge", qty: 1, exp: K.iso(K.addDays(K.day(), 7)), added: K.iso(K.day()), price: 0, notes: "", status: "active", resolved: null };
  const opts = (o, cur, f) => Object.keys(o).map((k) => `<option value="${k}" ${k === cur ? "selected" : ""}>${f(k)}</option>`).join("");
  const html = `<div class="form"><div class="field"><label>Name</label><input id="f-name" value="${K.esc(it.name)}" placeholder="Greek yogurt"></div>
    <div class="field"><label>Category</label><select id="f-cat" onchange="autoDate()">${opts(CATS, it.cat, (k) => CATS[k][0] + " " + cap(k))}</select></div>
    <div class="field"><label>Stored in</label><select id="f-loc" onchange="autoDate()">${opts(LOCS, it.loc, (k) => LOCS[k][1] + " " + LOCS[k][0])}</select></div>
    <div class="field"><label>Expires</label><input id="f-exp" type="date" value="${it.exp}" oninput="this.dataset.touched=1"></div>
    <div class="field"><label>Quantity</label><input id="f-qty" type="number" min="1" value="${it.qty}"></div>
    <div class="field"><label>Price</label><input id="f-price" type="number" inputmode="decimal" step="0.01" value="${it.price || ""}" placeholder="0.00"></div></div>
    <p class="small" style="margin:6px 16px">Expiry is pre-filled from typical shelf life; change it to match the label.</p>
    <div class="form"><div class="field"><textarea id="f-notes" placeholder="Notes">${K.esc(it.notes)}</textarea></div></div>
    ${ex ? `<div class="grid2"><button class="gray" onclick="K.closeSheet();mark('${it.id}','used')">✓ Used</button><button class="gray" onclick="K.closeSheet();mark('${it.id}','wasted')">🗑 Binned</button></div>
      <button class="danger wide" onclick="items=items.filter(x=>x.id!=='${it.id}');save();K.closeSheet();render()">Delete</button>` : ""}`;
  K.sheet(ex ? "Edit food" : "Add food", html, { onSave: () => {
    const name = K.val("f-name").trim(); if (!name) { K.toast("Give it a name"); return false; }
    Object.assign(it, { name, cat: K.val("f-cat"), loc: K.val("f-loc"), exp: K.val("f-exp") || it.exp, qty: Math.max(1, +K.val("f-qty") || 1), price: parseFloat(K.val("f-price")) || 0, notes: K.val("f-notes") });
    if (ex) items[items.indexOf(ex)] = it; else items.push(it);
    save(); render(); K.toast("Saved");
  } });
  window.autoDate = () => { const f = document.getElementById("f-exp"); if (!ex && !f.dataset.touched) f.value = K.iso(K.addDays(K.day(), shelf(K.val("f-cat"), K.val("f-loc")))); };
  if (!ex) setTimeout(() => document.getElementById("f-name")?.focus(), 250);
}
function matches() {
  const act = active(), urgent = act.filter((i) => daysLeft(i) <= 5), pool = urgent.length ? urgent : act;
  return RECIPES.map((r, idx) => { const m = pool.filter((i) => r[3].some((kw) => i.name.toLowerCase().includes(kw) || i.cat === kw));
    return { idx, r, m, score: m.reduce((a, i) => a + 1 + 3 / (Math.max(daysLeft(i), 0) + 1), 0) }; }).filter((x) => x.m.length).sort((a, b) => b.score - a.score);
}
function recipes() {
  if (openRecipe != null) { const r = RECIPES[openRecipe];
    $.innerHTML = `<header class="top"><button class="ghost" onclick="openRecipe=null;render()">‹ Back</button></header>
      <div style="text-align:center"><div style="font-size:56px">${r[1]}</div><h1 style="margin:4px 0">${r[0]}</h1><div class="sub">⏱ ${r[2]} min</div></div>
      <div class="sec">Ingredients</div><div class="card recipe"><ul>${r[4].map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="sec">Method</div><div class="card recipe"><ol>${r[5].map((x) => `<li>${x}</li>`).join("")}</ol></div>`; return; }
  const ms = matches(), rest = RECIPES.map((r, idx) => ({ r, idx })).filter((x) => !ms.some((m) => m.idx === x.idx));
  const card = (x) => `<div class="item" onclick="openRecipe=${x.idx};render();scrollTo(0,0)"><div class="icon" style="background:var(--line)">${x.r[1]}</div><div class="grow"><b>${x.r[0]}</b><span class="small">${x.m ? "Uses " + x.m.map((i) => K.esc(i.name)).join(", ") : `${x.r[2]} min`}</span></div>›</div>`;
  $.innerHTML = `<header class="top"><h1>Use It Up</h1></header>
    ${ms.length ? `<div class="sec">Matched to what's expiring</div><div class="list">${ms.map(card).join("")}</div>` : `<div class="card sub">Add some food and recipes that use it up will appear here.</div>`}
    <div class="sec">All recipes</div><div class="list">${rest.map(card).join("")}</div>`;
}
function impact() {
  const done = items.filter((i) => i.status !== "active"), used = done.filter((i) => i.status === "used"), wasted = done.filter((i) => i.status === "wasted");
  const rate = done.length ? used.length / done.length : 0, saved = used.reduce((a, i) => a + i.price * 1, 0), lost = wasted.reduce((a, i) => a + i.price * 1, 0);
  const binned = Object.entries(wasted.reduce((m, i) => ((m[i.name] = (m[i.name] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const months = [...Array(6)].map((_, k) => { const d = K.addMonths(new Date(new Date().getFullYear(), new Date().getMonth(), 1), k - 5), key = K.iso(d).slice(0, 7);
    return [d.toLocaleDateString(undefined, { month: "short" }), done.filter((i) => (i.resolved || "").startsWith(key) && i.status === "used").length, done.filter((i) => (i.resolved || "").startsWith(key) && i.status === "wasted").length]; });
  const mx = Math.max(1, ...months.map((m) => m[1] + m[2]));
  $.innerHTML = `<header class="top"><h1>Impact</h1></header>
    <div class="grid2"><div class="card"><div class="small">Rescued</div><div class="big" style="color:var(--acc)">${Math.round(rate * 100)}%</div><div class="small">${used.length} used · ${wasted.length} binned</div></div>
      <div class="card"><div class="small">Money saved</div><div class="big">${K.money(saved)}</div><div class="small">${K.money(lost)} binned</div></div></div>
    <div class="sec">Last 6 months</div><div class="card">${months.map(([m, u, w]) => `<div class="hbar"><span style="width:34px">${m}</span><div class="t" style="display:flex"><i style="width:${(u / mx) * 100}%"></i><i style="width:${(w / mx) * 100}%;background:#ff3b30"></i></div><span class="small" style="width:44px;text-align:right">${u}/${w}</span></div>`).join("")}
      <div class="small" style="margin-top:6px"><span class="dot" style="background:var(--acc)"></span>used <span class="dot" style="background:#ff3b30;margin-left:10px"></span>binned</div></div>
    <div class="sec">Most binned</div><div class="list">${binned.length ? binned.map(([n, c]) => `<div class="item"><div class="grow">${K.esc(n)}</div><span class="sub">${c}×</span></div>`).join("") + `<div class="item small">Tip: buy smaller packs of these or freeze them on day one.</div>` : `<div class="item sub">Nothing binned yet. Nice work!</div>`}</div>`;
}
function settings() {
  const cur = K.get("currency", "USD"), days = K.get("remDays", 1);
  $.innerHTML = `<header class="top"><h1>Settings</h1></header>
    <div class="sec">Reminders</div><div class="form">
      <div class="field"><label>Remind me</label><select onchange="K.set('remDays',+this.value)">${[0, 1, 2, 3].map((d) => `<option value="${d}" ${d === days ? "selected" : ""}>${d ? d + " day" + (d > 1 ? "s" : "") + " before" : "On the day"}</option>`).join("")}</select></div>
      <div class="field"><label>Notifications</label><span style="flex:1"></span><button class="gray" onclick="K.notifyPermission().then(ok=>K.toast(ok?'Notifications on':'Not allowed in this browser'))">Enable</button></div></div>
    <p class="small" style="margin:6px 16px">Reminders show when you open FreshKeep. On iPhone, add it to your Home Screen first for notifications.</p>
    <div class="sec">General</div><div class="form"><div class="field"><label>Currency</label><select onchange="K.set('currency',this.value);render()">${["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "INR"].map((c) => `<option ${c === cur ? "selected" : ""}>${c}</option>`).join("")}</select></div></div>
    <div class="list" style="margin-top:14px"><div class="item" onclick="exportCSV()">📤<div class="grow">Export food list (CSV)</div>›</div>
      <div class="item" onclick="if(confirm('Clear your used and binned history? Items in your kitchen are kept.')){items=items.filter(i=>i.status==='active');save();K.toast('History cleared')}">🧹<div class="grow">Clear history</div></div>
      <div class="item" style="color:var(--red)" onclick="if(confirm('Delete everything on this device?')){items=[];save();render()}">🗑️<div class="grow">Delete all data</div></div></div>
    <p class="small" style="text-align:center;margin:16px">Your food list stays in this browser. Premium is unlocked on the web.<br><a href="https://github.com/mabram12/FreshKeep">Source on GitHub</a></p>`;
}
function exportCSV() { K.download("freshkeep.csv", K.csv([["Name", "Category", "Location", "Quantity", "Expires", "Price", "Status"], ...items.map((i) => [i.name, i.cat, i.loc, i.qty, i.exp, i.price, i.status])])); }
function remind() {
  const lead = K.get("remDays", 1), due = active().filter((i) => daysLeft(i) <= lead);
  if (!due.length || K.get("lastNotify", "") === K.iso(K.day())) return;
  K.set("lastNotify", K.iso(K.day()));
  K.notify("FreshKeep", due.length === 1 ? `${due[0].name}: ${label(daysLeft(due[0])).toLowerCase()}` : `${due.length} items need using soon`);
}
render(); remind();
