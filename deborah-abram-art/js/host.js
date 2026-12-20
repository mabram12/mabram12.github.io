// Host mode: the artist adds artwork, products and her details here.
(function () {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => App.esc(s);
  let unlocked = sessionStorage.getItem("artshop.unlocked") === "1", tab = "art";

  function gate(view, setTab) {
    const first = !Store.hasPin();
    view.innerHTML = `<div class="panel" style="max-width:440px;margin:30px auto;text-align:center;border-top:8px solid var(--purple)">
      <h1><span class="grad">Host studio</span></h1>
      <p>${first ? "Choose a PIN to keep visitors out of the studio on this device." : "Enter your PIN to manage the gallery and shop."}</p>
      <form class="f" id="pinF"><input id="pin" type="password" inputmode="numeric" placeholder="PIN" required minlength="4" autocomplete="${first ? "new-password" : "current-password"}">
      ${first ? `<input id="pin2" type="password" inputmode="numeric" placeholder="PIN again" required minlength="4" autocomplete="new-password">` : ""}
      <button class="btn purple">${first ? "Set PIN and open" : "Open studio"}</button></form></div>`;
    $("#pinF").onsubmit = async (e) => {
      e.preventDefault(); const p = $("#pin").value;
      if (first) { if (p !== $("#pin2").value) return App.toast("The PINs don't match"); await Store.setPin(p); }
      else if (!(await Store.checkPin(p))) return App.toast("Wrong PIN");
      unlocked = true; sessionStorage.setItem("artshop.unlocked", "1"); render(view, setTab);
    };
  }

  function render(view, setTab) {
    setTab("");
    if (!unlocked) return gate(view, setTab);
    const C = Store.get();
    view.innerHTML = `<h1><span class="grad">Host studio</span></h1>
      ${Store.hasLocalEdits() ? `<p class="note">You have changes saved on this device. Visitors see them once you publish (Publish tab).</p>` : ""}
      <div class="htabs">${[["art", "🖼️ Artwork", "pink"], ["prod", "🛍️ Products", "teal"], ["site", "✏️ My details", "orange"], ["pub", "🚀 Publish", "purple"]]
        .map(([k, l, c]) => `<button class="chip ${tab === k ? "on" : ""}" style="--c:var(--${c})" data-t="${k}">${l}</button>`).join("")}</div><div id="hb"></div>`;
    $$("[data-t]", view).forEach(b => b.onclick = () => { tab = b.dataset.t; render(view, setTab); });
    const hb = $("#hb");
    ({ art: artTab, prod: prodTab, site: siteTab, pub: pubTab })[tab](hb, C, () => render(view, setTab));
  }

  function listItem(x, i, n, kind) {
    return `<div class="hostItem"><img src="${Store.img((x.images || [])[0])}" alt="">
      <div><b>${esc(x.title || "Untitled")}</b> ${x.hidden ? '<span class="badge sold">Hidden</span>' : ""} ${(x.images || []).some(r => String(r).startsWith("gen:")) ? '<span class="badge sample">Sample</span>' : ""}
      <div class="muted small">${kind === "art" ? esc([x.collection, x.medium, x.sold ? "Sold" : ""].filter(Boolean).join(" · ")) : esc([x.type, Store.money(+x.price || 0), x.stock !== "" && x.stock != null ? x.stock + " in stock" : ""].filter(Boolean).join(" · "))}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        <button class="btn sm ghost" data-up="${i}" ${i ? "" : "disabled"} aria-label="Move up">↑</button><button class="btn sm ghost" data-dn="${i}" ${i < n - 1 ? "" : "disabled"} aria-label="Move down">↓</button>
        <button class="btn sm" data-ed="${i}">Edit</button></div></div>`;
  }
  function wireList(hb, arr, edit, redo) {
    $$("[data-up]", hb).forEach(b => b.onclick = () => { const i = +b.dataset.up; [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; Store.save(); redo(); });
    $$("[data-dn]", hb).forEach(b => b.onclick = () => { const i = +b.dataset.dn; [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; Store.save(); redo(); });
    $$("[data-ed]", hb).forEach(b => b.onclick = () => edit(arr[+b.dataset.ed]));
  }

  function artTab(hb, C, redo) {
    hb.innerHTML = `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px"><button class="btn" id="addA">＋ Add artwork</button>
      ${C.artworks.some(a => (a.images || []).some(r => String(r).startsWith("gen:"))) ? `<button class="btn ghost" id="clr">Remove all sample items</button>` : ""}</div>
      <div class="hostGrid">${C.artworks.map((a, i) => listItem(a, i, C.artworks.length, "art")).join("") || '<p class="muted">No artwork yet.</p>'}</div>`;
    $("#addA").onclick = () => artEditor(null, redo);
    if ($("#clr")) $("#clr").onclick = () => clearSamples(redo);
    wireList(hb, C.artworks, (a) => artEditor(a, redo), redo);
  }
  function prodTab(hb, C, redo) {
    hb.innerHTML = `<button class="btn teal" id="addP" style="margin-bottom:14px">＋ Add product</button>
      <div class="hostGrid">${C.products.map((p, i) => listItem(p, i, C.products.length, "prod")).join("") || '<p class="muted">No products yet.</p>'}</div>`;
    $("#addP").onclick = () => prodEditor(null, redo);
    wireList(hb, C.products, (p) => prodEditor(p, redo), redo);
  }
  function clearSamples(redo) {
    if (!confirm("Remove every sample artwork and product? Your own photos stay.")) return;
    const C = Store.get(), gen = (x) => (x.images || []).some(r => String(r).startsWith("gen:"));
    C.artworks = C.artworks.filter(a => !gen(a)); C.products = C.products.filter(p => !gen(p)); Store.save(); redo(); App.toast("Samples removed");
  }

  // ---- photo picker shared by editors ----
  function photoField(images) {
    const box = document.createElement("div");
    const draw = () => {
      box.innerHTML = `<label style="font-weight:800;font-size:14px">Photos <span class="muted small">(first one is the cover)</span></label>
        <div class="imgPick">${images.map((r, i) => `<div class="im"><img src="${Store.img(r)}" alt=""><button type="button" data-x="${i}" aria-label="Remove photo">✕</button></div>`).join("")}
        <label class="btn sm orange" style="align-self:center">＋ Photo<input type="file" accept="image/*" multiple hidden></label></div>`;
      $$("[data-x]", box).forEach(b => b.onclick = () => { images.splice(+b.dataset.x, 1); draw(); });
      $("input[type=file]", box).onchange = async (e) => {
        for (const f of e.target.files) { try { images.push(await Store.addPhoto(f)); } catch (err) { App.toast("Couldn't read that photo"); } }
        draw();
      };
    };
    draw(); return box;
  }
  function dialog(html) {
    const d = document.createElement("div"); d.className = "dlg"; d.innerHTML = `<div class="panel">${html}</div>`; document.body.appendChild(d);
    d.onclick = (e) => { if (e.target === d) d.remove(); }; return d;
  }
  const v = (d, n) => $(`[name=${n}]`, d).value.trim(), ck = (d, n) => $(`[name=${n}]`, d).checked;

  function artEditor(a, redo) {
    const C = Store.get(), isNew = !a; a = a || { id: Store.uid("a"), images: [] };
    const images = [...(a.images || [])], cols = [...new Set(C.artworks.map(x => x.collection).filter(Boolean))];
    const d = dialog(`<h2>${isNew ? "Add artwork" : "Edit artwork"}</h2><form class="f" id="ef"><div id="ph"></div>
      <label>Title<input name="title" required value="${esc(a.title || "")}"></label>
      <div class="two"><label>Collection<input name="collection" list="cols" value="${esc(a.collection || "")}" placeholder="e.g. Florals"></label><label>Year<input name="year" value="${esc(a.year || new Date().getFullYear())}"></label></div>
      <datalist id="cols">${cols.map(c => `<option value="${esc(c)}">`).join("")}</datalist>
      <div class="two"><label>Medium<input name="medium" value="${esc(a.medium || "")}" placeholder="Acrylic on canvas"></label><label>Size<input name="size" value="${esc(a.size || "")}" placeholder="40 × 50 cm"></label></div>
      <label>The story behind it<textarea name="story" rows="4">${esc(a.story || "")}</textarea></label>
      <label class="checkRow"><input type="checkbox" name="featured" ${a.featured ? "checked" : ""}> Feature on the home page</label>
      <label class="checkRow"><input type="checkbox" name="sold" ${a.sold ? "checked" : ""}> Original is sold</label>
      <label class="checkRow"><input type="checkbox" name="hidden" ${a.hidden ? "checked" : ""}> Hide from visitors</label>
      ${isNew || !C.products.some(p => p.artworkId === a.id) ? `<label class="checkRow"><input type="checkbox" name="sell"> Also sell this in the shop (price:<input name="sellPrice" type="number" min="0" step="0.01" style="width:110px" placeholder="0.00">)</label>` : ""}
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn">Save</button><button type="button" class="btn ghost" id="cx">Cancel</button>${isNew ? "" : `<button type="button" class="btn danger" id="del" style="margin-left:auto">Delete</button>`}</div></form>`);
    $("#ph", d).appendChild(photoField(images));
    $("#cx", d).onclick = () => d.remove();
    if ($("#del", d)) $("#del", d).onclick = () => { if (!confirm("Delete “" + a.title + "”?")) return; C.artworks = C.artworks.filter(x => x.id !== a.id); C.products.forEach(p => { if (p.artworkId === a.id) p.artworkId = ""; }); Store.save(); Store.cleanupImages(); d.remove(); redo(); };
    $("#ef", d).onsubmit = (e) => {
      e.preventDefault();
      if (!images.length) return App.toast("Add at least one photo");
      Object.assign(a, { title: v(d, "title"), collection: v(d, "collection"), year: v(d, "year"), medium: v(d, "medium"), size: v(d, "size"), story: v(d, "story"), featured: ck(d, "featured"), sold: ck(d, "sold"), hidden: ck(d, "hidden"), images });
      if (isNew) C.artworks.unshift(a);
      if ($("[name=sell]", d) && ck(d, "sell")) C.products.unshift({ id: Store.uid("p"), title: a.title, type: "Original", price: +v(d, "sellPrice") || 0, stock: 1, images: [...images], artworkId: a.id, short: [a.medium, a.size].filter(Boolean).join(" · "), description: a.story, options: [], details: [a.medium && "Medium: " + a.medium, a.size && "Size: " + a.size, "Signed by the artist"].filter(Boolean).join("\n") });
      Store.save(); d.remove(); redo(); App.toast("Saved ✨");
    };
  }

  function prodEditor(p, redo) {
    const C = Store.get(), isNew = !p; p = p || { id: Store.uid("p"), images: [], options: [], stock: "" };
    const images = [...(p.images || [])];
    const optText = (p.options || []).map(o => o.name + ": " + o.values.join(", ")).join("\n");
    const d = dialog(`<h2>${isNew ? "Add product" : "Edit product"}</h2><form class="f" id="pf"><div id="ph"></div>
      <label>Name<input name="title" required value="${esc(p.title || "")}"></label>
      <div class="two"><label>Type<input name="type" list="types" value="${esc(p.type || "")}" placeholder="Print"></label><label>Price (${esc(C.site.currency || "GBP")})<input name="price" type="number" min="0" step="0.01" value="${esc(p.price ?? "")}"></label></div>
      <datalist id="types"><option value="Original"><option value="Print"><option value="Card"><option value="Gift"><option value="Workshop"></datalist>
      <label>One-line summary<input name="short" value="${esc(p.short || "")}" placeholder="Giclée print on cotton rag"></label>
      <label>Description<textarea name="description" rows="4">${esc(p.description || "")}</textarea></label>
      <label>Choices <span class="muted small">one per line, add “(+amount)” for extra cost, e.g. <i>Size: A4, A3 (+15), A2 (+30)</i></span><textarea name="options" rows="3">${esc(optText)}</textarea></label>
      <div class="two"><label>Stock <span class="muted small">(blank = unlimited)</span><input name="stock" type="number" min="0" value="${esc(p.stock ?? "")}"></label>
        <label>Linked artwork<select name="artworkId"><option value="">None</option>${C.artworks.map(a => `<option value="${a.id}" ${a.id === p.artworkId ? "selected" : ""}>${esc(a.title)}</option>`).join("")}</select></label></div>
      <label>Details <span class="muted small">one per line, “Label: value”</span><textarea name="details" rows="3">${esc(p.details || "")}</textarea></label>
      <label>Payment link (optional) <span class="muted small">a Stripe, PayPal or Etsy link for this item</span><input name="buyLink" type="url" value="${esc(p.buyLink || "")}" placeholder="https://buy.stripe.com/…"></label>
      <label class="checkRow"><input type="checkbox" name="enquire" ${p.enquire ? "checked" : ""}> Buyers message me to order (no basket)</label>
      <label class="checkRow"><input type="checkbox" name="comingSoon" ${p.comingSoon ? "checked" : ""}> Coming soon (waiting list)</label>
      <label class="checkRow"><input type="checkbox" name="hidden" ${p.hidden ? "checked" : ""}> Hide from visitors</label>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn teal">Save</button><button type="button" class="btn ghost" id="cx">Cancel</button>${isNew ? "" : `<button type="button" class="btn danger" id="del" style="margin-left:auto">Delete</button>`}</div></form>`);
    $("#ph", d).appendChild(photoField(images));
    $("#cx", d).onclick = () => d.remove();
    if ($("#del", d)) $("#del", d).onclick = () => { if (!confirm("Delete “" + p.title + "”?")) return; C.products = C.products.filter(x => x.id !== p.id); Store.save(); Store.cleanupImages(); d.remove(); redo(); };
    $("#pf", d).onsubmit = (e) => {
      e.preventDefault();
      if (!images.length) return App.toast("Add at least one photo");
      const options = v(d, "options").split("\n").map(l => l.trim()).filter(l => l.includes(":")).map(l => { const i = l.indexOf(":"); return { name: l.slice(0, i).trim(), values: l.slice(i + 1).split(",").map(s => s.trim()).filter(Boolean) }; }).filter(o => o.name && o.values.length);
      const st = v(d, "stock");
      Object.assign(p, { title: v(d, "title"), type: v(d, "type"), price: +v(d, "price") || 0, short: v(d, "short"), description: v(d, "description"), options, stock: st === "" ? "" : +st, artworkId: v(d, "artworkId"), details: v(d, "details"), buyLink: v(d, "buyLink"), enquire: ck(d, "enquire"), comingSoon: ck(d, "comingSoon"), hidden: ck(d, "hidden"), images });
      if (isNew) C.products.unshift(p);
      Store.save(); d.remove(); redo(); App.toast("Saved ✨");
    };
  }

  function siteTab(hb, C, redo) {
    const s = C.site, portrait = s.portrait ? [s.portrait] : [];
    const F = (n, l, ph = "", t = "text") => `<label>${l}<input name="${n}" type="${t}" value="${esc(s[n] ?? "")}" placeholder="${esc(ph)}"></label>`;
    const L = (n, l) => `<label>${l}<textarea name="${n}" rows="3" data-list>${esc((s[n] || []).map(x => x.title + ": " + x.text).join("\n"))}</textarea></label>`;
    const T = (n, l, r = 4) => `<label>${l}<textarea name="${n}" rows="${r}">${esc(s[n] || "")}</textarea></label>`;
    hb.innerHTML = `<form class="f panel" id="sf">
      <div id="pp"></div>
      <div class="two">${F("name", "Site name")}${F("artist", "Your name")}</div>
      <div class="two">${F("headlineHand", "Handwritten line above the headline")}${F("headline", "Home page headline")}</div>
      <div class="two">${F("kicker", "Little label above the headline")}${F("easelTag", "Sticker on the home painting")}</div>
      ${T("quote", "Quote on the home page", 2)}${T("eventsIntro", "Live events intro", 3)}${T("eventsNote", "Note beside the event form", 2)}
      ${L("steps", "How it works (one step per line, “Title: text”)")}${L("promises", "Promises row (one per line, “Title: text”)")}
      ${T("tagline", "Home page intro", 2)}${T("bio", "About me", 6)}${T("commissions", "Commissions", 3)}
      <p class="muted small">Orders are sent to your email. Without one, buyers are asked to message you on Instagram instead.</p>
      <div class="two">${F("email", "Email for orders", "you@example.com", "email")}${F("instagram", "Instagram handle", "deborahabramart")}</div>
      <div class="two">${F("paypal", "PayPal.me name (optional)", "yourname")}<label>Currency<select name="currency">${["GBP", "EUR", "USD", "AUD", "CAD", "NZD"].map(c => `<option ${c === (s.currency || "GBP") ? "selected" : ""}>${c}</option>`).join("")}</select></label></div>
      <div class="two">${F("shippingFee", "Postage per order", "4.50", "number")}${F("freeShippingOver", "Free postage over (optional)", "60", "number")}</div>
      ${F("shipping", "Postage note on product pages", "Posted within 3 working days, tracked")}${T("shopIntro", "Shop intro", 2)}
      <button class="btn orange">Save my details</button></form>`;
    $("#pp", hb).appendChild(photoField(portrait));
    $("label", $("#pp", hb)).firstChild.textContent = "Portrait photo ";
    $("#sf").onsubmit = (e) => {
      e.preventDefault();
      for (const el of $$("input[name],textarea[name],select[name]", $("#sf"))) s[el.name] = el.hasAttribute("data-list") ? el.value.split("\n").filter(l => l.includes(":")).map(l => ({ title: l.slice(0, l.indexOf(":")).trim(), text: l.slice(l.indexOf(":") + 1).trim() })) : el.type === "number" ? (el.value === "" ? "" : +el.value) : el.value.trim();
      s.portrait = portrait[portrait.length - 1] || ""; Store.save(); App.toast("Saved ✨"); redo();
    };
  }

  function pubTab(hb, C, redo) {
    hb.innerHTML = `<div class="panel" style="border-top:8px solid var(--purple)">
      <h2>Publish your changes</h2>
      <p>Your edits are saved on <b>this device</b> straight away, so you can see them here. To show them to every visitor:</p>
      <ol><li>Tap <b>Download site file</b>. It holds all your photos and words in one file.</li>
      <li>Send that file to whoever looks after the website (it replaces <code>data/site.json</code>), and it goes live for everyone.</li></ol>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0"><button class="btn purple" id="exp">⬇️ Download site file</button>
        <label class="btn ghost">⬆️ Load a site file<input type="file" accept="application/json,.json" id="imp" hidden></label></div>
      <p class="muted small">Loading a site file lets you carry on editing on another phone or computer.</p>
      ${Store.hasLocalEdits() ? `<hr style="border:0;border-top:2px dashed #eee;margin:18px 0"><p class="muted">Want to start again from the live site?</p><button class="btn danger sm" id="disc">Throw away my unpublished changes</button>` : ""}
      <hr style="border:0;border-top:2px dashed #eee;margin:18px 0"><button class="btn ghost sm" id="lock">Lock the studio</button></div>`;
    $("#exp").onclick = async () => {
      const blob = new Blob([await Store.exportJSON()], { type: "application/json" }), a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "site.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      App.toast("Site file downloaded");
    };
    $("#imp").onchange = async (e) => { try { await Store.importJSON(await e.target.files[0].text()); App.toast("Site file loaded"); redo(); } catch (err) { App.toast(err.message); } };
    if ($("#disc")) $("#disc").onclick = async () => { if (!confirm("Throw away every change you haven't published?")) return; await Store.discardLocal(); App.toast("Back to the live site"); redo(); };
    $("#lock").onclick = () => { unlocked = false; sessionStorage.removeItem("artshop.unlocked"); location.hash = "#/"; };
  }

  window.Host = { view: render };
})();
