// Favour: someone sends photos, videos and a description; the owner sees them in an inbox.
// Everything is stored in one PRIVATE GitHub repo. The key for it travels only in the part of the link after "#",
// which browsers never send to a web server. Never put a real link or key in this public repo.
const REPO = "mabram12/favour-inbox", API = "https://api.github.com/repos/" + REPO, BRANCH = "main";
const PART = 5 * 1024 * 1024, MAX_TOTAL = 300 * 1024 * 1024; // GitHub takes files as base64 in JSON, so big ones go up in parts
const STATES = { new: "New", doing: "On it", done: "Done" };
const app = document.getElementById("app");
let cfg = null;

/* ---------- small helpers ---------- */
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k in e && k !== "list") e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...kids.flat().filter((x) => x != null && x !== false));
  return e;
}
const size = (n) => n < 1048576 ? Math.max(1, Math.round(n / 1024)) + " KB" : (n / 1048576).toFixed(n < 10485760 ? 1 : 0) + " MB";
const day = (t) => new Date(t).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b64u = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));
const makeLink = (mode, o) => location.origin + location.pathname + "#" + mode + "=" + b64u(JSON.stringify(o));
function readLink() {
  const m = /^#([si])=([\w-]+)$/.exec(location.hash);
  try { const o = m && JSON.parse(unb64u(m[2])); return o && o.k ? { mode: m[1], k: o.k, to: o.to || "Mikey", from: o.from || "Someone" } : null; } catch { return null; }
}
// The key is kept in IndexedDB, not localStorage, because the hub's Backup page exports all of localStorage.
function store(value) {
  return new Promise((res) => {
    try {
      const o = indexedDB.open("favour", 1);
      o.onupgradeneeded = () => o.result.createObjectStore("kv");
      o.onerror = () => res(null);
      o.onsuccess = () => {
        const s = o.result.transaction("kv", "readwrite").objectStore("kv"), r = value === undefined ? s.get("cfg") : s.put(value, "cfg");
        r.onsuccess = () => res(r.result); r.onerror = () => res(null);
      };
    } catch { res(null); }
  });
}

/* ---------- GitHub ---------- */
class ApiError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
function call(method, path, body, { raw, onprogress } = {}) {
  return new Promise((res, rej) => {
    const x = new XMLHttpRequest();
    x.open(method, path.startsWith("https") ? path : API + path);
    x.setRequestHeader("Authorization", "Bearer " + cfg.k);
    x.setRequestHeader("Accept", raw ? "application/vnd.github.raw+json" : "application/vnd.github+json");
    if (body) x.setRequestHeader("Content-Type", "application/json");
    x.responseType = raw ? "blob" : "json";
    x.timeout = 10 * 60 * 1000;
    if (onprogress) (method === "GET" ? x : x.upload).onprogress = (e) => onprogress(e.loaded, e.total);
    x.onload = () => x.status < 300 ? res(x.response) : rej(new ApiError(x.status, (!raw && x.response && x.response.message) || "Error " + x.status));
    x.onerror = x.ontimeout = () => rej(new ApiError(0, "No connection"));
    x.send(body ? JSON.stringify(body) : null);
  });
}
async function retry(fn, tries = 4) {
  for (let i = 1; ; i++) {
    try { return await fn(); }
    catch (e) { if (i >= tries || [401, 404, 422].includes(e.status)) throw e; await wait(1500 * i * i); }
  }
}
function explain(e) {
  if (e.status === 401) return "This link has stopped working. " + (cfg.mode === "s" ? "Ask " + cfg.to + " for a new one." : "The GitHub key has expired or was deleted, so set up a new one.");
  if (e.status === 0) return "There's no connection right now. Check your signal and try again.";
  if (e.status === 403 || e.status === 429) return "GitHub is refusing requests for the moment. Wait a few minutes and try again.";
  return e.message || "Something went wrong. Try again.";
}
// Mikey's other repos are public, so check every time that this one isn't before any photo leaves the phone.
async function checkPrivate() {
  const r = await retry(() => call("GET", "?t=" + Date.now()));
  if (!r.private) throw new Error("Stopped: the storage repo " + REPO + " is public, so anyone could see what's sent. It must be made private first.");
}
const blobSha = (b64, onprogress) => retry(() => call("POST", "/git/blobs", { content: b64, encoding: "base64" }, { onprogress })).then((r) => r.sha);
const toB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.slice(r.result.indexOf(",") + 1)); r.onerror = () => rej(new Error("This phone couldn't read one of the files. Remove it, add it again and retry.")); r.readAsDataURL(blob); });
async function commit(message, entries) {
  for (let i = 0; ; i++) { // someone else may save at the same moment, so rebuild on the newest version and retry
    const head = (await retry(() => call("GET", "/git/ref/heads/" + BRANCH + "?t=" + Date.now()))).object.sha;
    const base = (await retry(() => call("GET", "/git/commits/" + head))).tree.sha;
    const tree = await retry(() => call("POST", "/git/trees", { base_tree: base, tree: entries.map((e) => ({ mode: "100644", type: "blob", ...e })) }));
    const c = await retry(() => call("POST", "/git/commits", { message, tree: tree.sha, parents: [head] }));
    try { await call("PATCH", "/git/refs/heads/" + BRANCH, { sha: c.sha, force: false }); return; }
    catch (e) { if (i >= 4) throw e; await wait(700 * (i + 1)); }
  }
}
const jsonCache = new Map();
async function readJson(sha) {
  if (!jsonCache.has(sha)) jsonCache.set(sha, JSON.parse(await (await retry(() => call("GET", "/git/blobs/" + sha, null, { raw: true }))).text()));
  return jsonCache.get(sha);
}
async function loadRequests() {
  const head = (await retry(() => call("GET", "/git/ref/heads/" + BRANCH + "?t=" + Date.now()))).object.sha;
  const { tree } = await retry(() => call("GET", "/git/trees/" + head + "?recursive=1"));
  const found = {};
  for (const t of tree) { const m = /^requests\/([\w-]+)\/(request|status)\.json$/.exec(t.path); if (m) (found[m[1]] = found[m[1]] || {})[m[2]] = t.sha; }
  const ids = Object.keys(found).filter((id) => found[id].request).sort().reverse(), out = [];
  for (let i = 0; i < ids.length; i += 6) out.push(...await Promise.all(ids.slice(i, i + 6).map(async (id) => ({
    ...await readJson(found[id].request), id, status: found[id].status ? await readJson(found[id].status) : { state: "new", note: "" } }))));
  return out;
}

/* ---------- sending ---------- */
const draft = { files: [] };
// A small preview is stored with the request, so the inbox opens fast without fetching whole videos.
async function thumb(file) {
  const url = URL.createObjectURL(file), video = file.type.startsWith("video/");
  try {
    const el = document.createElement(video ? "video" : "img");
    await Promise.race([wait(6000).then(() => { throw 0; }), new Promise((res, rej) => {
      el.onerror = rej;
      if (video) { el.muted = true; el.playsInline = true; el.preload = "auto"; el.onloadeddata = () => { el.onseeked = res; el.currentTime = Math.min(0.5, (el.duration || 1) / 2); }; } else el.onload = res;
      el.src = url; if (video) el.load();
    })]);
    const w = el.videoWidth || el.naturalWidth, hh = el.videoHeight || el.naturalHeight, k = Math.min(1, 480 / Math.max(w, hh));
    const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(hh * k);
    c.getContext("2d").drawImage(el, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.65);
  } catch { return null; } finally { URL.revokeObjectURL(url); }
}
async function sendRequest(text, due, onprogress) {
  await checkPrivate();
  const total = draft.files.reduce((a, f) => a + f.file.size, 0) || 1;
  let sent = draft.files.reduce((a, f) => a + f.parts.reduce((b, p) => b + p.n, 0), 0);
  onprogress(sent / total);
  for (const f of draft.files) {
    // parts already uploaded are remembered, so "Try again" carries on instead of starting over
    for (let at = f.parts.reduce((b, p) => b + p.n, 0); at < f.file.size; at += PART) {
      const piece = f.file.slice(at, at + PART), b64 = await toB64(piece);
      const sha = await blobSha(b64, (l, t) => t && onprogress((sent + piece.size * l / t) / total));
      f.parts.push({ sha, n: piece.size }); sent += piece.size; onprogress(sent / total);
    }
  }
  // The id stays the same across retries, so a retry after a lost reply can't create the request twice.
  const id = draft.id = draft.id || new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-") + "-" + Math.random().toString(36).slice(2, 7), dir = "requests/" + id + "/";
  const req = { v: 1, from: cfg.from, to: cfg.to, text, due, at: Date.now(), files: draft.files.map((f) => ({ name: f.file.name, type: f.file.type, size: f.file.size, note: f.note.trim(), thumb: f.thumb, parts: f.parts.map((p) => p.sha) })) };
  const entries = [{ path: dir + "request.json", content: JSON.stringify(req) }];
  draft.files.forEach((f, i) => f.parts.forEach((p, j) => entries.push({ path: `${dir}files/${i}/${String(j).padStart(3, "0")}`, sha: p.sha })));
  await commit("New request from " + cfg.from, entries);
}

function senderView(tab) {
  document.title = "Ask " + cfg.to;
  const body = h("div");
  const tabs = h("div", { className: "tabs" }, [["new", "New request"], ["sent", "Sent"]].map(([k, l]) =>
    h("button", { type: "button", "aria-pressed": String(k === tab), onclick: () => senderView(k) }, l)));
  app.replaceChildren(tabs, body);
  if (tab === "sent") return listView(body, (r) => r.from === cfg.from, false);

  let busy = false;
  const text = h("textarea", { id: "text", value: sessionStorage.getItem("favour.text") || "", placeholder: "Say what needs doing and where", oninput: () => sessionStorage.setItem("favour.text", text.value) });
  const due = h("input", { type: "date", id: "due" });
  const list = h("div"), out = h("div", { role: "status" });
  const pick = h("input", { type: "file", accept: "image/*,video/*", multiple: true, hidden: true, id: "pick", onchange: () => {
    for (const file of pick.files) {
      if (!/^(image|video)\//.test(file.type)) { say(file.name + " isn't a photo or video, so it wasn't added.", true); continue; }
      if (draft.files.reduce((a, f) => a + f.file.size, 0) + file.size > MAX_TOTAL) { say(file.name + " wasn't added because one request can hold 300 MB. Trim the video, or send it as a second request.", true); continue; }
      const f = { file, note: "", parts: [], thumb: null }; draft.files.push(f);
      f.ready = thumb(file).then((t) => { f.thumb = t; if (!busy) draw(); });
    }
    pick.value = ""; draw();
  } });
  const add = h("button", { type: "button", className: "add", onclick: () => pick.click() });
  const send = h("button", { type: "submit", className: "btn" }, "Send to " + cfg.to);
  const say = (m, bad) => out.replaceChildren(h("p", { className: "msg" + (bad ? " bad" : "") }, m));
  function draw() {
    const focus = document.activeElement && document.activeElement.dataset.i;
    if (focus != null) return void document.activeElement.addEventListener("blur", draw, { once: true }); // don't pull the keyboard away mid-word
    list.replaceChildren(...draft.files.map((f, i) => {
      const v = f.file.type.startsWith("video/");
      const note = h("input", { type: "text", value: f.note, placeholder: "Add a note", "aria-label": "Note for " + f.file.name, oninput: (e) => { f.note = e.target.value; } });
      note.dataset.i = i;
      return h("div", { className: "file" }, f.thumb ? h("img", { className: "th", src: f.thumb, alt: "" }) : h("div", { className: "th" }, v ? "Video" : "Photo"),
        h("div", null, note, h("small", null, (v ? "Video, " : "Photo, ") + size(f.file.size))),
        h("button", { type: "button", className: "x", "aria-label": "Remove " + f.file.name, onclick: () => { draft.files.splice(draft.files.indexOf(f), 1); draw(); } }, "×"));
    }));
    add.textContent = draft.files.length ? "Add more" : "Add photos or videos";
  }
  const form = h("form", { onsubmit: async (e) => {
    e.preventDefault(); if (busy) return;
    if (!text.value.trim()) { say("Write a line about what you'd like " + cfg.to + " to do.", true); text.focus(); return; }
    busy = true; fields.disabled = true; send.disabled = true; send.textContent = "Sending";
    const bar = h("progress", { max: 1, value: 0, "aria-label": "Upload progress" });
    out.replaceChildren(h("div", { className: "msg" }, h("p", null, draft.files.length ? "Sending. Keep this page open until it finishes." : "Sending."), bar));
    let lock = null; try { lock = await navigator.wakeLock.request("screen"); } catch {}
    const leave = (ev) => { ev.preventDefault(); ev.returnValue = ""; }; addEventListener("beforeunload", leave);
    try {
      await Promise.all(draft.files.map((f) => f.ready));
      await sendRequest(text.value.trim(), due.value, (p) => { bar.value = p; });
      draft.files = []; draft.id = null; sessionStorage.removeItem("favour.text");
      app.replaceChildren(h("h1", null, "Sent to " + cfg.to), h("p", null, "You can check on it under Sent. " + cfg.to + "'s reply will show up there too."),
        h("button", { className: "btn", onclick: () => senderView("sent") }, "See what you've sent"), h("button", { className: "btn sec", onclick: () => senderView("new") }, "Ask for something else"));
      scrollTo(0, 0);
    } catch (err) {
      say("Not sent yet. " + explain(err), true); fields.disabled = false; send.disabled = false; send.textContent = "Try again"; busy = false; draw();
    } finally { removeEventListener("beforeunload", leave); if (lock) lock.release().catch(() => {}); }
  } });
  const fields = h("fieldset", { style: "border:0;margin:0;padding:0;min-width:0" }, h("label", { htmlFor: "text", style: "margin-top:0" }, "Describe it"), text,
    h("div", { className: "lab" }, "Photos and videos"), list, add, pick,
    h("label", { htmlFor: "due" }, "Needed by ", h("span", { className: "opt" }, "(optional)")), due);
  form.append(fields, out, send);
  body.append(h("h1", null, `Hi ${cfg.from}, what can ${cfg.to} do for you?`), form);
  draw();
}

/* ---------- lists ---------- */
async function fetchFile(f, onprogress) {
  const parts = []; let got = 0;
  for (const sha of f.parts) { const b = await retry(() => call("GET", "/git/blobs/" + sha, null, { raw: true, onprogress: (l) => onprogress((got + l) / f.size) })); parts.push(b); got += b.size; }
  return new Blob(parts, { type: /^(image|video)\//.test(f.type) ? f.type : "application/octet-stream" });
}
function media(f) {
  const video = f.type.startsWith("video/"), fig = h("figure");
  const what = video ? "Play video" : "Open photo", label = h("span", null, `${what} (${size(f.size)})`);
  const btn = h("button", { type: "button", className: "ph", onclick: async () => {
    btn.disabled = true;
    try {
      const url = URL.createObjectURL(await fetchFile(f, (p) => { label.textContent = "Loading " + Math.min(99, Math.round(p * 100)) + "%"; }));
      const save = h("a", { className: "link", href: url, download: f.name || "file" }, "Save to this device");
      const fail = () => el.replaceWith(h("p", { className: "msg" }, "This browser can't show this type of file. Save it and open it from there."));
      const el = video ? h("video", { src: url, controls: true, playsInline: true, autoplay: true, onerror: fail }) : h("img", { src: url, alt: f.note || "Photo", onerror: fail });
      btn.replaceWith(el); fig.append(save);
    } catch (e) { btn.disabled = false; label.textContent = "Didn't load. Tap to try again"; }
  } }, /^data:image\/jpeg;/.test(f.thumb || "") && h("img", { src: f.thumb, alt: "" }), label);
  fig.append(btn); if (f.note) fig.append(h("figcaption", null, f.note));
  return fig;
}
function requestCard(r, owner, reload) {
  const st = STATES[r.status.state] ? r.status.state : "new";
  const card = h("article", { className: "req" }, h("div", { className: "top" }, h("span", null, (owner ? r.from + ", " : "") + day(r.at)), h("span", { className: "tag " + st }, STATES[st])),
    h("p", { className: "txt" }, r.text), r.due && h("p", null, "Needed by " + new Date(r.due + "T12:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })), r.files.map(media));
  if (!owner) { if (r.status.note) card.append(h("p", { className: "msg" }, h("b", null, cfg.to + ": "), r.status.note)); return card; }
  const note = h("input", { type: "text", value: r.status.note || "", id: "n" + r.id, placeholder: "On my way at 6" }), out = h("div", { role: "status" });
  const save = async (state) => {
    row.querySelectorAll("button").forEach((b) => { b.disabled = true; }); out.replaceChildren(h("p", { className: "msg" }, "Saving"));
    try { await commit("Update: " + STATES[state], [{ path: "requests/" + r.id + "/status.json", content: JSON.stringify({ state, note: note.value.trim(), at: Date.now() }) }]); reload(); }
    catch (e) { out.replaceChildren(h("p", { className: "msg bad" }, "Not saved. " + explain(e))); row.querySelectorAll("button").forEach((b) => { b.disabled = false; }); }
  };
  const row = h("div", { className: "row" }, st !== "doing" && h("button", { className: "btn sec", onclick: () => save("doing") }, st === "done" ? "Reopen" : "I'm on it"),
    st !== "done" && h("button", { className: "btn", onclick: () => save("done") }, "Mark done"), st !== "new" && h("button", { className: "btn sec", onclick: () => save(st) }, "Save reply"));
  card.append(h("label", { htmlFor: "n" + r.id }, "Reply to " + r.from + " ", h("span", { className: "opt" }, "(optional)")), note, row, out);
  return card;
}
async function listView(box, filter, owner) {
  const reload = () => listView(box, filter, owner);
  if (!box.childElementCount) box.replaceChildren(h("p", null, "Loading requests"));
  try {
    if (owner) await checkPrivate();
    const all = (await loadRequests()).filter(filter), open = all.filter((r) => r.status.state !== "done"), done = all.filter((r) => r.status.state === "done");
    if (!box.isConnected) return;
    box.replaceChildren(h("button", { className: "link", onclick: reload }, "Check for updates"), ...(all.length ? [] : [h("p", { className: "msg" }, owner ? "Nothing here yet. Requests appear as soon as they're sent." : "You haven't sent anything yet.")]),
      ...open.map((r) => requestCard(r, owner, reload)), done.length ? h("h2", null, "Done") : "", ...done.map((r) => requestCard(r, owner, reload)));
  } catch (e) { box.replaceChildren(h("p", { className: "msg bad" }, explain(e)), h("button", { className: "btn", onclick: reload }, "Try again")); }
}

/* ---------- owner ---------- */
function hubNav() { if (!document.querySelector('script[src="/nav.js"]')) document.body.append(h("script", { src: "/nav.js" })); }
function inboxView(tab) {
  document.title = "Favour inbox"; hubNav();
  const body = h("div");
  app.replaceChildren(h("h1", null, "Your requests"), h("div", { className: "tabs" }, [["in", "Inbox"], ["share", "Links"]].map(([k, l]) => h("button", { "aria-pressed": String(k === tab), onclick: () => inboxView(k) }, l))), body);
  if (tab === "in") return listView(body, () => true, true);
  const who = h("input", { type: "text", id: "who", value: "Sophie", maxLength: 40 }), out = h("div", { role: "status" });
  const give = async (url, title) => {
    try { if (navigator.share) { await navigator.share({ title, url }); return; } } catch (e) { if (e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); out.replaceChildren(h("p", { className: "msg" }, "Link copied.")); }
    catch { out.replaceChildren(h("p", { className: "msg" }, url)); }
  };
  body.append(h("label", { htmlFor: "who", style: "margin-top:0" }, "Who is the link for?"), who,
    h("button", { className: "btn", onclick: () => { const from = who.value.trim(); if (!from) return who.focus(); give(makeLink("s", { k: cfg.k, to: cfg.to, from }), "Ask " + cfg.to); } }, "Share their link"),
    h("p", { className: "msg" }, "Send it only to that person. Anyone who has the link can see and add requests."),
    h("h2", null, "Your inbox on another device"), h("p", null, "Open this link on your other phone or computer. Keep it to yourself."),
    h("button", { className: "btn sec", onclick: () => give(makeLink("i", { k: cfg.k, to: cfg.to }), "My inbox") }, "Share my inbox link"), out,
    h("h2", null, "Key"), h("button", { className: "link", onclick: () => setupView() }, "Replace the GitHub key"));
}
function setupView() {
  document.title = "Set up Favour"; hubNav();
  const make = "https://github.com/settings/personal-access-tokens/new?" + new URLSearchParams({ name: "Favour inbox", description: "Lets the Favour app save and read requests in favour-inbox", expires_in: "366", contents: "write" });
  const key = h("input", { type: "password", id: "key", autocomplete: "off", placeholder: "github_pat_…" }), out = h("div", { role: "status" });
  const btn = h("button", { className: "btn", type: "submit" }, "Connect");
  const bad = (m) => out.replaceChildren(h("p", { className: "msg bad" }, m));
  app.replaceChildren(h("h1", null, "Connect your inbox"), h("p", null, "Requests are kept in your private GitHub repo. This app needs a key that opens that repo and nothing else."),
    h("ol", null, h("li", null, h("a", { className: "link", href: make, target: "_blank", rel: "noopener" }, "Open the GitHub key page"), ". The name, expiry and permission should be filled in."),
      h("li", null, "Under Repository access, choose ", h("b", null, "Only select repositories"), " and pick ", h("code", null, "favour-inbox"), "."),
      h("li", null, "Check that Permissions lists ", h("b", null, "Contents: Read and write"), ", then generate the key and copy it."), h("li", null, "Paste it here.")),
    h("form", { onsubmit: async (e) => {
      e.preventDefault(); const k = key.value.trim();
      if (!k.startsWith("github_pat_")) return bad("That isn't the right kind of key. It should start with github_pat_.");
      const old = cfg; cfg = { mode: "i", k, to: "Mikey" }; btn.disabled = true; out.replaceChildren(h("p", { className: "msg" }, "Checking the key"));
      try {
        await checkPrivate();
        // This key goes inside a link, so refuse one that would open anything else.
        const others = (await call("GET", "https://api.github.com/user/repos?visibility=private&per_page=100")).filter((r) => r.full_name !== REPO);
        if (others.length) throw new Error("This key also opens your other private repos, so it isn't safe to share. Edit it on GitHub to select only favour-inbox, then connect again.");
        await call("POST", "/git/blobs", { content: "ok", encoding: "utf-8" });
        await store({ k, to: "Mikey" }); history.replaceState(null, "", location.pathname); inboxView("share");
      } catch (err) {
        cfg = old; btn.disabled = false;
        bad(err.status === 401 ? "GitHub doesn't recognise that key. Copy it again." : err.status === 404 ? "This key can't open favour-inbox. Select that repo on the key page." : err.status === 403 ? "This key can read but not save. Set Contents to Read and write." : err.status === 0 ? "There's no connection right now. Try again." : err.message);
      }
    } }, h("label", { htmlFor: "key" }, "GitHub key"), key, out, btn));
}

async function start() {
  const l = readLink();
  if (l) { cfg = l; if (l.mode === "s") return senderView("new"); store({ k: l.k, to: l.to }); return inboxView("in"); }
  if (location.hash.length > 1) return app.replaceChildren(h("h1", null, "This link is incomplete"), h("p", null, "Part of it was cut off. Open the original message and tap the whole link, or ask for it to be sent again."));
  const s = await store();
  if (s && s.k) { cfg = { mode: "i", ...s }; inboxView("in"); } else setupView();
}
addEventListener("hashchange", start);
start();
