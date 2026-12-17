"use strict";
// GiftNest for the web. Everything stays in this browser (localStorage). Pro (unlimited people, stacked reminders) is unlocked here.
const EMOJIS = ["🎁", "👩", "👨", "👧", "👦", "👵", "👴", "👶", "💑", "🧑‍🤝‍🧑", "🐶", "🐱", "⭐️", "❤️", "🌸", "⚽️", "🎮", "📚", "🎨", "🎸", "☕️", "🍷", "✈️", "💼"];
const STATUS = { idea: ["Idea", "💡"], purchased: ["Bought", "🛍️"], given: ["Given", "🎁"] };
let people = K.get("people", []), ideas = K.get("ideas", []), tab = "upcoming", openP = null, ideaFilter = "idea";
const $ = document.getElementById("app");
const save = () => { K.set("people", people); K.set("ideas", ideas); };
const P = (id) => people.find((p) => p.id === id);
const nextOcc = (iso) => { const d = K.parse(iso), t = K.day(); let n = new Date(t.getFullYear(), d.getMonth(), d.getDate()); if (n < t) n = new Date(t.getFullYear() + 1, d.getMonth(), d.getDate()); return n; };
const countdown = (n) => (n < 0 ? "Passed" : n === 0 ? "Today" : n === 1 ? "Tomorrow" : `in ${n} days`);
function events(p) {
  const out = [], t = K.day();
  if (p.bday) { const n = nextOcc(p.bday); out.push({ p, title: "Birthday", date: n, age: p.bdayYear ? n.getFullYear() - K.parse(p.bday).getFullYear() : null, bday: true }); }
  for (const o of p.occasions) { const d = o.yearly ? nextOcc(o.date) : K.parse(o.date); if (d >= t) out.push({ p, title: o.title, date: d }); }
  return out.sort((a, b) => a.date - b.date);
}
const allEvents = (lim = 366) => people.flatMap(events).filter((e) => K.diffDays(K.day(), e.date) <= lim).sort((a, b) => a.date - b.date || a.p.name.localeCompare(b.p.name));
const evTitle = (e) => (e.age > 0 ? `${e.title} · turns ${e.age}` : e.title);
const pIdeas = (pid, st) => ideas.filter((i) => i.pid === pid && (!st || i.status === st));
const spent = (pid) => { const y = new Date().getFullYear(); return ideas.filter((i) => i.pid === pid && i.status !== "idea" && new Date(i.bought || i.given || i.created).getFullYear() === y).reduce((a, i) => a + i.price, 0); };
const STOP = new Set(["the", "and", "for", "with", "set", "new", "a", "an", "of", "some", "pair"]);
const toks = (s) => new Set(s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w)).map((w) => (w.endsWith("s") && w.length > 3 ? w.slice(0, -1) : w)));
function similar(a, b) { const x = a.toLowerCase().trim(), y = b.toLowerCase().trim(); if (!x || !y) return false; if (x === y || x.includes(y) || y.includes(x)) return true;
  const tx = toks(x), ty = toks(y); if (!tx.size || !ty.size) return false; const inter = [...tx].filter((w) => ty.has(w)).length; return inter / new Set([...tx, ...ty]).size >= 0.5; }
const prevGiven = (title, pid, exId) => (pid ? ideas.filter((i) => i.pid === pid && i.status === "given" && i.id !== exId && similar(i.title, title)) : []);
const host = (l) => { const t = (l || "").trim(); if (!t || t.includes(" ")) return null; try { return new URL(/^https?:\/\//i.test(t) ? t : "https://" + t); } catch { return null; } };

function setTab(t) { tab = t; openP = null; render(); scrollTo(0, 0); }
function render() {
  K.tabs([["upcoming", "📅", "Upcoming"], ["people", "👥", "People"], ["ideas", "💡", "Ideas"], ["settings", "⚙️", "Settings"]], tab, setTab);
  ({ upcoming, people: openP ? person : peopleList, ideas: ideaList, settings })[tab]();
}
const evRow = (e) => { const n = K.diffDays(K.day(), e.date), c = pIdeas(e.p.id, "idea").length, b = pIdeas(e.p.id, "purchased").length;
  return `<div class="item" onclick="tab='people';openP='${e.p.id}';render();scrollTo(0,0)"><div class="av">${e.p.emoji}</div><div class="grow"><b>${K.esc(e.p.name)}</b><span class="small">${e.bday ? "🎂 " : "🗓 "}${K.esc(evTitle(e))} · ${K.fmtDate(e.date, { weekday: "short", month: "short", day: "numeric" })}${b ? ` · ${b} bought` : c ? ` · ${c} idea${c > 1 ? "s" : ""}` : " · no ideas yet"}</span></div><span class="cd ${n <= 14 ? "soon" : ""}">${countdown(n)}</span></div>`; };
function upcoming() {
  const ev = allEvents(), soon = ev.filter((e) => K.diffDays(K.day(), e.date) <= 30), later = ev.filter((e) => K.diffDays(K.day(), e.date) > 30);
  $.innerHTML = `<header class="top"><h1>Upcoming</h1><button class="round" onclick="editPerson()">＋</button></header>
    ${!people.length ? `<div class="empty"><div class="e">🎁</div>Add the people you buy for.<br>GiftNest counts down to their birthdays and keeps every gift idea in one place.<br><br><button onclick="editPerson()">Add someone</button></div>`
      : !ev.length ? `<div class="empty"><div class="e">📅</div>No dates yet. Add a birthday or occasion to a person.</div>`
      : `${soon.length ? `<div class="sec">Next 30 days</div><div class="list">${soon.map(evRow).join("")}</div>` : ""}${later.length ? `<div class="sec">Later this year</div><div class="list">${later.map(evRow).join("")}</div>` : ""}`}`;
}
function peopleList() {
  const sorted = people.slice().sort((a, b) => { const ea = events(a)[0], eb = events(b)[0]; return (ea ? +ea.date : 9e15) - (eb ? +eb.date : 9e15) || a.name.localeCompare(b.name); });
  $.innerHTML = `<header class="top"><h1>People</h1><button class="round" onclick="editPerson()">＋</button></header>
    ${people.length ? `<div class="list">${sorted.map((p) => { const e = events(p)[0];
      return `<div class="item" onclick="openP='${p.id}';render();scrollTo(0,0)"><div class="av">${p.emoji}</div><div class="grow"><b>${K.esc(p.name)}</b><span class="small">${p.rel ? K.esc(p.rel) + " · " : ""}${pIdeas(p.id, "idea").length} ideas${e ? ` · ${K.esc(e.title)} ${countdown(K.diffDays(K.day(), e.date))}` : ""}</span></div>›</div>`; }).join("")}</div>`
      : `<div class="empty"><div class="e">👥</div>No one here yet.<br><br><button onclick="editPerson()">Add someone</button></div>`}`;
}
function ideaRow(i, showPerson) {
  const p = P(i.pid), h = host(i.link);
  return `<div class="item" onclick="editIdea('${i.id}')"><div class="grow"><b>${K.esc(i.title)}</b><span class="small">${showPerson && p ? `${p.emoji} ${K.esc(p.name)} · ` : ""}${i.price ? K.money(i.price) : ""}${i.occ ? ` · ${K.esc(i.occ)}` : ""}${h ? ` · <a href="${K.esc(h.href)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${K.esc(h.host.replace(/^www\./, ""))}</a>` : ""}</span></div>
    <span class="st ${i.status}" onclick="event.stopPropagation();advance('${i.id}')">${STATUS[i.status][1]} ${STATUS[i.status][0]}</span></div>`;
}
function person() {
  const p = P(openP); if (!p) { openP = null; return peopleList(); }
  const y = new Date().getFullYear(), s = spent(p.id), ev = events(p);
  const group = (st, label) => { const l = pIdeas(p.id, st).sort((a, b) => (b.given || b.created) - (a.given || a.created)); return l.length ? `<div class="sec">${label} (${l.length})</div><div class="list">${l.map((i) => ideaRow(i)).join("")}</div>` : ""; };
  $.innerHTML = `<header class="top"><button class="ghost" onclick="openP=null;render()">‹ People</button><button class="ghost" onclick="editPerson('${p.id}')">Edit</button></header>
    <div class="hero"><div class="av">${p.emoji}</div><h1 style="margin:8px 0 0">${K.esc(p.name)}</h1><div class="sub">${K.esc(p.rel)}</div></div>
    ${p.budget > 0 ? `<div class="sec">Budget ${y}</div><div class="card"><div style="display:flex;justify-content:space-between"><b>${K.money(s)} spent</b><span class="sub">of ${K.money(p.budget)}</span></div>
      <div class="progress" style="margin-top:8px"><div class="${s > p.budget ? "over" : ""}" style="width:${Math.min(100, (s / p.budget) * 100)}%"></div></div><div class="small" style="margin-top:6px">${s > p.budget ? `${K.money(s - p.budget)} over budget` : `${K.money(p.budget - s)} left`}</div></div>` : ""}
    <div class="sec">Dates</div><div class="list">${ev.map((e) => `<div class="item"><div class="grow"><b>${e.bday ? "🎂" : "🗓"} ${K.esc(evTitle(e))}</b><span class="small">${K.fmtDate(e.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</span></div><span class="cd">${countdown(K.diffDays(K.day(), e.date))}</span></div>`).join("") || `<div class="item sub">No dates yet.</div>`}
      <div class="item" style="color:var(--acc);font-weight:600" onclick="addOccasion('${p.id}')">＋ Add an occasion</div></div>
    <div class="grid2" style="margin-top:10px"><button onclick="editIdea(null,'${p.id}')">💡 Add an idea</button><button class="gray" onclick="finder('${p.id}')">✨ Find ideas</button></div>
    ${group("idea", "Ideas")}${group("purchased", "Bought")}${group("given", "Given")}
    ${p.interests || p.sizes || p.notes ? `<div class="sec">About ${K.esc(p.name)}</div><div class="card">${p.interests ? `<div><span class="small">Interests</span><div>${K.esc(p.interests)}</div></div>` : ""}${p.sizes ? `<div style="margin-top:8px"><span class="small">Sizes</span><div>${K.esc(p.sizes)}</div></div>` : ""}${p.notes ? `<div style="margin-top:8px"><span class="small">Notes</span><div style="white-space:pre-wrap">${K.esc(p.notes)}</div></div>` : ""}</div>` : ""}
    <div style="height:20px"></div>`;
}
function editPerson(id) {
  const ex = P(id), p = ex ? { ...ex } : { id: K.uid(), name: "", rel: "", emoji: "🎁", bday: "", bdayYear: true, budget: 0, interests: "", sizes: "", notes: "", occasions: [], created: Date.now() };
  window._e = p.emoji;
  K.sheet(ex ? "Edit person" : "New person", `<div class="form"><div class="field"><label>Name</label><input id="f-n" value="${K.esc(p.name)}" placeholder="Name"></div>
      <div class="field"><label>Relationship</label><input id="f-r" value="${K.esc(p.rel)}" placeholder="Sister, friend…"></div></div>
    <div class="sec">Avatar</div><div class="form"><div class="emojis">${EMOJIS.map((e) => `<span class="${e === p.emoji ? "on" : ""}" onclick="_e='${e}';this.parentNode.querySelectorAll('span').forEach(x=>x.classList.remove('on'));this.classList.add('on')">${e}</span>`).join("")}</div></div>
    <div class="sec">Birthday</div><div class="form"><div class="field"><label>Date</label><input id="f-b" type="date" value="${p.bday}"></div>
      <div class="field"><label>I know the year</label><span style="flex:1"></span><input id="f-by" type="checkbox" ${p.bdayYear ? "checked" : ""}></div></div>
    <div class="sec">Know them better</div><div class="form"><div class="field"><label>Yearly budget</label><input id="f-bg" type="number" inputmode="decimal" value="${p.budget || ""}" placeholder="0"></div>
      <div class="field"><input id="f-i" value="${K.esc(p.interests)}" placeholder="Interests (climbing, jazz, matcha)"></div>
      <div class="field"><input id="f-s" value="${K.esc(p.sizes)}" placeholder="Sizes (M top, 8.5 shoe)"></div>
      <div class="field"><textarea id="f-no" rows="3" placeholder="Notes">${K.esc(p.notes)}</textarea></div></div>
    ${ex ? `<button class="danger wide" onclick="if(confirm('Delete ${K.esc(p.name).replace(/'/g, "")} and all their gift ideas?')){people=people.filter(x=>x.id!=='${p.id}');ideas=ideas.filter(i=>i.pid!=='${p.id}');save();K.closeSheet();openP=null;render()}">Delete person</button>` : ""}`,
    { onSave: () => { const name = K.val("f-n").trim(); if (!name) { K.toast("Add a name"); return false; }
      Object.assign(p, { name, rel: K.val("f-r").trim(), emoji: _e, bday: K.val("f-b"), bdayYear: K.val("f-by"), budget: parseFloat(K.val("f-bg")) || 0, interests: K.val("f-i").trim(), sizes: K.val("f-s").trim(), notes: K.val("f-no").trim() });
      if (ex) people[people.indexOf(ex)] = p; else people.push(p); save(); if (!ex) { tab = "people"; openP = p.id; } render(); K.toast("Saved"); } });
  if (!ex) setTimeout(() => document.getElementById("f-n")?.focus(), 250);
}
function addOccasion(pid) {
  K.sheet("New occasion", `<div class="form"><div class="field"><label>Occasion</label><input id="f-t" placeholder="Anniversary"></div><div class="field"><label>Date</label><input id="f-d" type="date" value="${K.iso(K.day())}"></div>
    <div class="field"><label>Every year</label><span style="flex:1"></span><input id="f-y" type="checkbox" checked></div></div>
    <div class="chips">${["Christmas", "Anniversary", "Mother's Day", "Father's Day", "Valentine's Day", "Graduation"].map((t) => `<span class="chip" onclick="document.getElementById('f-t').value=this.textContent">${t}</span>`).join("")}</div>`,
    { saveLabel: "Add", onSave: () => { const t = K.val("f-t").trim(); if (!t) return false; P(pid).occasions.push({ title: t, date: K.val("f-d") || K.iso(K.day()), yearly: K.val("f-y") }); save(); render(); } });
}
function advance(id) { const i = ideas.find((x) => x.id === id), nx = { idea: "purchased", purchased: "given", given: "idea" }[i.status]; setStatus(i, nx); save(); render(); K.buzz(); K.toast(`${STATUS[nx][1]} ${STATUS[nx][0]}`); }
function setStatus(i, st) { i.status = st; if (st === "idea") { i.bought = null; i.given = null; } else if (st === "purchased") { i.bought ||= Date.now(); i.given = null; } else i.given ||= Date.now(); }
// ---------- Idea finder: interests + budget -> suggestions you can save ----------
const TAGS = { coffee: "☕️ Coffee", cooking: "🍳 Cooking", baking: "🧁 Baking", gaming: "🎮 Gaming", reading: "📚 Reading", music: "🎵 Music", fitness: "💪 Fitness", outdoors: "🏕️ Outdoors",
  travel: "✈️ Travel", art: "🎨 Art", tech: "🔌 Tech", garden: "🌱 Garden", wellness: "🧘 Wellness", fashion: "👗 Style", pets: "🐶 Pets", kids: "🧸 Kids", drinks: "🍷 Drinks", sport: "⚽️ Sport", photo: "📷 Photos", movies: "🎬 Movies", home: "🏠 Home", puzzles: "🧩 Puzzles" };
const BANK = [["Pour-over coffee kit", 30, "coffee"], ["Bag of single-origin beans from a local roaster", 15, "coffee"], ["Insulated travel mug", 25, "coffee travel"], ["Milk frother", 20, "coffee"], ["Coffee subscription (3 months)", 45, "coffee"],
  ["Cast-iron skillet", 35, "cooking"], ["Chef's knife", 60, "cooking"], ["Spice collection", 30, "cooking"], ["Cookbook from a favourite cuisine", 25, "cooking reading"], ["Cooking class voucher", 70, "cooking"], ["Pasta maker", 45, "cooking"],
  ["Stand mixer attachment", 40, "baking"], ["Proper baking tins set", 30, "baking"], ["Sourdough starter kit", 20, "baking"], ["Personalised apron", 20, "baking cooking"],
  ["Gift card for their console's store", 25, "gaming"], ["Retro mini console", 60, "gaming"], ["Gaming headset", 50, "gaming tech"], ["Controller charging dock", 20, "gaming"], ["Co-op board game", 35, "gaming puzzles"],
  ["E-reader", 100, "reading tech"], ["Book by their favourite author, signed if possible", 25, "reading"], ["Personalised bookplate stamp", 20, "reading"], ["Reading light", 15, "reading"], ["Book subscription box", 40, "reading"],
  ["Concert tickets", 80, "music"], ["Vinyl of a favourite album", 30, "music"], ["Bluetooth speaker", 50, "music tech"], ["Good earbuds", 70, "music tech fitness"], ["Beginner ukulele", 40, "music"],
  ["Smart water bottle", 25, "fitness"], ["Foam roller", 20, "fitness wellness"], ["Class pass voucher", 50, "fitness"], ["Running belt", 15, "fitness sport"], ["Resistance bands set", 20, "fitness"],
  ["Head torch", 25, "outdoors"], ["Packable rain jacket", 60, "outdoors travel"], ["National park guidebook", 20, "outdoors reading travel"], ["Camping hammock", 35, "outdoors"], ["Multi-tool", 40, "outdoors home"],
  ["Scratch-off world map", 20, "travel"], ["Packing cubes", 20, "travel"], ["Noise-cancelling headphones", 150, "travel tech music"], ["Universal travel adapter", 20, "travel tech"], ["Weekend away voucher", 150, "travel"],
  ["Watercolour set", 30, "art"], ["Sketchbook and good pens", 25, "art"], ["Pottery class", 60, "art"], ["Paint-by-numbers kit", 25, "art puzzles"], ["Print from a local artist", 40, "art home"],
  ["Wireless charging stand", 25, "tech"], ["Smart plug pack", 25, "tech home"], ["Phone tripod", 20, "tech photo"], ["Portable power bank", 30, "tech travel"], ["Tile/AirTag-style tracker", 30, "tech travel"],
  ["Herb-growing kit", 20, "garden cooking"], ["Quality garden gloves and tools", 30, "garden"], ["Rare houseplant", 30, "garden home"], ["Bird feeder", 20, "garden"], ["Self-watering planter", 25, "garden home"],
  ["Spa day voucher", 80, "wellness"], ["Weighted blanket", 60, "wellness home"], ["Scented candle set", 25, "wellness home"], ["Bath and body set", 25, "wellness"], ["Meditation app subscription", 50, "wellness tech"],
  ["Cashmere-blend scarf", 40, "fashion"], ["Leather card wallet", 30, "fashion"], ["Jewellery with their initial", 45, "fashion"], ["Fun patterned socks bundle", 15, "fashion"], ["Sunglasses", 50, "fashion travel"],
  ["Personalised pet portrait", 40, "pets art"], ["Puzzle feeder toy", 15, "pets"], ["Cosy pet bed", 40, "pets home"], ["Engraved pet tag", 10, "pets"],
  ["Building bricks set", 30, "kids puzzles"], ["Science experiment kit", 25, "kids"], ["Picture books bundle", 20, "kids reading"], ["Art supplies caddy", 25, "kids art"], ["Outdoor explorer kit", 20, "kids outdoors"],
  ["Cocktail shaker set", 30, "drinks"], ["Wine from the year they were born", 50, "drinks"], ["Craft beer tasting box", 30, "drinks"], ["Whisky stones and glasses", 30, "drinks"], ["Gin tasting set", 35, "drinks"],
  ["Tickets to see their team", 70, "sport"], ["Team shirt", 60, "sport fashion"], ["Signed memorabilia", 80, "sport"], ["Golf/padel lesson", 50, "sport fitness"],
  ["Instant camera", 70, "photo"], ["Custom photo book", 35, "photo home"], ["Phone lens kit", 25, "photo tech"], ["Digital photo frame", 60, "photo tech home"],
  ["Cinema gift card", 25, "movies"], ["Mini projector", 90, "movies tech"], ["Gourmet popcorn set", 20, "movies"], ["Film-lovers' trivia game", 20, "movies puzzles"],
  ["1000-piece jigsaw", 20, "puzzles home"], ["Escape-room-in-a-box", 25, "puzzles"], ["Escape room experience", 60, "puzzles"], ["Brain-teaser puzzle set", 15, "puzzles"],
  ["Nice throw blanket", 35, "home"], ["Personalised doormat", 25, "home"], ["Fancy olive oil and vinegar set", 25, "cooking home"]].map(([t, p, tags]) => ({ t, p, tags: tags.split(" ") }));
const TAG_WORDS = { coffee: "coffee espresso latte cafe", cooking: "cook cooking chef food kitchen", baking: "bake baking cake bread", gaming: "game gaming xbox playstation nintendo switch", reading: "read book books novel",
  music: "music guitar piano band concert vinyl", fitness: "gym run running fitness yoga workout", outdoors: "hike hiking camping outdoor climbing", travel: "travel trip holiday", art: "art paint drawing craft",
  tech: "tech gadget computer phone", garden: "garden plant plants gardening", wellness: "spa relax wellness self-care", fashion: "fashion clothes style jewellery jewelry", pets: "dog cat pet", kids: "kid kids toy",
  drinks: "wine beer cocktail whisky gin", sport: "football soccer rugby golf tennis sport", photo: "photo photography camera", movies: "film movie cinema", home: "home interior decor", puzzles: "puzzle jigsaw board" };
let fState = null;
function finder(pid) {
  const p = P(pid), txt = (p.interests || "").toLowerCase();
  const pre = Object.keys(TAGS).filter((k) => TAG_WORDS[k].split(" ").some((w) => new RegExp("\\b" + w).test(txt)));
  fState = { pid, tags: new Set(pre), max: p.budget > 0 ? Math.max(10, Math.round(Math.max(10, p.budget - spent(pid)) / 10) * 10) : 50 };
  K.sheet("Gift ideas for " + K.esc(p.name), `<div class="body"></div>`, {});
  drawFinder();
}
function drawFinder() {
  const b = document.querySelector("#sheet .body"); if (!b || !fState) return;
  const p = P(fState.pid), have = ideas.filter((i) => i.pid === p.id);
  const res = BANK.filter((x) => x.p <= fState.max && (!fState.tags.size || x.tags.some((t) => fState.tags.has(t))) && !have.some((i) => similar(i.title, x.t)))
    .map((x) => ({ ...x, score: x.tags.filter((t) => fState.tags.has(t)).length })).sort((a, z) => z.score - a.score || z.p - a.p).slice(0, 14);
  b.innerHTML = `<p class="small">Pick what ${K.esc(p.name)} is into${p.interests ? " (pre-filled from their interests)" : ""}.</p>
    <div class="chips">${Object.entries(TAGS).map(([k, l]) => `<span class="chip ${fState.tags.has(k) ? "on" : ""}" onclick="fState.tags.has('${k}')?fState.tags.delete('${k}'):fState.tags.add('${k}');drawFinder()">${l}</span>`).join("")}</div>
    <div class="sec">Up to ${K.money(fState.max)}</div><input type="range" min="10" max="200" step="5" value="${fState.max}" style="width:100%" oninput="fState.max=+this.value;drawFinder()">
    <div class="sec">Suggestions</div><div class="list">${res.map((x) => `<div class="item"><div class="grow"><b>${K.esc(x.t)}</b><span class="small">around ${K.money(x.p)} · ${x.tags.map((t) => TAGS[t].split(" ")[0]).join(" ")}</span></div>
      <button class="round" style="font-size:20px" onclick='saveSuggestion(${JSON.stringify(x.t)},${x.p})'>＋</button></div>`).join("") || `<div class="item"><span class="sub">Nothing in this budget. Try more interests or a higher budget.</span></div>`}</div>
    <p class="small">Prices are rough guides. Ideas you've already saved or given are hidden.</p>`;
}
function saveSuggestion(t, price) { ideas.push({ id: K.uid(), pid: fState.pid, title: t, notes: "", link: "", price, status: "idea", occ: "", created: Date.now(), bought: null, given: null }); save(); K.toast("Saved to ideas 💡"); drawFinder(); render(); }
function editIdea(id, pid) {
  const ex = ideas.find((x) => x.id === id), i = ex ? { ...ex } : { id: K.uid(), pid: pid || (openP || people[0]?.id || null), title: "", notes: "", link: "", price: 0, status: "idea", occ: "", created: Date.now(), bought: null, given: null };
  if (!people.length) { K.toast("Add a person first"); return editPerson(); }
  K.sheet(ex ? "Edit idea" : "New gift idea", `<div class="form"><div class="field"><input id="f-t" value="${K.esc(i.title)}" placeholder="What's the gift?" oninput="checkRepeat()"></div>
      <div class="field"><label>Price</label><input id="f-p" type="number" inputmode="decimal" step="0.01" value="${i.price || ""}" placeholder="0.00"></div></div>
    <div id="rep"></div>
    <div class="sec">For</div><div class="form"><div class="field"><label>Person</label><select id="f-pid" onchange="checkRepeat()">${people.map((p) => `<option value="${p.id}" ${p.id === i.pid ? "selected" : ""}>${p.emoji} ${K.esc(p.name)}</option>`).join("")}</select></div>
      <div class="field"><label>Occasion</label><input id="f-o" value="${K.esc(i.occ)}" placeholder="Birthday"></div></div>
    <div class="sec">Status</div><div class="seg" id="f-st">${Object.entries(STATUS).map(([k, v]) => `<button class="${i.status === k ? "on" : ""}" data-v="${k}" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===this))">${v[1]} ${v[0]}</button>`).join("")}</div>
    <div class="sec">Link</div><div class="form"><div class="field"><input id="f-l" value="${K.esc(i.link)}" placeholder="shop.example.com/item" inputmode="url"></div></div>
    <div class="sec">Notes</div><div class="form"><div class="field"><textarea id="f-no" rows="3" placeholder="Colour, size, where to buy">${K.esc(i.notes)}</textarea></div></div>
    ${ex ? `<button class="danger wide" onclick="ideas=ideas.filter(x=>x.id!=='${i.id}');save();K.closeSheet();render()">Delete idea</button>` : ""}`,
    { onSave: () => { const title = K.val("f-t").trim(); if (!title) { K.toast("Name the gift"); return false; }
      Object.assign(i, { title, price: parseFloat(K.val("f-p")) || 0, pid: K.val("f-pid"), occ: K.val("f-o").trim(), link: K.val("f-l").trim(), notes: K.val("f-no").trim() });
      setStatus(i, document.querySelector("#f-st .on").dataset.v);
      if (ex) ideas[ideas.indexOf(ex)] = i; else ideas.push(i); save(); render(); K.toast("Saved"); } });
  window.checkRepeat = () => { const r = prevGiven(K.val("f-t") || "", K.val("f-pid"), i.id), el = document.getElementById("rep"); if (!el) return;
    el.innerHTML = r.length ? `<div class="warn">⚠️ Looks like you already gave ${K.esc(P(K.val("f-pid")).name)} “${K.esc(r[0].title)}” on ${K.fmtDate(r[0].given, { month: "short", day: "numeric", year: "numeric" })}.</div>` : ""; };
  checkRepeat(); if (!ex) setTimeout(() => document.getElementById("f-t")?.focus(), 250);
}
function ideaList() {
  const l = ideas.filter((i) => i.status === ideaFilter).sort((a, b) => (b.given || b.bought || b.created) - (a.given || a.bought || a.created));
  $.innerHTML = `<header class="top"><h1>Ideas</h1><button class="round" onclick="editIdea()">＋</button></header>
    <div class="seg">${Object.entries(STATUS).map(([k, v]) => `<button class="${ideaFilter === k ? "on" : ""}" onclick="ideaFilter='${k}';render()">${v[0]} (${ideas.filter((i) => i.status === k).length})</button>`).join("")}</div>
    ${l.length ? `<div class="list" style="margin-top:12px">${l.map((i) => ideaRow(i, true)).join("")}</div><p class="small" style="text-align:center">Tap the status tag to move an idea along: idea → bought → given.</p>`
      : `<div class="empty"><div class="e">${STATUS[ideaFilter][1]}</div>Nothing ${ideaFilter === "idea" ? "jotted down" : STATUS[ideaFilter][0].toLowerCase()} yet.</div>`}`;
}
function settings() {
  const leads = K.get("leads", [7, 1]), cur = K.get("currency", "USD"), y = new Date().getFullYear();
  const tot = people.reduce((a, p) => a + spent(p.id), 0), given = ideas.filter((i) => i.status === "given" && new Date(i.given).getFullYear() === y).length;
  $.innerHTML = `<header class="top"><h1>Settings</h1></header>
    <div class="sec">Reminders</div><div class="card"><div class="small" style="margin-bottom:8px">Remind me before each date (pick as many as you like):</div>
      <div class="chips" style="margin:0">${[[0, "On the day"], [1, "1 day"], [3, "3 days"], [7, "1 week"], [14, "2 weeks"], [30, "1 month"]].map(([d, l]) => `<span class="chip ${leads.includes(d) ? "on" : ""}" onclick="toggleLead(${d})">${l}</span>`).join("")}</div>
      <button class="gray wide" style="margin-top:12px" onclick="K.notifyPermission().then(ok=>K.toast(ok?'Notifications on':'Not allowed in this browser'))">🔔 Allow notifications</button>
      <p class="small" style="margin:8px 0 0">Reminders show when you open GiftNest. On iPhone, add it to your Home Screen first.</p></div>
    <div class="sec">Your gifting in ${y}</div><div class="grid2"><div class="card"><div class="small">Spent</div><b style="font-size:22px">${K.money(tot)}</b></div><div class="card"><div class="small">Gifts given</div><b style="font-size:22px">${given}</b></div></div>
    <div class="form"><div class="field"><label>Currency</label><select onchange="K.set('currency',this.value);render()">${["USD", "EUR", "GBP", "CAD", "AUD", "JPY", "INR"].map((c) => `<option ${c === cur ? "selected" : ""}>${c}</option>`).join("")}</select></div></div>
    <div class="list" style="margin-top:14px"><div class="item" onclick="K.download('giftnest-ideas.csv',K.csv([['Person','Gift','Status','Price','Occasion','Link'],...ideas.map(i=>[P(i.pid)?.name||'',i.title,i.status,i.price,i.occ,i.link])]))">📤<div class="grow">Export ideas (CSV)</div>›</div>
      <div class="item" onclick="K.download('giftnest-backup.json',JSON.stringify({people,ideas}),'application/json')">📦<div class="grow">Download a backup</div>›</div>
      <div class="item" style="color:var(--red)" onclick="if(confirm('Delete all people and gift ideas on this device?')){people=[];ideas=[];save();render()}">🗑️<div class="grow">Delete everything</div></div></div>
    <p class="small" style="text-align:center;margin:16px">GiftNest keeps everything in this browser. No accounts, no tracking. Pro is unlocked on the web.<br><a href="https://github.com/mabram12/GiftNest">Source on GitHub</a></p>`;
}
function toggleLead(d) { const l = K.get("leads", [7, 1]), i = l.indexOf(d); i >= 0 ? l.splice(i, 1) : l.push(d); K.set("leads", l); render(); }
function remind() {
  const leads = K.get("leads", [7, 1]), key = K.iso(K.day()); if (K.get("lastNotify", "") === key) return;
  const due = allEvents(31).filter((e) => leads.includes(K.diffDays(K.day(), e.date))); if (!due.length) return;
  K.set("lastNotify", key); const e = due[0], n = K.diffDays(K.day(), e.date);
  const msg = `${e.p.name}'s ${evTitle(e).toLowerCase()} is ${countdown(n).toLowerCase()}.` + (due.length > 1 ? ` (+${due.length - 1} more)` : "");
  K.notify("GiftNest", msg); K.toast("🎁 " + msg);
}
render(); remind();
