// Content + images + basket. Published content lives in data/site.json.
// Host edits are kept on the host's device (localStorage + IndexedDB) until exported and published.
(function () {
  const KEY = "artshop.content", CART = "artshop.cart", PIN = "artshop.pin";
  let content = null, published = null;
  const urls = {}; // idb key -> object URL

  // ---- IndexedDB image store ----
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const q = indexedDB.open("artshop-images", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("img");
      q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
    });
    return dbp;
  }
  async function idb(mode, fn) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction("img", mode), s = t.objectStore("img"), q = fn(s); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); }
  const putImg = (k, blob) => idb("readwrite", s => s.put(blob, k));
  const getImg = (k) => idb("readonly", s => s.get(k));
  const delImg = (k) => idb("readwrite", s => s.delete(k));
  const allImgKeys = () => idb("readonly", s => s.getAllKeys());

  async function loadImageUrls(c) {
    const keys = new Set();
    const walk = (refs) => refs.forEach(r => { if (typeof r === "string" && r.startsWith("idb:")) keys.add(r.slice(4)); });
    c.artworks.forEach(a => walk(a.images || []));
    c.products.forEach(p => walk(p.images || []));
    walk([c.site.portrait]);
    for (const k of keys) if (!urls[k]) { try { const b = await getImg(k); if (b) urls[k] = URL.createObjectURL(b); } catch (e) {} }
  }

  function img(ref) {
    if (!ref) return ArtGen.url("gen:blooms:1");
    if (ref.startsWith("gen:")) return ArtGen.url(ref);
    if (ref.startsWith("idb:")) return urls[ref.slice(4)] || ArtGen.url("gen:mosaic:3");
    return ref;
  }

  // Shrink a photo to a web-friendly JPEG (max 1600px).
  async function compress(file, max = 1600, q = 0.85) {
    const bmp = await createImageBitmap(file).catch(() => null);
    let w, h, src = bmp;
    if (!bmp) { src = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); }); }
    w = src.width; h = src.height; const s = Math.min(1, max / Math.max(w, h));
    const c = document.createElement("canvas"); c.width = Math.round(w * s); c.height = Math.round(h * s);
    c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
    return new Promise(res => c.toBlob(res, "image/jpeg", q));
  }
  async function addPhoto(file) {
    const blob = await compress(file), k = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    await putImg(k, blob); urls[k] = URL.createObjectURL(blob); return "idb:" + k;
  }

  async function load() {
    try { published = await (await fetch("data/site.json", { cache: "no-cache" })).json(); }
    catch (e) { published = { site: {}, artworks: [], products: [] }; }
    const local = localStorage.getItem(KEY);
    content = local ? JSON.parse(local) : structuredClone(published);
    await loadImageUrls(content);
    return content;
  }
  function save() { content.updated = new Date().toISOString(); localStorage.setItem(KEY, JSON.stringify(content)); }
  const hasLocalEdits = () => !!localStorage.getItem(KEY);
  async function discardLocal() { localStorage.removeItem(KEY); content = structuredClone(published); }

  const blobToData = (b) => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
  // Export: one JSON file with every photo embedded, ready to publish as data/site.json.
  async function exportJSON() {
    const out = structuredClone(content), conv = async (ref) => {
      if (typeof ref === "string" && ref.startsWith("idb:")) { const b = await getImg(ref.slice(4)); return b ? blobToData(b) : ref; }
      return ref;
    };
    for (const a of out.artworks) a.images = await Promise.all((a.images || []).map(conv));
    for (const p of out.products) p.images = await Promise.all((p.images || []).map(conv));
    out.site.portrait = await conv(out.site.portrait);
    out.exported = new Date().toISOString();
    return JSON.stringify(out);
  }
  async function importJSON(text) {
    const data = JSON.parse(text);
    if (!data.site || !Array.isArray(data.artworks) || !Array.isArray(data.products)) throw new Error("Not a Deborah Abram Art file");
    // move embedded photos into IndexedDB so localStorage stays small
    const conv = async (ref) => {
      if (typeof ref === "string" && ref.startsWith("data:image/") && !ref.startsWith("data:image/svg")) {
        const b = await (await fetch(ref)).blob(), k = "p" + Math.random().toString(36).slice(2, 10);
        await putImg(k, b); urls[k] = URL.createObjectURL(b); return "idb:" + k;
      }
      return ref;
    };
    for (const a of data.artworks) a.images = await Promise.all((a.images || []).map(conv));
    for (const p of data.products) p.images = await Promise.all((p.images || []).map(conv));
    data.site.portrait = await conv(data.site.portrait);
    content = data; save();
  }
  async function cleanupImages() {
    const used = new Set(); const w = (r) => typeof r === "string" && r.startsWith("idb:") && used.add(r.slice(4));
    content.artworks.forEach(a => (a.images || []).forEach(w)); content.products.forEach(p => (p.images || []).forEach(w)); w(content.site.portrait);
    for (const k of await allImgKeys()) if (!used.has(k)) await delImg(k);
  }

  // ---- basket ----
  const cart = () => JSON.parse(localStorage.getItem(CART) || "[]");
  const setCart = (c) => { localStorage.setItem(CART, JSON.stringify(c)); document.dispatchEvent(new Event("cart")); };
  function addToCart(pid, opts, qty) {
    const c = cart(), key = pid + "|" + JSON.stringify(opts || {}), ex = c.find(l => l.key === key);
    if (ex) ex.qty += qty; else c.push({ key, pid, opts: opts || {}, qty });
    setCart(c);
  }

  // ---- money ----
  function money(n) {
    const cur = (content && content.site.currency) || "GBP";
    try { return new Intl.NumberFormat(undefined, { style: "currency", currency: cur }).format(n); } catch (e) { return n.toFixed(2); }
  }
  // option values look like "A3 (+15)" -> extra 15
  const optExtra = (v) => { const m = /\(\+\s*([\d.]+)\)\s*$/.exec(v || ""); return m ? +m[1] : 0; };
  const optLabel = (v) => (v || "").replace(/\s*\(\+\s*[\d.]+\)\s*$/, "");
  function unitPrice(p, opts) { let t = +p.price || 0; for (const o of p.options || []) t += optExtra(opts && opts[o.name]); return t; }

  // PIN (a light lock so visitors don't wander into Host mode; not real security on a public site)
  async function hash(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("artshop:" + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
  const hasPin = () => !!localStorage.getItem(PIN);
  async function setPin(p) { localStorage.setItem(PIN, await hash(p)); }
  async function checkPin(p) { return localStorage.getItem(PIN) === await hash(p); }

  const uid = (p) => p + Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 5);

  window.Store = {
    load, save, get: () => content, published: () => published, hasLocalEdits, discardLocal, exportJSON, importJSON, cleanupImages,
    img, addPhoto, cart, setCart, addToCart, money, unitPrice, optLabel, optExtra, hasPin, setPin, checkPin, uid,
  };
})();
