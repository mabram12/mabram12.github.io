"use strict";
// SplitSnap for the web. Bills are kept in this browser (localStorage). Pro features (unlimited people and splits, Venmo requests) are unlocked here.
const PCOL = ["#007aff", "#ff9500", "#34c759", "#af52de", "#ff2d55", "#00c7be", "#5856d6", "#a2845e", "#ff3b30", "#30b0c7"];
let bills = K.get("bills", null), tab = "home", openId = null, view = "edit", who = null;
const $ = document.getElementById("app");
const save = () => K.set("bills", bills);
const fmt = (c) => K.money(c / 100);
const plain = (c) => (c ? (c / 100).toFixed(2) : "");
const initials = (n) => (n.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("") || "?").toUpperCase();
function parseCents(raw) {
  let s = String(raw).trim().replace(/[^0-9.,-]/g, ""); if (!s) return null;
  const neg = s.startsWith("-"); s = s.replace(/-/g, "");
  const last = Math.max(s.lastIndexOf("."), s.lastIndexOf(","));
  if (last >= 0) { const dec = s.slice(last + 1), int = s.slice(0, last).replace(/\D/g, ""); s = dec.length <= 2 ? int + "." + dec : int + dec; }
  const v = parseFloat(s); if (isNaN(v)) return null; const c = Math.round(v * 100); return neg ? -c : c;
}
function distribute(total, raw) {
  if (!raw.length) return [];
  const cl = raw.map((w) => Math.max(0, w)), w = cl.reduce((a, b) => a + b, 0) > 0 ? cl : cl.map(() => 1), sum = w.reduce((a, b) => a + b, 0);
  const res = w.map((x) => Math.trunc((total * x) / sum)); let rem = total - res.reduce((a, b) => a + b, 0);
  const order = w.map((_, i) => i).sort((a, b) => { const ra = Math.abs((total * w[a]) % sum), rb = Math.abs((total * w[b]) % sum); return ra === rb ? a - b : rb - ra; });
  for (let i = 0; rem !== 0; i++) { const k = order[i % order.length]; if (rem > 0) { res[k]++; rem--; } else { res[k]--; rem++; } }
  return res;
}
const sub = (b) => b.items.reduce((a, i) => a + i.cents, 0);
const tipOf = (b) => (b.tipCustom ? b.tipAmt : Math.round(((b.tipPre ? sub(b) : sub(b) + b.tax) * b.tipPct) / 100));
const total = (b) => sub(b) + b.tax + tipOf(b);
function shares(b) {
  const P = b.people; if (!P.length) return [];
  const lines = P.map(() => []), it = P.map(() => 0);
  for (const item of b.items) {
    let own = item.to.map((id) => P.findIndex((p) => p.id === id)).filter((i) => i >= 0).sort((a, c) => a - c);
    if (!own.length) own = P.map((_, i) => i);
    distribute(item.cents, own.map(() => 1)).forEach((c, k) => { it[own[k]] += c; lines[own[k]].push([item.name || "Item", c, own.length]); });
  }
  const tax = distribute(b.tax, it), tip = distribute(tipOf(b), it);
  return P.map((p, i) => ({ p, lines: lines[i], items: it[i], tax: tax[i], tip: tip[i], total: it[i] + tax[i] + tip[i] }));
}
function newBill(title = "") { return { id: K.uid(), title, date: K.iso(K.day()), items: [], people: [], tax: 0, tipPct: 18, tipCustom: false, tipAmt: 0, tipPre: true, paid: [], scanned: null }; }
if (!bills) {
  const p = ["Alex", "Sam", "Jo"].map((name, i) => ({ id: K.uid(), name, c: i })), b = newBill("Sample: Taco Night");
  b.people = p; b.tax = 742;
  b.items = [["Carnitas Tacos", 1450, [0]], ["Fish Tacos", 1600, [1]], ["Veggie Burrito", 1300, [2]], ["Chips & Guac", 950, []], ["Margarita Pitcher", 3200, [0, 1]]].map(([name, cents, to]) => ({ id: K.uid(), name, cents, to: to.map((i) => p[i].id) }));
  bills = [b]; save();
}
const cur = () => bills.find((b) => b.id === openId);

function render() {
  if (openId && cur()) { document.querySelector("nav.tabs")?.remove(); document.body.style.paddingBottom = "0"; return view === "edit" ? editor() : summary(); }
  openId = null; document.body.style.paddingBottom = "";
  K.tabs([["home", "🧾", "Splits"], ["settings", "⚙️", "Settings"]], tab, (t) => { tab = t; render(); });
  tab === "home" ? home() : settings();
}
function home() {
  $.innerHTML = `<header class="top"><h1>SplitSnap</h1></header>
    <div class="grid2"><button class="wide" onclick="scan()">📷 Scan receipt</button><button class="wide gray" onclick="startBill()">✏️ Type it in</button></div>
    <button class="ghost wide" onclick="pasteReceipt()">Paste receipt text</button>
    <div class="sec">Recent splits</div>
    <div class="list">${bills.length ? bills.slice().sort((a, b) => b.date.localeCompare(a.date)).map((b) => { const paid = b.people.filter((p) => b.paid.includes(p.id)).length;
      return `<div class="item" onclick="openBill('${b.id}','${b.people.length && b.items.length ? "summary" : "edit"}')"><div class="icon" style="background:#007aff22">🧾</div><div class="grow"><b>${K.esc(b.title || "Untitled bill")}</b><span class="small">${K.fmtDate(K.parse(b.date))} · ${b.people.length} people${b.people.length ? ` · ${paid}/${b.people.length} paid` : ""}</span></div><b>${fmt(total(b))}</b></div>`; }).join("")
      : `<div class="item sub">No splits yet. Scan a receipt or type one in.</div>`}</div>`;
}
function openBill(id, v = "edit") { openId = id; view = v; who = null; render(); scrollTo(0, 0); }
function startBill(b = newBill()) { bills.push(b); save(); openBill(b.id); }
function editor() {
  const b = cur(), s = sub(b);
  const pcol = (p) => PCOL[p.c % PCOL.length];
  $.innerHTML = `<header class="top"><button class="ghost" onclick="openId=null;render()">‹ Splits</button><button class="ghost" onclick="billMenu()">•••</button></header>
    <input id="title" value="${K.esc(b.title)}" placeholder="Bill name (e.g. Friday dinner)" style="font-size:26px;font-weight:800;border:none;background:none;width:100%;padding:0 4px;color:var(--text)" oninput="cur().title=this.value;save()">
    <div class="sec">Who's splitting</div>
    <div class="people">${b.people.map((p) => `<div class="av ${who === p.id ? "on" : ""}" onclick="who=who==='${p.id}'?null:'${p.id}';render()"><i style="background:${pcol(p)}">${K.esc(initials(p.name))}</i>${K.esc(p.name)}</div>`).join("")}
      <div class="av add" onclick="addPerson()"><i>＋</i>Add</div></div>
    <p class="small" style="margin:6px 4px">${who ? `Tap the circles to mark what <b>${K.esc(b.people.find((p) => p.id === who).name)}</b> had. ` + `<a href="#" onclick="event.preventDefault();personMenu('${who}')">Rename or remove</a>` : "Tap a name, then tap the items they had. Items nobody is marked on are shared by everyone."}</p>
    <div class="sec">Items (${b.items.length})</div>
    <div style="border-radius:14px;overflow:hidden">${b.items.map((it, n) => `<div class="row" ${who ? `onclick="toggle(${n})" style="cursor:pointer"` : ""}>
        <input class="nm" value="${K.esc(it.name)}" placeholder="Item" ${who ? "readonly" : ""} oninput="cur().items[${n}].name=this.value;save()">
        <div class="owners">${b.people.map((p) => `<b class="${it.to.includes(p.id) ? "on" : ""}" style="background:${pcol(p)}" onclick="event.stopPropagation();toggle(${n},'${p.id}')">${K.esc(initials(p.name))}</b>`).join("")}</div>
        <input class="pr" inputmode="decimal" value="${plain(it.cents)}" placeholder="0.00" ${who ? "readonly" : ""} onchange="cur().items[${n}].cents=parseCents(this.value)||0;save();render()">
        <span onclick="event.stopPropagation();cur().items.splice(${n},1);save();render()" style="color:var(--sub);padding:0 2px;cursor:pointer">✕</span></div>`).join("")}
      <div class="row" onclick="addItem()" style="color:var(--acc);cursor:pointer;font-weight:600">＋ Add item</div></div>
    ${b.items.some((i) => !i.to.length) && b.people.length ? `<p class="small" style="margin:6px 4px">${b.items.filter((i) => !i.to.length).length} item(s) shared by everyone.</p>` : ""}
    <div class="sec">Tax & tip</div><div class="form">
      <div class="field"><label>Tax</label><input inputmode="decimal" value="${plain(b.tax)}" placeholder="0.00" onchange="cur().tax=parseCents(this.value)||0;save();render()"></div>
      <div class="field"><label>Tip</label><div class="chips" style="margin:0;justify-content:flex-end">${[15, 18, 20, 22].map((p) => `<span class="chip ${!b.tipCustom && b.tipPct === p ? "on" : ""}" onclick="Object.assign(cur(),{tipCustom:false,tipPct:${p}});save();render()">${p}%</span>`).join("")}<span class="chip ${b.tipCustom ? "on" : ""}" onclick="cur().tipCustom=true;save();render()">$</span></div></div>
      ${b.tipCustom ? `<div class="field"><label>Tip amount</label><input inputmode="decimal" value="${plain(b.tipAmt)}" placeholder="0.00" onchange="cur().tipAmt=parseCents(this.value)||0;save();render()"></div>`
        : `<div class="field"><label>Tip on pre-tax amount</label><span style="flex:1"></span><input type="checkbox" ${b.tipPre ? "checked" : ""} onchange="cur().tipPre=this.checked;save();render()"></div>`}</div>
    <div class="card" style="margin-top:14px"><div class="tot"><span class="sub">Items</span><span>${fmt(s)}</span></div><div class="tot"><span class="sub">Tax</span><span>${fmt(b.tax)}</span></div>
      <div class="tot"><span class="sub">Tip</span><span>${fmt(tipOf(b))}</span></div><div class="tot big"><span>Total</span><span>${fmt(total(b))}</span></div>
      ${b.scanned != null && b.scanned !== total(b) ? `<p class="small" style="color:#ff9500">Receipt total was ${fmt(b.scanned)}. Check the items, tax and tip.</p>` : ""}</div>
    <button class="wide" style="margin:16px 0 40px" onclick="${b.people.length ? "view='summary';render();scrollTo(0,0)" : "K.toast('Add at least one person first')"}">See who owes what →</button>`;
}
function toggle(n, pid = who) { if (!pid) return; const it = cur().items[n], i = it.to.indexOf(pid); i >= 0 ? it.to.splice(i, 1) : it.to.push(pid); save(); K.buzz(); render(); }
function addItem() { const b = cur(); b.items.push({ id: K.uid(), name: "", cents: 0, to: [] }); who = null; save(); render(); const r = document.querySelectorAll(".row .nm"); r[r.length - 1]?.focus(); }
function addPerson() {
  K.sheet("Add person", `<div class="form"><div class="field"><label>Name</label><input id="f-p" placeholder="Name"></div></div>`, { saveLabel: "Add", onSave: () => {
    const name = K.val("f-p").trim(); if (!name) return false; const b = cur(); const c = b.people.length ? Math.max(...b.people.map((p) => p.c)) + 1 : 0;
    const p = { id: K.uid(), name, c }; b.people.push(p); who = p.id; save(); render(); } });
  setTimeout(() => document.getElementById("f-p")?.focus(), 250);
}
function personMenu(id) {
  const b = cur(), p = b.people.find((x) => x.id === id);
  K.sheet(K.esc(p.name), `<div class="form"><div class="field"><label>Name</label><input id="f-p" value="${K.esc(p.name)}"></div></div>
    <button class="danger wide" onclick="const b=cur();b.people=b.people.filter(x=>x.id!=='${id}');b.items.forEach(i=>i.to=i.to.filter(x=>x!=='${id}'));b.paid=b.paid.filter(x=>x!=='${id}');who=null;save();K.closeSheet();render()">Remove ${K.esc(p.name)}</button>`,
    { onSave: () => { p.name = K.val("f-p").trim() || p.name; save(); render(); } });
}
function billMenu() {
  const b = cur();
  K.sheet("Bill", `<div class="form"><div class="field"><label>Date</label><input id="f-d" type="date" value="${b.date}"></div></div>
    <button class="gray wide" onclick="K.closeSheet();splitEvenly()">Split everything evenly</button>
    <button class="danger wide" onclick="if(confirm('Delete this bill?')){bills=bills.filter(x=>x.id!=='${b.id}');save();K.closeSheet();openId=null;render()}">Delete bill</button>`, { onSave: () => { b.date = K.val("f-d") || b.date; save(); render(); } });
}
function splitEvenly() { cur().items.forEach((i) => (i.to = [])); save(); render(); K.toast("Everything is shared by everyone"); }
function summary() {
  const b = cur(), sh = shares(b), paid = sh.filter((x) => b.paid.includes(x.p.id)).length;
  $.innerHTML = `<header class="top"><button class="ghost" onclick="view='edit';render()">‹ Edit</button><button class="ghost" onclick="shareText()">Share</button></header>
    <h1 style="margin:0 4px">${K.esc(b.title || "Our bill")}</h1><p class="sub" style="margin:4px">${fmt(total(b))} total · ${paid} of ${sh.length} paid</p>
    ${sh.map((x) => { const col = PCOL[x.p.c % PCOL.length], ok = b.paid.includes(x.p.id);
      return `<div class="card share" style="border-color:${col};margin:10px 0;${ok ? "opacity:.65" : ""}"><div class="head"><div class="av"><i style="background:${col}">${K.esc(initials(x.p.name))}</i></div><b style="font-size:18px">${K.esc(x.p.name)}</b><span class="amt">${fmt(x.total)}</span></div>
        <div class="lines">${x.lines.map(([n, c, k]) => `<div><span>${K.esc(n)}${k > 1 ? ` <span class="small">÷${k}</span>` : ""}</span><span>${fmt(c)}</span></div>`).join("")}
          <div><span>Tax</span><span>${fmt(x.tax)}</span></div><div><span>Tip</span><span>${fmt(x.tip)}</span></div></div>
        <div class="btns"><button class="${ok ? "" : "gray"}" onclick="markPaid('${x.p.id}')">${ok ? "✅ Paid" : "○ Mark paid"}</button>
          <button class="gray" onclick="venmo(${x.total})">Venmo</button><button class="gray" onclick="copy('${plain(x.total)}')">Copy ${fmt(x.total)}</button></div></div>`; }).join("")}
    <p class="small" style="text-align:center;margin:8px 0 40px">Tax and tip are shared in proportion to what each person had.</p>`;
}
function markPaid(id) { const b = cur(), i = b.paid.indexOf(id); i >= 0 ? b.paid.splice(i, 1) : b.paid.push(id); save(); K.buzz(); render(); }
function copy(t) { navigator.clipboard?.writeText(t).then(() => K.toast("Copied " + t), () => K.toast(t)); }
function venmo(c) {
  const b = cur(), note = encodeURIComponent(`${b.title || "Bill"} (SplitSnap)`), amt = (c / 100).toFixed(2);
  location.href = /iPhone|iPad|Android/.test(navigator.userAgent) ? `venmo://paycharge?txn=charge&amount=${amt}&note=${note}` : `https://venmo.com/?txn=charge&amount=${amt}&note=${note}`;
}
function summaryText(b) {
  return `🧾 ${b.title || "Our bill"}: ${fmt(total(b))} total\nItems ${fmt(sub(b))} · Tax ${fmt(b.tax)} · Tip ${fmt(tipOf(b))}\n\n` +
    shares(b).map((x) => `${x.p.name}: ${fmt(x.total)}${b.paid.includes(x.p.id) ? " ✅" : ""}`).join("\n") + "\n\nSplit with SplitSnap";
}
function shareText() { const t = summaryText(cur()); if (navigator.share) navigator.share({ text: t }).catch(() => {}); else copy(t); }

// ---- Receipt reading ----
const PRICE = /(-?)\s*[$€£]?\s*(\d{1,5}(?:[.,]\d{3})*[.,]\d{2})\s*[A-Za-z]{0,2}\s*$/, QTY = /^(\d{1,2})\s*[xX@]?\s+(.+)$/;
const SKIP = ["cash", "change", "visa", "mastercard", "master card", "amex", "american express", "discover", "card", "payment", "tender", "debit", "credit", "auth", "approved", "approval", "balance due",
  "you saved", "savings", "points", "rewards", "tel", "phone", "server", "table", "guest", "check #", "order #", "receipt", "thank", "suggested", "ref"];
function parseReceipt(text) {
  const r = { merchant: null, items: [], tax: null, tip: null, total: null }; let closed = false, tax = 0, sawTax = false;
  text.split(/\r?\n/).forEach((raw, idx) => {
    const line = raw.trim(); if (!line) return;
    const m = line.match(PRICE);
    if (!m) { if (!r.merchant && idx < 4 && (line.match(/\p{L}/gu) || []).length >= 3 && (line.match(/\d/g) || []).length <= 2 && line.length <= 40) r.merchant = line.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()); return; }
    let c = parseCents(m[2]); if (c == null) return; if (m[1] === "-") c = -c;
    let label = line.slice(0, m.index).replace(/^[\s.:$*-]+|[\s.:$*-]+$/g, ""); const lo = label.toLowerCase();
    if (/sub[\s-]?total/.test(lo)) closed = true;
    else if (lo.includes("tax") || /^(vat|gst|hst|pst)/.test(lo)) { tax += c; sawTax = true; closed = true; }
    else if (/tip|gratuity|service charge/.test(lo)) { if (!lo.includes("suggested") && !lo.includes("%")) r.tip = c; closed = true; }
    else if (/total|amount due/.test(lo) || lo === "due") { if (r.total == null || c > r.total) r.total = c; closed = true; }
    else if (SKIP.some((w) => lo.includes(w))) return;
    else if (!closed) {
      if ((label.match(/\p{L}/gu) || []).length < 2) return;
      const q = label.match(QTY); if (q) label = +q[1] > 1 ? `${q[2]} ×${+q[1]}` : q[2];
      label = label.split(/\s+/).join(" "); if (label === label.toUpperCase()) label = label.toLowerCase().replace(/(^|\s)\S/g, (x) => x.toUpperCase());
      r.items.push({ id: K.uid(), name: label, cents: c, to: [] });
    }
  });
  if (sawTax) r.tax = tax; return r;
}
function billFromReceipt(text) {
  const r = parseReceipt(text); if (!r.items.length) { K.toast("Couldn't find any items. Try typing them in."); return; }
  const b = newBill(r.merchant || ""); b.items = r.items; b.tax = r.tax || 0; b.scanned = r.total;
  if (r.tip) { b.tipCustom = true; b.tipAmt = r.tip; }
  K.closeSheet(); startBill(b); K.toast(`Found ${r.items.length} items`);
}
function pasteReceipt(prefill = "") {
  K.sheet("Receipt text", `<p class="small" style="margin:0 4px 8px">One line per item with its price at the end. Subtotal, tax, tip and total lines are picked up too.</p>
    <textarea id="f-r" class="receipt" placeholder="2 Fish Tacos   16.00\nChips & Guac   9.50\nSubtotal   25.50\nTax   2.29\nTotal   27.79">${K.esc(prefill)}</textarea>`,
    { saveLabel: "Read", onSave: () => { billFromReceipt(K.val("f-r")); return false; } });
}
let ocr = null;
function loadOCR() { return ocr || (ocr = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js"; s.onload = () => ok(window.Tesseract); s.onerror = () => { ocr = null; no(); }; document.head.appendChild(s); })); }
function scan() { loadOCR().catch(() => {}); const f = document.getElementById("cam"); f.value = ""; f.click(); }
document.getElementById("cam").addEventListener("change", async (e) => {
  const file = e.target.files[0]; if (!file) return;
  K.sheet("Reading receipt…", `<div class="empty"><div class="e">🔎</div><span id="ocr-p">Loading the text reader…</span></div>`);
  try {
    const T = await loadOCR();
    const res = await T.recognize(file, "eng", { logger: (m) => { const el = document.getElementById("ocr-p"); if (el && m.status === "recognizing text") el.textContent = `Reading… ${Math.round(m.progress * 100)}%`; } });
    K.closeSheet(); pasteReceipt(res.data.text.trim());
    K.toast("Check the text, then tap Read");
  } catch { K.closeSheet(); K.toast("Couldn't read that photo. Try pasting or typing instead."); }
});
function settings() {
  const cur = K.get("currency", "USD");
  $.innerHTML = `<header class="top"><h1>Settings</h1></header>
    <div class="form"><div class="field"><label>Currency</label><select onchange="K.set('currency',this.value);render()">${["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "INR", "MXN"].map((c) => `<option ${c === cur ? "selected" : ""}>${c}</option>`).join("")}</select></div></div>
    <div class="list" style="margin-top:14px"><div class="item" onclick="K.download('splitsnap.csv',K.csv([['Bill','Date','Person','Amount','Paid'],...bills.flatMap(b=>shares(b).map(x=>[b.title,b.date,x.p.name,(x.total/100).toFixed(2),b.paid.includes(x.p.id)?'yes':'no']))]))">📤<div class="grow">Export splits (CSV)</div>›</div>
      <div class="item" style="color:var(--red)" onclick="if(confirm('Delete all bills on this device?')){bills=[];save();render()}">🗑️<div class="grow">Delete all bills</div></div></div>
    <p class="small" style="text-align:center;margin:16px">Bills stay in this browser. Pro is unlocked on the web: unlimited people, unlimited splits and Venmo requests.<br>Receipt scanning reads the photo on your device with Tesseract.js.<br><a href="https://github.com/mabram12/splitsnap">Source on GitHub</a></p>`;
}
render();
