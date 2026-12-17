"use strict";
// Tripkit: packing lists generated from trip length, weather and plans. Data lives in this browser.
const CATS = ["Clothes", "Toiletries", "Health", "Tech", "Documents", "Activities", "Kids", "Other"];
const CAT_EM = { Clothes: "👕", Toiletries: "🧴", Health: "💊", Tech: "🔌", Documents: "🛂", Activities: "🎒", Kids: "🧸", Other: "📦" };
const ACTS = [["beach", "🏖️", "Beach"], ["hiking", "🥾", "Hiking"], ["city", "🏙️", "City"], ["business", "💼", "Work"], ["formal", "👔", "Formal"], ["camping", "⛺", "Camping"],
  ["ski", "🎿", "Snow"], ["gym", "🏋️", "Workout"], ["kids", "🧸", "Kids"], ["flight", "✈️", "Flying"], ["abroad", "🌍", "Abroad"], ["car", "🚗", "Road trip"]];
const CLIMATES = [["hot", "☀️ Hot"], ["mild", "🌤️ Mild"], ["cold", "❄️ Cold"]];
const TRIP_EM = ["🧳", "🏖️", "🏔️", "🏙️", "✈️", "🚗", "⛺", "🎿", "🌴", "🗼", "🎡", "💼"];
// [name, category, quantity(o) or fixed number, include(o)]; o = { days, nights, climate, acts:Set, laundry }
const cap = (o, n) => Math.min(n, o.laundry ? 4 : 8);
const has = (o, a) => o.acts.has(a);
const LIB = [
  ["Underwear", "Clothes", (o) => cap(o, o.days + 1)], ["Socks (pairs)", "Clothes", (o) => cap(o, o.days + 1)],
  ["T-shirts / tops", "Clothes", (o) => cap(o, o.days)], ["Trousers / jeans", "Clothes", (o) => Math.max(1, Math.ceil(o.days / 3)), (o) => o.climate !== "hot"],
  ["Shorts", "Clothes", (o) => Math.max(1, Math.ceil(o.days / 3)), (o) => o.climate !== "cold"], ["Pyjamas", "Clothes", (o) => (o.nights > 4 ? 2 : 1), (o) => o.nights > 0],
  ["Jumper / hoodie", "Clothes", (o) => (o.climate === "cold" ? 2 : 1), (o) => o.climate !== "hot"], ["Warm coat", "Clothes", 1, (o) => o.climate === "cold"],
  ["Light jacket", "Clothes", 1, (o) => o.climate === "mild"], ["Hat, scarf & gloves", "Clothes", 1, (o) => o.climate === "cold"],
  ["Comfortable shoes", "Clothes", 1], ["Sandals / flip-flops", "Clothes", 1, (o) => o.climate === "hot" || has(o, "beach")],
  ["Sunglasses", "Clothes", 1, (o) => o.climate !== "cold" || has(o, "ski")], ["Umbrella", "Other", 1, (o) => o.climate === "mild" || has(o, "city")],
  ["Toothbrush & toothpaste", "Toiletries", 1], ["Deodorant", "Toiletries", 1], ["Shampoo & shower gel", "Toiletries", 1, (o) => o.nights > 0],
  ["Razor", "Toiletries", 1, (o) => o.nights > 1], ["Hairbrush / comb", "Toiletries", 1], ["Sunscreen", "Toiletries", 1, (o) => o.climate === "hot" || has(o, "beach") || has(o, "ski") || has(o, "hiking")],
  ["Lip balm", "Toiletries", 1, (o) => o.climate === "cold" || has(o, "ski")], ["Moisturiser", "Toiletries", 1, (o) => o.nights > 2],
  ["Medication", "Health", 1], ["Painkillers", "Health", 1], ["Plasters", "Health", 1, (o) => has(o, "hiking") || has(o, "camping") || has(o, "kids")],
  ["Insect repellent", "Health", 1, (o) => o.climate === "hot" || has(o, "camping") || has(o, "hiking")], ["Hand sanitiser", "Health", 1, (o) => has(o, "flight") || has(o, "camping") || has(o, "kids")],
  ["Phone charger", "Tech", 1], ["Power bank", "Tech", 1, (o) => o.days > 1 || has(o, "hiking") || has(o, "flight")], ["Headphones", "Tech", 1, (o) => has(o, "flight") || has(o, "car") || o.days > 2],
  ["Travel adapter", "Tech", 1, (o) => has(o, "abroad")], ["Laptop & charger", "Tech", 1, (o) => has(o, "business")], ["Car phone mount & cable", "Tech", 1, (o) => has(o, "car")],
  ["Passport", "Documents", 1, (o) => has(o, "abroad")], ["ID / driving licence", "Documents", 1], ["Bank card & some cash", "Documents", 1], ["Tickets & bookings", "Documents", 1, (o) => has(o, "flight") || o.nights > 0],
  ["Travel insurance details", "Documents", 1, (o) => has(o, "abroad")], ["Keys", "Documents", 1],
  ["Swimwear", "Activities", (o) => (o.days > 4 ? 2 : 1), (o) => has(o, "beach")], ["Beach towel", "Activities", 1, (o) => has(o, "beach")], ["Sun hat", "Activities", 1, (o) => has(o, "beach") || o.climate === "hot"],
  ["Hiking boots", "Activities", 1, (o) => has(o, "hiking")], ["Day backpack", "Activities", 1, (o) => has(o, "hiking") || has(o, "city")], ["Water bottle", "Activities", 1, (o) => has(o, "hiking") || has(o, "gym") || has(o, "flight")],
  ["Rain jacket", "Activities", 1, (o) => has(o, "hiking") || has(o, "camping")], ["Work outfits", "Activities", (o) => Math.min(5, o.days), (o) => has(o, "business")],
  ["Smart outfit", "Activities", 1, (o) => has(o, "formal")], ["Smart shoes", "Activities", 1, (o) => has(o, "formal") || has(o, "business")],
  ["Tent", "Activities", 1, (o) => has(o, "camping")], ["Sleeping bag & mat", "Activities", 1, (o) => has(o, "camping")], ["Head torch", "Activities", 1, (o) => has(o, "camping") || has(o, "hiking")],
  ["Camping stove & gas", "Activities", 1, (o) => has(o, "camping")], ["Ski jacket & trousers", "Activities", 1, (o) => has(o, "ski")], ["Thermal base layers", "Activities", (o) => Math.min(3, Math.ceil(o.days / 2)), (o) => has(o, "ski") || o.climate === "cold"],
  ["Goggles", "Activities", 1, (o) => has(o, "ski")], ["Gym kit", "Activities", (o) => Math.max(1, Math.ceil(o.days / 3)), (o) => has(o, "gym")], ["Trainers", "Activities", 1, (o) => has(o, "gym")],
  ["Nappies / wipes", "Kids", 1, (o) => has(o, "kids")], ["Snacks for the journey", "Kids", 1, (o) => has(o, "kids") || has(o, "car")], ["Toys & books", "Kids", 1, (o) => has(o, "kids")], ["Spare kids' clothes", "Kids", 1, (o) => has(o, "kids")],
  ["Neck pillow", "Other", 1, (o) => has(o, "flight") && o.days > 1], ["Reusable bags", "Other", 1], ["Laundry bag", "Other", 1, (o) => o.nights > 2], ["Book / e-reader", "Other", 1, (o) => o.nights > 1],
];

let trips = K.get("trips", []), always = K.get("always", []), tab = "trips", cur = null;
const save = () => { K.set("trips", trips); K.set("always", always); };
const $ = document.getElementById("app");

function generate(o) {
  const items = [];
  for (const [name, cat, q, when] of LIB) {
    if (when && !when(o)) continue;
    items.push({ id: K.uid(), name, cat, qty: typeof q === "function" ? q(o) : q, packed: false });
  }
  for (const a of always) if (!items.some((i) => i.name.toLowerCase() === a.name.toLowerCase())) items.push({ id: K.uid(), name: a.name, cat: a.cat, qty: 1, packed: false });
  return items;
}
const daysUntil = (t) => K.diffDays(new Date(), K.parse(t.start));
const pct = (t) => (t.items.length ? t.items.filter((i) => i.packed).length / t.items.length : 0);
function when(t) {
  const d = daysUntil(t), end = d + t.nights;
  if (d > 1) return `In ${d} days`; if (d === 1) return "Tomorrow"; if (d === 0) return "Today!"; if (end >= 0) return "On the trip"; return "Past trip";
}

function setTab(t) { tab = t; cur = null; render(); scrollTo(0, 0); }
function render() {
  K.tabs([["trips", "🧳", "Trips"], ["always", "⭐", "Always bring"], ["settings", "⚙️", "Settings"]], tab, setTab);
  if (cur) return tripView();
  ({ trips: tripsView, always: alwaysView, settings: settingsView })[tab]();
}
function tripsView() {
  const up = trips.filter((t) => daysUntil(t) + t.nights >= 0).sort((a, b) => a.start.localeCompare(b.start)), past = trips.filter((t) => daysUntil(t) + t.nights < 0).sort((a, b) => b.start.localeCompare(a.start));
  const card = (t) => `<div class="trip" onclick="cur='${t.id}';render();scrollTo(0,0)"><div class="em">${t.emoji}</div><div class="grow"><b>${K.esc(t.name)}</b>
    <span class="small">${K.fmtDate(K.parse(t.start), { weekday: "short", month: "short", day: "numeric" })} · ${t.nights ? t.nights + " night" + (t.nights > 1 ? "s" : "") : "Day trip"} · ${when(t)}</span>
    <div class="progress" style="margin-top:8px"><div style="width:${pct(t) * 100}%;${pct(t) >= 1 ? "background:var(--green)" : ""}"></div></div></div>
    <div class="right"><b>${Math.round(pct(t) * 100)}%</b><span class="small">${t.items.filter((i) => i.packed).length}/${t.items.length}</span></div></div>`;
  $.innerHTML = `<header class="top"><h1>Trips</h1><button class="round" onclick="newTrip()">＋</button></header>
    ${up.length ? up.map(card).join("") : `<div class="empty"><div class="e">🧳</div>Going somewhere? Tell Tripkit about the trip and it writes your packing list.<br><br><button onclick="newTrip()">Plan a trip</button></div>`}
    ${past.length ? `<div class="sec">Past trips</div>${past.map(card).join("")}` : ""}`;
}
function tripView() {
  const t = trips.find((x) => x.id === cur); if (!t) { cur = null; return render(); }
  const p = pct(t), left = t.items.filter((i) => !i.packed).length;
  const groups = CATS.map((c) => [c, t.items.filter((i) => i.cat === c)]).filter(([, l]) => l.length);
  $.innerHTML = `<header class="top"><button class="ghost" onclick="cur=null;render()">‹ Trips</button><button class="ghost" onclick="tripMenu('${t.id}')">•••</button></header>
    <div class="hero"><div class="em">${t.emoji}</div><h1>${K.esc(t.name)}</h1><div class="sub">${when(t)} · ${t.nights ? t.nights + " nights" : "Day trip"} · ${CLIMATES.find((c) => c[0] === t.climate)[1]}</div></div>
    <div class="card"><div class="catbar"><b>${p >= 1 ? "All packed! 🎉" : `${left} thing${left === 1 ? "" : "s"} left to pack`}</b><span class="small">${Math.round(p * 100)}%</span></div>
      <div class="progress" style="margin-top:8px"><div style="width:${p * 100}%;${p >= 1 ? "background:var(--green)" : ""}"></div></div></div>
    <div class="seg"><button class="${!t.hide ? "on" : ""}" onclick="setHide('${t.id}',false)">Everything</button><button class="${t.hide ? "on" : ""}" onclick="setHide('${t.id}',true)">Still to pack</button></div>
    ${groups.map(([c, l]) => { const vis = t.hide ? l.filter((i) => !i.packed) : l; if (!vis.length) return "";
      return `<div class="sec catbar"><span>${CAT_EM[c]} ${c}</span><span>${l.filter((i) => i.packed).length}/${l.length}</span></div><div class="list">${vis.map((i) =>
        `<div class="pk ${i.packed ? "on" : ""}" onclick="toggle('${t.id}','${i.id}')"><div class="box">${i.packed ? "✓" : ""}</div><div class="nm">${K.esc(i.name)}</div>${i.qty > 1 ? `<span class="q">×${i.qty}</span>` : ""}
        <span class="x" onclick="event.stopPropagation();qty('${t.id}','${i.id}')">±</span><span class="x" onclick="event.stopPropagation();removeItem('${t.id}','${i.id}')">✕</span></div>`).join("")}</div>`; }).join("")}
    <div class="sec">Add something</div>
    <div class="addrow"><input id="newItem" placeholder="e.g. Camera" onkeydown="if(event.key==='Enter')addItem('${t.id}')"><select id="newCat" style="border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text);padding:0 8px">${CATS.map((c) => `<option ${c === "Other" ? "selected" : ""}>${c}</option>`).join("")}</select><button onclick="addItem('${t.id}')">Add</button></div>`;
}
const find = (tid) => trips.find((x) => x.id === tid);
function toggle(tid, iid) {
  const t = find(tid), i = t.items.find((x) => x.id === iid); i.packed = !i.packed; save(); K.buzz(8);
  if (pct(t) >= 1 && i.packed) { K.toast("Everything's packed. Have a great trip! 🎉"); K.buzz([20, 40, 20]); }
  render();
}
function setHide(tid, v) { find(tid).hide = v; save(); render(); }
function qty(tid, iid) { const i = find(tid).items.find((x) => x.id === iid), v = prompt(`How many ${i.name}?`, i.qty); if (v == null) return; const n = Math.max(1, Math.min(99, parseInt(v) || 1)); i.qty = n; save(); render(); }
function removeItem(tid, iid) { const t = find(tid); t.items = t.items.filter((x) => x.id !== iid); save(); render(); }
function addItem(tid) {
  const name = document.getElementById("newItem").value.trim(); if (!name) return;
  find(tid).items.push({ id: K.uid(), name, cat: document.getElementById("newCat").value, qty: 1, packed: false }); save(); render();
  setTimeout(() => document.getElementById("newItem")?.focus(), 0);
}
function tripMenu(tid) {
  const t = find(tid);
  K.sheet(t.name, `<div class="list">
    <div class="item" onclick="K.closeSheet();editTrip('${tid}')">✏️<div class="grow">Edit trip details</div></div>
    <div class="item" onclick="K.closeSheet();unpackAll('${tid}')">↩️<div class="grow">Untick everything (packing to come home)</div></div>
    <div class="item" onclick="K.closeSheet();duplicate('${tid}')">📄<div class="grow">Copy as a new trip</div></div>
    <div class="item" onclick="K.closeSheet();shareList('${tid}')">📤<div class="grow">Share list as text</div></div>
    <div class="item" style="color:var(--red)" onclick="if(confirm('Delete this trip?')){trips=trips.filter(x=>x.id!=='${tid}');save();cur=null;K.closeSheet();render()}">🗑️<div class="grow">Delete trip</div></div></div>`);
}
function unpackAll(tid) { find(tid).items.forEach((i) => (i.packed = false)); save(); render(); K.toast("All unticked"); }
function duplicate(tid) { const t = JSON.parse(JSON.stringify(find(tid))); t.id = K.uid(); t.name += " (copy)"; t.start = K.iso(K.addDays(new Date(), 7)); t.items.forEach((i) => { i.packed = false; i.id = K.uid(); }); trips.push(t); save(); cur = t.id; render(); }
async function shareList(tid) {
  const t = find(tid), text = `${t.emoji} ${t.name}\n` + CATS.map((c) => { const l = t.items.filter((i) => i.cat === c); return l.length ? `\n${c}\n` + l.map((i) => `${i.packed ? "☑" : "☐"} ${i.name}${i.qty > 1 ? " ×" + i.qty : ""}`).join("\n") : ""; }).join("\n");
  try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); K.toast("List copied"); } } catch {}
}
function newTrip() { editTrip(null); }
function editTrip(tid) {
  const ex = tid && find(tid);
  const d = window._d = ex ? { name: ex.name, emoji: ex.emoji, start: ex.start, nights: ex.nights, climate: ex.climate, acts: new Set(ex.acts), laundry: ex.laundry }
    : { name: "", emoji: "🧳", start: K.iso(K.addDays(new Date(), 7)), nights: 3, climate: "mild", acts: new Set(), laundry: false };
  const draw = window._dr = () => {
    const b = document.querySelector("#sheet .body"); if (!b) return;
    b.innerHTML = `<div class="form"><div class="field"><label>Trip name</label><input value="${K.esc(d.name)}" placeholder="Lisbon weekend" oninput="_d.name=this.value"></div>
      <div class="field"><label>Leaving</label><input type="date" value="${d.start}" onchange="_d.start=this.value||_d.start"></div>
      <div class="field"><label>Nights</label><input type="number" min="0" max="60" value="${d.nights}" onchange="_d.nights=Math.max(0,Math.min(60,parseInt(this.value)||0))"></div>
      <div class="field"><label>Laundry there</label><input type="checkbox" ${d.laundry ? "checked" : ""} onchange="_d.laundry=this.checked"></div></div>
      <div class="sec">Weather</div><div class="seg">${CLIMATES.map(([k, l]) => `<button class="${d.climate === k ? "on" : ""}" onclick="_d.climate='${k}';_dr()">${l}</button>`).join("")}</div>
      <div class="sec">Plans</div><div class="form"><div class="acts">${ACTS.map(([k, e, l]) => `<span class="${d.acts.has(k) ? "on" : ""}" onclick="_d.acts.has('${k}')?_d.acts.delete('${k}'):_d.acts.add('${k}');_dr()"><i>${e}</i>${l}</span>`).join("")}</div></div>
      <div class="sec">Icon</div><div class="chips">${TRIP_EM.map((e) => `<span class="chip ${d.emoji === e ? "on" : ""}" onclick="_d.emoji='${e}';_dr()">${e}</span>`).join("")}</div>
      ${ex ? `<p class="small">Saving rebuilds the suggestions for the new details. Things you added yourself and what you've already packed are kept.</p>` : ""}`;
  };
  K.sheet(ex ? "Edit trip" : "New trip", `<div class="body"></div>`, { saveLabel: ex ? "Save" : "Create", onSave: () => {
    const name = d.name.trim() || "My trip", o = { days: d.nights + 1, nights: d.nights, climate: d.climate, acts: d.acts, laundry: d.laundry };
    const fresh = generate(o);
    if (ex) {
      const libNames = new Set(LIB.map((l) => l[0]));
      const custom = ex.items.filter((i) => !libNames.has(i.name)), packed = new Set(ex.items.filter((i) => i.packed).map((i) => i.name));
      fresh.forEach((i) => (i.packed = packed.has(i.name)));
      Object.assign(ex, { name, emoji: d.emoji, start: d.start, nights: d.nights, climate: d.climate, acts: [...d.acts], laundry: d.laundry, items: [...fresh, ...custom.filter((c) => !fresh.some((f) => f.name === c.name))] });
    } else {
      const t = { id: K.uid(), name, emoji: d.emoji, start: d.start, nights: d.nights, climate: d.climate, acts: [...d.acts], laundry: d.laundry, items: fresh, created: K.iso(new Date()) };
      trips.push(t); cur = t.id;
    }
    save(); render(); scrollTo(0, 0);
  } });
  draw();
}
function alwaysView() {
  $.innerHTML = `<header class="top"><h1>Always bring</h1></header>
    <p class="sub">Things you take on every trip that Tripkit wouldn't guess, like your glasses or a favourite pillow. They're added to each new trip.</p>
    <div class="list">${always.map((a, k) => `<div class="item"><div class="grow"><b>${K.esc(a.name)}</b><span class="small">${CAT_EM[a.cat]} ${a.cat}</span></div><span onclick="always.splice(${k},1);save();render()" style="color:var(--red)">Remove</span></div>`).join("") || `<div class="item"><span class="sub">Nothing yet.</span></div>`}</div>
    <div class="addrow"><input id="newAlways" placeholder="e.g. Glasses" onkeydown="if(event.key==='Enter')addAlways()"><select id="alwaysCat" style="border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text);padding:0 8px">${CATS.map((c) => `<option ${c === "Other" ? "selected" : ""}>${c}</option>`).join("")}</select><button onclick="addAlways()">Add</button></div>`;
}
function addAlways() { const n = document.getElementById("newAlways").value.trim(); if (!n) return; always.push({ name: n, cat: document.getElementById("alwaysCat").value }); save(); render(); setTimeout(() => document.getElementById("newAlways")?.focus(), 0); }
function settingsView() {
  $.innerHTML = `<header class="top"><h1>Settings</h1></header>
    <div class="list"><div class="item" onclick="location.href='/backup/'">💾<div class="grow">Back up or restore (all apps)</div>›</div>
    <div class="item" style="color:var(--red)" onclick="if(confirm('Delete all trips and settings on this device?')){trips=[];always=[];save();render()}">🗑️<div class="grow">Delete everything</div></div></div>
    <p class="small">Tripkit suggests ${LIB.length}+ items based on how long you're away, the weather, and what you're doing. Your trips are stored in this browser on this device.</p>`;
}
render();
