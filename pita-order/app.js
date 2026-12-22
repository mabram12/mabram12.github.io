"use strict";
// Orders are encrypted in the browser with a key made from the code after # in the link,
// then stored on public Nostr relays. The code itself is never sent to a server.
const RELAYS = window.PITA_RELAYS || ["wss://relay.damus.io", "wss://nos.lol", "wss://relay.primal.net", "wss://nostr.mom", "wss://offchain.pub"];
const KIND = 30078, DAY = 86400, APP = "pita-order";
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const money = (p) => "£" + (p / 100).toFixed(2);
const rid = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
const store = { get(k) { try { return JSON.parse(localStorage.getItem("pita." + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem("pita." + k, JSON.stringify(v)); } catch {} } };

const ITEMS = {}, ORDER = [];
for (const [, list] of MENU) for (const it of list) if (Array.isArray(it)) { ITEMS[it[0]] = { id: it[0], name: it[1], price: it[2], desc: it[3] || "", flags: it[4] || "" }; ORDER.push(it[0]); }

let code = location.hash.slice(1), sk, pk, ck, orders = new Map(), stamps = new Map(), loaded = false, reached = 0;
let me = { id: rid(10), name: "", items: [], sent: "" };
let sending = false, note = null, ticks = {}, armed = "";
const snap = () => JSON.stringify([me.name.trim(), me.items]);
const count = () => me.items.reduce((a, i) => a + i[1], 0);
const sum = (items) => items.reduce((a, i) => a + ITEMS[i[0]].price * i[1], 0);
const hasOpts = (id) => /^[pwm]-/.test(id), needs = (id) => /^[pw]-/.test(id);
const opts = (i) => i[3] || [];
const picked = (i) => opts(i).some((o) => o !== CHIPS);
const detail = (i) => [...opts(i).map((o) => (o === CHIPS ? "+ chips" : SALADS[o])), i[2]].filter(Boolean).join(", ");
const missing = (i) => (needs(i[0]) && !picked(i) ? `<small class="warn">Salads not chosen yet</small>` : "");
const cleanOpts = (id, a) => (hasOpts(id) && Array.isArray(a) ? [...new Set(a)].filter((o) => Number.isInteger(o) && o >= 0 && o < SALADS.length).sort((x, y) => x - y) : []);
const save = () => store.set("me." + code, me);

// ---------- relays: a fresh socket per request, so a phone waking from sleep always works
function talk(url, out, onMsg, ms = 8000) {
  return new Promise((res) => {
    let ws, over = false;
    const end = (v) => { if (over) return; over = true; clearTimeout(t); try { ws.close(); } catch {} res(v); };
    const t = setTimeout(() => end(null), ms);
    try { ws = new WebSocket(url); } catch { return end(null); }
    ws.onopen = () => ws.send(JSON.stringify(out));
    ws.onerror = ws.onclose = () => end(null);
    ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } const v = onMsg(m); if (v !== undefined) end(v); };
  });
}
function take(ev) {
  try {
    if (ev.pubkey !== pk || ev.kind !== KIND || !NT.verifyEvent(ev)) return;
    const id = ev.tags.find((t) => t[0] === "d")[1], old = stamps.get(id);
    if (old && (old.at > ev.created_at || (old.at === ev.created_at && old.ev <= ev.id))) return;
    const o = JSON.parse(NT.nip44.decrypt(ev.content, ck));
    stamps.set(id, { at: ev.created_at, ev: ev.id });
    const items = (Array.isArray(o.items) ? o.items : []).filter((i) => ITEMS[i[0]] && Number.isInteger(i[1]) && i[1] > 0 && i[1] < 100).map((i) => [i[0], i[1], String(i[2] || "").slice(0, 150), cleanOpts(i[0], i[3])]);
    if (o.gone || !items.length) orders.delete(id); else orders.set(id, { id, name: String(o.name || "No name").slice(0, 40), items, at: ev.created_at });
  } catch {}
}
let loading = null;
function load() {
  return loading || (loading = (async () => {
    let ok = 0;
    await Promise.all(RELAYS.map(async (u) => {
      const r = await talk(u, ["REQ", "q", { kinds: [KIND], authors: [pk], limit: 200 }], (m) => {
        if (m[0] === "EVENT") take(m[2]); else if (m[0] === "EOSE") return true; else if (m[0] === "CLOSED") return null;
      });
      if (r) { ok++; loaded = true; reached = ok; drawAll(); }
    }));
    reached = ok; loading = null; drawAll();
  })());
}
async function publish(id, body) {
  const now = Math.floor(Date.now() / 1000), at = Math.max(now, ((stamps.get(id) || {}).at || 0) + 1);
  const ev = NT.finalizeEvent({ kind: KIND, created_at: at, tags: [["d", id], ["expiration", String(now + 7 * DAY)]], content: NT.nip44.encrypt(JSON.stringify(body), ck) }, sk);
  const tries = RELAYS.map((u) => talk(u, ["EVENT", ev], (m) => (m[0] === "OK" && m[1] === ev.id ? !!m[2] : undefined)).then((v) => { if (!v) throw 0; }));
  try { await Promise.any(tries); } catch { return false; }
  take(ev); return true;
}

// ---------- menu and basket
function drawMenu() {
  const secs = [["Popular", POPULAR], ...MENU];
  $("cats").innerHTML = secs.map(([n], i) => `<button data-s="${i}">${n}</button>`).join("");
  $("list").innerHTML = secs.map(([n, l], i) => `<section><h2 id="s${i}">${n}</h2><div class="items">${l.map((x) => {
    const it = ITEMS[Array.isArray(x) ? x[0] : x], out = it.flags.includes("x");
    const tag = it.flags.includes("g") ? " · Vegan" : it.flags.includes("v") ? " · Vegetarian" : "";
    return `<button class="item" data-i="${it.id}" ${out ? "disabled" : ""}><span><b>${it.name}</b>${it.desc ? `<small>${it.desc}</small>` : ""}<small class="pr">${money(it.price)}${tag}${out ? " · Sold out" : ""}</small></span><span class="plus" aria-hidden="true">+</span></button>`;
  }).join("")}</div></section>`).join("");
  $("cats").onclick = (e) => { const b = e.target.closest("button"); if (b) $("s" + b.dataset.s).scrollIntoView({ behavior: "smooth" }); };
  $("list").onclick = (e) => { const b = e.target.closest(".item"); if (b) openItem(b.dataset.i); };
  let cur = -1;
  const spy = () => { if ($("menu").hidden) return; let k = 0; secs.forEach((_, i) => { if ($("s" + i).getBoundingClientRect().top < 110) k = i; });
    if (k === cur) return; cur = k; [...$("cats").children].forEach((b, i) => b.classList.toggle("on", i === k)); const b = $("cats").children[k]; $("cats").scrollTo({ left: b.offsetLeft - $("cats").clientWidth / 2 + b.offsetWidth / 2 }); };
  addEventListener("scroll", spy, { passive: true }); spy();
}
let ed = null;
function openItem(id, idx = -1) {
  const cur = idx >= 0 ? me.items[idx] : null; ed = { id, idx, q: cur ? cur[1] : 1, o: new Set(cur ? opts(cur) : []) };
  $("dOpts").hidden = !hasOpts(id); $("dErr").hidden = true;
  const box = (o) => `<label class="opt"><span>${SALADS[o]}</span><input type="checkbox" class="tick" data-o="${o}"></label>`;
  $("dSal").innerHTML = SALADS.map((_, o) => (o === CHIPS ? "" : box(o))).join(""); $("dChip").innerHTML = box(CHIPS); drawOpts();
  $("dName").textContent = ITEMS[id].name; $("dDesc").textContent = ITEMS[id].desc; $("dNote").value = cur ? cur[2] : ""; drawQ(); $("dlg").showModal(); $("dlg").scrollTop = 0;
}
const nSal = () => [...ed.o].filter((o) => o < NO_SALAD).length;
function drawOpts() {
  const n = nSal();
  $("dCount").textContent = `${needs(ed.id) ? "Required" : "Optional"} · ${n}/${MAX_SALADS} selected`;
  $("dlg").querySelectorAll("[data-o]").forEach((c) => { const o = +c.dataset.o; c.checked = ed.o.has(o); c.disabled = o < NO_SALAD && !c.checked && n >= MAX_SALADS; });
}
$("dOpts").onchange = (e) => {
  const o = +e.target.dataset.o;
  if (e.target.checked) { if (o === NO_SALAD) for (const x of [...ed.o]) { if (x < NO_SALAD) ed.o.delete(x); } else if (o < NO_SALAD) ed.o.delete(NO_SALAD); ed.o.add(o); } else ed.o.delete(o);
  $("dErr").hidden = true; drawOpts();
};
function drawQ() { $("dQty").textContent = ed.q; $("dMinus").disabled = ed.q <= (ed.idx >= 0 ? 0 : 1); $("dAdd").textContent = ed.q ? `${ed.idx >= 0 ? "Save" : "Add"} · ${money(ITEMS[ed.id].price * ed.q)}` : "Remove from order"; }
$("dMinus").onclick = () => { ed.q--; drawQ(); }; $("dPlus").onclick = () => { if (ed.q < 20) ed.q++; drawQ(); }; $("dCancel").onclick = () => $("dlg").close();
$("dAdd").onclick = () => {
  const n = $("dNote").value.trim(), o = cleanOpts(ed.id, [...ed.o]);
  if (ed.q && needs(ed.id) && !picked([0, 0, 0, o])) { $("dErr").textContent = "Pick your salads, or tick No Salads."; $("dErr").hidden = false; return; }
  if (ed.idx >= 0) me.items.splice(ed.idx, 1, ...(ed.q ? [[ed.id, ed.q, n, o]] : []));
  else { const same = me.items.find((i) => i[0] === ed.id && i[2] === n && String(opts(i)) === String(o)); if (same) same[1] = Math.min(99, same[1] + ed.q); else me.items.push([ed.id, ed.q, n, o]); }
  $("dlg").close(); note = null; save(); drawBasket();
};
const asText = (o) => `${o.name}\n` + o.items.map((i) => `${i[1]} x ${ITEMS[i[0]].name}${detail(i) ? ` (${detail(i)})` : ""}`).join("\n");
function status() {
  const has = me.items.length, isSent = me.sent && me.sent === snap();
  $("send").disabled = sending || !has || isSent;
  $("send").textContent = sending ? "Sending…" : isSent ? "Order sent ✓" : me.sent ? "Send changes" : "Send my order";
  $("bar").hidden = $("menu").hidden || !has;
  $("barBtn").innerHTML = `<span>${isSent ? "Sent ✓ View my order" : me.sent ? "Changes not sent yet" : "View and send my order"}</span><span>${money(sum(me.items))}</span>`;
}
function drawBasket() {
  const has = me.items.length;
  $("basket").innerHTML = `<h2>Your order</h2>` + (has ? me.items.map((i, k) => `<div class="line"><b>${i[1]}×</b><div class="g">${ITEMS[i[0]].name}<small>${money(ITEMS[i[0]].price * i[1])}${detail(i) ? " · " + esc(detail(i)) : ""}</small>${missing(i)}</div><button class="link" data-e="${k}" aria-label="Change ${ITEMS[i[0]].name}">Change</button></div>`).join("") + `<div class="tot"><span>Your total</span><span>${money(sum(me.items))}</span></div>` : `<p class="sub">Tap a dish to add it.</p>`)
    + `<label for="nm">Your name</label><input type="text" id="nm" maxlength="40" autocomplete="given-name" value="${esc(me.name)}"><button class="btn" id="send"></button>`
    + (note ? `<p class="msg ${note.bad ? "bad" : ""}" role="status">${esc(note.t)}</p>` : "")
    + (note && note.bad && note.wa ? `<a class="btn sec" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("Pita order for " + asText(me))}">Send it by WhatsApp instead</a>` : "")
    + (me.sent ? `<button class="btn sec" id="another">Add someone else's order</button>` : "");
  $("nm").oninput = (e) => { me.name = e.target.value; save(); status(); };
  $("send").onclick = send;
  $("basket").querySelectorAll("[data-e]").forEach((b) => (b.onclick = () => openItem(me.items[b.dataset.e][0], +b.dataset.e)));
  if ($("another")) $("another").onclick = () => { me = { id: rid(10), name: "", items: [], sent: "" }; note = null; save(); drawBasket(); scrollTo(0, 0); };
  const n = {}; me.items.forEach((i) => (n[i[0]] = (n[i[0]] || 0) + i[1]));
  document.querySelectorAll(".item").forEach((b) => { const p = b.querySelector(".plus"), q = n[b.dataset.i]; p.textContent = q || "+"; p.classList.toggle("n", !!q); });
  status();
}
async function send() {
  if (sending) return;
  if (!me.name.trim()) { note = { bad: true, t: "Add your name so we know whose food it is." }; drawBasket(); $("nm").focus(); return; }
  sending = true; note = null; drawBasket();
  const s = snap(), who = me, ok = await publish(me.id, { name: me.name.trim(), items: me.items });
  sending = false;
  if (ok) who.sent = s;
  note = ok ? { t: "Sent. You can change it and send again until the order is placed." } : { bad: true, wa: true, t: "Your order did not send. Check your connection and try again." };
  save(); drawBasket(); drawAll();
}

// ---------- everyone's orders
function combined() {
  const m = new Map();
  for (const o of orders.values()) for (const i of o.items) { const [id, q] = i, n = detail(i), k = id + "|" + n.toLowerCase(); const x = m.get(k) || { k, id, n, i, q: 0, who: [] }; x.q += q; x.who.push(o.name + (q > 1 ? " ×" + q : "")); m.set(k, x); }
  return [...m.values()].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
}
function drawAll() {
  const list = [...orders.values()].sort((a, b) => a.name.localeCompare(b.name)), tot = list.reduce((a, o) => a + sum(o.items), 0);
  $("tAll").textContent = "Everyone's orders" + (list.length ? ` (${list.length})` : "");
  $("sync").className = "msg" + (loaded && !reached && !loading ? " bad" : !loaded && !loading ? " bad" : "");
  $("sync").textContent = !loaded ? (loading ? "Loading orders…" : "Can't reach the orders right now. Trying again shortly.") : !reached && !loading ? "Connection lost, so this list may be out of date. Trying again shortly." : "New orders appear here by themselves.";
  const c = combined();
  $("combined").innerHTML = `<h2>To add on Deliveroo</h2>` + (c.length ? c.map((x) => { const t = ticks[x.k] === x.q; return `<label class="line" style="margin:0;font-weight:400"><input type="checkbox" class="tick" data-k="${esc(x.k)}" data-q="${x.q}" ${t ? "checked" : ""}><span class="g ${t ? "done" : ""}"><b>${x.q}× ${ITEMS[x.id].name}</b>${x.n ? `<small>${esc(x.n)}</small>` : ""}${missing(x.i)}<small>${esc(x.who.join(", "))}</small></span></label>`; }).join("") + `<div class="tot"><span>Food total</span><span>${money(tot)}</span></div><button class="btn sec" id="copy">Copy the full list</button><a class="btn" target="_blank" rel="noopener" href="https://deliveroo.co.uk/menu/london/golders-green/pita">Open Pita on Deliveroo</a>` : `<p class="sub">No orders yet.</p>`);
  $("people").innerHTML = `<h2>By person</h2>` + (list.length ? list.map((o) => `<div class="line"><div class="g"><b>${esc(o.name)}</b> · ${money(sum(o.items))}${o.items.map((i) => `<small>${i[1]}× ${ITEMS[i[0]].name}${detail(i) ? " (" + esc(detail(i)) + ")" : ""}</small>${missing(i)}`).join("")}</div><div><button class="link" data-ed="${esc(o.id)}">Edit</button><br><button class="link bad" data-rm="${esc(o.id)}">${armed === o.id ? "Tap to confirm" : "Remove"}</button></div></div>`).join("") : `<p class="sub">Share the link so people can add theirs.</p>`) + `<button class="btn sec" id="share">Share the link</button>`;
  $("combined").querySelectorAll(".tick").forEach((t) => (t.onchange = () => { if (t.checked) ticks[t.dataset.k] = +t.dataset.q; else delete ticks[t.dataset.k]; store.set("ticks." + code, ticks); drawAll(); }));
  $("people").querySelectorAll("[data-ed]").forEach((b) => (b.onclick = () => { const o = orders.get(b.dataset.ed); me = { id: o.id, name: o.name, items: o.items.map((i) => [...i]), sent: "" }; me.sent = snap(); note = null; save(); drawBasket(); show("menu"); $("basket").scrollIntoView(); }));
  $("people").querySelectorAll("[data-rm]").forEach((b) => (b.onclick = async () => { const id = b.dataset.rm; if (armed !== id) { armed = id; return drawAll(); } armed = ""; b.disabled = true; b.textContent = "Removing…";
    const ok = await publish(id, { gone: 1 }); if (ok && me.id === id) { me = { id: rid(10), name: "", items: [], sent: "" }; save(); drawBasket(); } drawAll(); if (!ok) { $("sync").className = "msg bad"; $("sync").textContent = "That order was not removed. Check your connection and try again."; } }));
  if ($("copy")) $("copy").onclick = () => copy($("copy"), "Pita order\n\n" + list.map(asText).join("\n\n") + `\n\nFood total ${money(tot)}`);
  $("share").onclick = () => (navigator.share ? navigator.share({ title: "Pita order", text: "Pick your food from Pita:", url: location.href }).catch(() => {}) : copy($("share"), location.href));
}
async function copy(b, t) { try { await navigator.clipboard.writeText(t); b.textContent = "Copied"; } catch { b.textContent = "Couldn't copy"; } }
function show(v) {
  for (const x of ["start", "menu", "all"]) $(x).hidden = x !== v;
  $("tabs").hidden = v === "start"; $("tMenu").setAttribute("aria-pressed", v === "menu"); $("tAll").setAttribute("aria-pressed", v === "all"); scrollTo(0, 0);
  if (v !== "start") status(); if (v === "all") { drawAll(); load(); }
}
$("tMenu").onclick = () => show("menu"); $("tAll").onclick = () => show("all"); $("barBtn").onclick = () => $("basket").scrollIntoView({ behavior: "smooth" });
$("new").onclick = () => { location.hash = rid(20); }; $("last").onclick = () => { location.hash = store.get("last"); };
addEventListener("hashchange", () => location.reload());

(async () => {
  if (!/^[a-z0-9]{16,40}$/.test(code)) { $("last").hidden = !store.get("last"); return show("start"); }
  sk = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(APP + ":" + code)));
  pk = NT.getPublicKey(sk); ck = NT.nip44.getConversationKey(sk, pk);
  store.set("last", code); me = store.get("me." + code) || me; me.items = me.items.filter((i) => ITEMS[i[0]]); ticks = store.get("ticks." + code) || {};
  drawMenu(); drawBasket(); show("menu"); load();
  setInterval(() => { if (!document.hidden) load(); }, 15000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
})();
