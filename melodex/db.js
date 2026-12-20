"use strict";
// Tiny IndexedDB wrapper for Melodex ideas (audio is too big for localStorage).
const DB = (() => {
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => { const r = indexedDB.open("melodex", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("ideas", { keyPath: "id" });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    return dbp;
  }
  async function tx(mode, fn) { const db = await open(); return new Promise((res, rej) => { const t = db.transaction("ideas", mode), st = t.objectStore("ideas"); const out = fn(st); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }); }
  return {
    all: () => tx("readonly", (s) => s.getAll()),
    put: (idea) => tx("readwrite", (s) => s.put(idea)),
    del: (id) => tx("readwrite", (s) => s.delete(id)),
  };
})();
