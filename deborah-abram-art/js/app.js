(function () {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const para = (s) => esc(s).split(/\n{2,}/).map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  const COLS = ["var(--pink)", "var(--orange)", "var(--teal)", "var(--purple)", "var(--blue)", "var(--lime)"];
  const col = (i) => COLS[((i % COLS.length) + COLS.length) % COLS.length];
  const view = $("#view");
  let C; // content
  const S = () => C.site;
  const visibleArt = () => C.artworks.filter(a => !a.hidden);
  const visibleProducts = () => C.products.filter(p => !p.hidden);
  const firstImg = (x) => Store.img((x.images || [])[0]);
  const isSample = (x) => (x.images || []).some(r => String(r).startsWith("gen:"));
  const productFor = (a) => C.products.find(p => p.artworkId === a.id && !p.hidden);
  const soldOut = (p) => p.stock !== "" && p.stock != null && +p.stock <= 0;

  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2200); }
  window.App = { toast, esc, render: () => route(), col };

  function chrome() {
    const s = S();
    document.title = s.name || "Deborah Abram Art";
    $("#brandName").textContent = s.name; $("#footCopy").textContent = s.artist || s.name;
    $("#footLinks").innerHTML = [esc(s.name), s.instagram && `<a target="_blank" rel="noopener" href="https://www.instagram.com/${esc(s.instagram.replace(/^@/, ""))}/">Instagram</a>`, s.email && `<a href="mailto:${esc(s.email)}">Email</a>`].filter(Boolean).join(" · ");
    updateCartCount();
  }
  function updateCartCount() { const n = Store.cart().reduce((t, l) => t + l.qty, 0), el = $("#cartCount"); el.textContent = n; el.hidden = !n; }
  document.addEventListener("cart", updateCartCount);

  function setTab(t) { $$("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === t)); }

  // ---------- cards ----------
  function artCard(a, i) {
    const p = productFor(a);
    return `<figure class="art" style="--c:${col(i)}" data-go="#/art/${a.id}">
      <img src="${firstImg(a)}" alt="${esc(a.title)}" loading="lazy">
      <figcaption class="cap"><b>${esc(a.title)}</b><span class="muted small">${esc([a.medium, a.year].filter(Boolean).join(" · "))}</span>
      ${a.sold ? ` <span class="badge sold">Sold</span>` : p ? ` <span class="badge" style="--c:${col(i + 2)}">${esc(Store.money(Store.unitPrice(p, {})))}</span>` : ""}
      ${isSample(a) ? ` <span class="badge sample">Sample</span>` : ""}</figcaption></figure>`;
  }
  function prodCard(p, i) {
    const so = soldOut(p);
    return `<a class="prod" href="#/product/${p.id}" style="--c:${col(i)}">
      <div class="pic"><img src="${firstImg(p)}" alt="${esc(p.title)}" loading="lazy"></div>
      ${so ? `<span class="badge sold">Sold out</span>` : p.type ? `<span class="badge" style="--c:${col(i + 3)}">${esc(p.type)}</span>` : ""}
      <div class="info"><b>${esc(p.title)}</b><span class="muted small">${esc(p.short || "")}</span><span class="price">${(p.options || []).some(o => o.values.some(v => Store.optExtra(v))) ? "from " : ""}${esc(Store.money(+p.price || 0))}</span></div></a>`;
  }

  // ---------- views ----------
  function home() {
    setTab("home");
    const s = S(), art = visibleArt(), feat = (art.filter(a => a.featured).concat(art)).slice(0, 3), prods = visibleProducts().filter(p => !soldOut(p)).slice(0, 4);
    view.innerHTML = `
      <section class="hero">
        <div>
          <span class="badge" style="--c:var(--teal)">${esc(s.kicker || "Original art · prints · gifts")}</span>
          <h1><span class="grad">${esc(s.headline || s.name)}</span></h1>
          <p class="lead">${esc(s.tagline || "")}</p>
          <div class="ctas"><a class="btn" href="#/gallery">See the gallery</a><a class="btn teal" href="#/shop">Visit the shop</a></div>
        </div>
        <div class="heroArt">${feat.map((a, i) => `<a class="tile t${i + 1}" href="#/art/${a.id}"><img src="${firstImg(a)}" alt="${esc(a.title)}"></a>`).join("")}</div>
      </section>
      ${prods.length ? `<section class="section"><div class="sectionHead"><h2>Fresh in the shop</h2><a class="btn sm ghost" href="#/shop">Shop all ›</a></div><div class="grid">${prods.map(prodCard).join("")}</div></section>` : ""}
      <section class="section"><div class="sectionHead"><h2>From the studio</h2><a class="btn sm ghost" href="#/gallery">Full gallery ›</a></div>
        <div class="strip">${art.slice(0, 12).map(a => `<a href="#/art/${a.id}"><img src="${firstImg(a)}" alt="${esc(a.title)}" loading="lazy"></a>`).join("")}</div></section>
      <section class="section promise">
        <div style="background:var(--pink)"><b>🎨 Made by hand</b>${esc(s.promise1 || "Every original is painted by hand in the studio.")}</div>
        <div style="background:var(--orange)"><b>✍️ Signed</b>${esc(s.promise2 || "Originals and prints are signed by the artist.")}</div>
        <div style="background:var(--teal)"><b>📦 Packed with care</b>${esc(s.promise3 || "Wrapped safely and posted with tracking.")}</div>
        <div style="background:var(--purple)"><b>💌 Commissions</b>${esc(s.promise4 || "Want something special? Get in touch.")}</div>
      </section>
      ${s.instagram ? `<section class="section panel" style="text-align:center"><h2>Follow along</h2><p class="muted">New work, works in progress and studio days on Instagram.</p><a class="btn purple" target="_blank" rel="noopener" href="https://www.instagram.com/${esc(s.instagram.replace(/^@/, ""))}/">@${esc(s.instagram.replace(/^@/, ""))}</a></section>` : ""}`;
  }

  let galFilter = "All";
  function gallery() {
    setTab("gallery");
    const art = visibleArt(), cols = ["All", ...new Set(art.map(a => a.collection).filter(Boolean))];
    if (!cols.includes(galFilter)) galFilter = "All";
    const list = galFilter === "All" ? art : art.filter(a => a.collection === galFilter);
    view.innerHTML = `<h1><span class="grad">Gallery</span></h1>
      <div class="chips">${cols.map((c, i) => `<button class="chip ${c === galFilter ? "on" : ""}" style="--c:${col(i)}" data-f="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      ${list.length ? `<div class="masonry">${list.map(artCard).join("")}</div>` : `<div class="empty"><h2>No artwork yet</h2><p class="muted">Check back soon.</p></div>`}`;
    $$(".chip", view).forEach(b => b.onclick = () => { galFilter = b.dataset.f; gallery(); });
  }

  function artDetail(id) {
    setTab("gallery");
    const art = visibleArt(), i = art.findIndex(a => a.id === id), a = art[i];
    if (!a) return notFound();
    const p = productFor(a), prev = art[(i - 1 + art.length) % art.length], next = art[(i + 1) % art.length], s = S();
    const ask = s.email ? `mailto:${s.email}?subject=${encodeURIComponent("About “" + a.title + "”")}&body=${encodeURIComponent("Hi " + (s.artist || "") + ",\n\nI'd love to know more about “" + a.title + "”.\n\n")}` : "#/about";
    view.innerHTML = `<p><a href="#/gallery">‹ Gallery</a></p>
      <div class="detail">
        <div><div class="main"><img id="big" src="${firstImg(a)}" alt="${esc(a.title)}"></div>
          ${(a.images || []).length > 1 ? `<div class="thumbs">${a.images.map((r, k) => `<img src="${Store.img(r)}" data-k="${k}" class="${k ? "" : "on"}" alt="">`).join("")}</div>` : ""}</div>
        <div>
          ${a.collection ? `<span class="badge" style="--c:${col(i)}">${esc(a.collection)}</span>` : ""} ${a.sold ? `<span class="badge sold">Original sold</span>` : ""} ${isSample(a) ? `<span class="badge sample">Sample artwork</span>` : ""}
          <h1 style="font-size:clamp(30px,4.6vw,48px)">${esc(a.title)}</h1>
          <dl class="facts">${a.medium ? `<dt>Medium</dt><dd>${esc(a.medium)}</dd>` : ""}${a.size ? `<dt>Size</dt><dd>${esc(a.size)}</dd>` : ""}${a.year ? `<dt>Year</dt><dd>${esc(a.year)}</dd>` : ""}</dl>
          ${a.story ? `<div>${para(a.story)}</div>` : ""}
          <div class="ctas" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
            ${p ? `<a class="btn teal" href="#/product/${p.id}">${soldOut(p) ? "See in shop" : "Buy · " + esc(Store.money(Store.unitPrice(p, {})))}</a>` : ""}
            <a class="btn ghost" href="${ask}">${a.sold ? "Ask about a print or commission" : "Enquire about this piece"}</a>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:26px"><a href="#/art/${prev.id}">‹ ${esc(prev.title)}</a><a href="#/art/${next.id}">${esc(next.title)} ›</a></div>
        </div>
      </div>`;
    const imgs = (a.images || []).map(Store.img);
    $("#big").onclick = () => lightbox(imgs.map(src => ({ src, cap: a.title })), +($(".thumbs img.on") || { dataset: { k: 0 } }).dataset.k);
    $$(".thumbs img", view).forEach(t => t.onclick = () => { $("#big").src = t.src; $$(".thumbs img", view).forEach(x => x.classList.toggle("on", x === t)); });
  }

  let shopFilter = "All";
  function shop() {
    setTab("shop");
    const prods = visibleProducts(), types = ["All", ...new Set(prods.map(p => p.type).filter(Boolean))];
    if (!types.includes(shopFilter)) shopFilter = "All";
    const list = shopFilter === "All" ? prods : prods.filter(p => p.type === shopFilter);
    list.sort((x, y) => soldOut(x) - soldOut(y));
    view.innerHTML = `<h1><span class="grad">Shop</span></h1><p class="muted">${esc(S().shopIntro || "")}</p>
      <div class="chips">${types.map((c, i) => `<button class="chip ${c === shopFilter ? "on" : ""}" style="--c:${col(i + 2)}" data-f="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      ${list.length ? `<div class="grid">${list.map(prodCard).join("")}</div>` : `<div class="empty"><h2>The shop is restocking</h2><p class="muted">New pieces are on their way.</p></div>`}`;
    $$(".chip", view).forEach(b => b.onclick = () => { shopFilter = b.dataset.f; shop(); });
  }

  function product(id) {
    setTab("shop");
    const p = visibleProducts().find(x => x.id === id);
    if (!p) return notFound();
    const art = C.artworks.find(a => a.id === p.artworkId && !a.hidden), so = soldOut(p);
    const opts = {}; (p.options || []).forEach(o => (opts[o.name] = o.values[0]));
    let qty = 1;
    const maxQ = p.stock === "" || p.stock == null ? 99 : Math.max(0, +p.stock);
    view.innerHTML = `<p><a href="#/shop">‹ Shop</a></p>
      <div class="detail">
        <div><div class="main"><img id="big" src="${firstImg(p)}" alt="${esc(p.title)}"></div>
          ${(p.images || []).length > 1 ? `<div class="thumbs">${p.images.map((r, k) => `<img src="${Store.img(r)}" class="${k ? "" : "on"}" alt="">`).join("")}</div>` : ""}</div>
        <div>
          ${p.type ? `<span class="badge" style="--c:var(--purple)">${esc(p.type)}</span>` : ""} ${isSample(p) ? `<span class="badge sample">Sample listing</span>` : ""}
          <h1 style="font-size:clamp(30px,4.6vw,46px)">${esc(p.title)}</h1>
          <div class="price" id="price" style="font-size:30px"></div>
          ${p.description ? `<div>${para(p.description)}</div>` : ""}
          <div class="opts">${(p.options || []).map(o => `<label>${esc(o.name)}<div class="seg" data-o="${esc(o.name)}">${o.values.map((v, k) => `<button type="button" class="${k ? "" : "on"}" data-v="${esc(v)}">${esc(Store.optLabel(v))}${Store.optExtra(v) ? ` <small>+${esc(Store.money(Store.optExtra(v)))}</small>` : ""}</button>`).join("")}</div></label>`).join("")}
            ${so ? "" : `<label>Quantity<div><span class="qty"><button type="button" id="qm">−</button><span id="qv">1</span><button type="button" id="qp">+</button></span></div></label>`}</div>
          ${so ? `<p class="note">This one has sold out. ${S().email ? `<a href="mailto:${esc(S().email)}?subject=${encodeURIComponent("Waiting list: " + p.title)}">Ask to be told if it comes back</a>.` : ""}</p>`
               : `<button class="btn" id="add">Add to basket 🧺</button>`}
          <dl class="facts">${p.details ? p.details.split("\n").filter(Boolean).map(l => { const [k, ...v] = l.split(":"); return v.length ? `<dt>${esc(k)}</dt><dd>${esc(v.join(":").trim())}</dd>` : `<dt>•</dt><dd>${esc(l)}</dd>`; }).join("") : ""}
            ${p.stock !== "" && p.stock != null && !so && +p.stock <= 3 ? `<dt>Stock</dt><dd>Only ${+p.stock} left</dd>` : ""}</dl>
          ${S().shipping ? `<p class="muted small">📦 ${esc(S().shipping)}</p>` : ""}
          ${art ? `<p><a href="#/art/${art.id}">See “${esc(art.title)}” in the gallery ›</a></p>` : ""}
        </div>
      </div>`;
    const upd = () => { $("#price").textContent = Store.money(Store.unitPrice(p, opts) * (so ? 1 : qty)); if ($("#qv")) $("#qv").textContent = qty; };
    upd();
    $$(".seg", view).forEach(seg => $$("button", seg).forEach(b => b.onclick = () => { opts[seg.dataset.o] = b.dataset.v; $$("button", seg).forEach(x => x.classList.toggle("on", x === b)); upd(); }));
    if ($("#qm")) { $("#qm").onclick = () => { qty = Math.max(1, qty - 1); upd(); }; $("#qp").onclick = () => { qty = Math.min(maxQ, qty + 1); upd(); }; }
    if ($("#add")) $("#add").onclick = () => { Store.addToCart(p.id, opts, qty); toast("Added to your basket 🎉"); };
    const imgs = (p.images || []).map(Store.img);
    $("#big").onclick = () => lightbox(imgs.map(src => ({ src, cap: p.title })), 0);
    $$(".thumbs img", view).forEach(t => t.onclick = () => { $("#big").src = t.src; $$(".thumbs img", view).forEach(x => x.classList.toggle("on", x === t)); });
  }

  function cartLines() {
    return Store.cart().map(l => ({ ...l, p: C.products.find(p => p.id === l.pid) })).filter(l => l.p);
  }
  function cartView() {
    setTab("");
    const lines = cartLines(), s = S();
    if (!lines.length) { view.innerHTML = `<div class="empty"><h1><span class="grad">Your basket is empty</span></h1><p class="muted">Find something colourful to take home.</p><a class="btn teal" href="#/shop">Go to the shop</a></div>`; return; }
    const sub = lines.reduce((t, l) => t + Store.unitPrice(l.p, l.opts) * l.qty, 0), ship = lines.length ? (+s.shippingFee || 0) : 0;
    const free = s.freeShippingOver && sub >= +s.freeShippingOver, total = sub + (free ? 0 : ship);
    view.innerHTML = `<h1><span class="grad">Your basket</span></h1>
      <div class="cols"><div class="cartList">${lines.map((l, i) => `<div class="line">
          <img src="${firstImg(l.p)}" alt="">
          <div><b>${esc(l.p.title)}</b><div class="muted small">${esc(Object.entries(l.opts).map(([k, v]) => k + ": " + Store.optLabel(v)).join(" · "))}</div>
            <span class="qty" style="margin-top:6px"><button data-i="${i}" data-d="-1">−</button><span>${l.qty}</span><button data-i="${i}" data-d="1">+</button></span></div>
          <div style="text-align:right"><b>${esc(Store.money(Store.unitPrice(l.p, l.opts) * l.qty))}</b><br><button class="btn sm ghost" data-rm="${i}" style="margin-top:8px">Remove</button></div></div>`).join("")}</div>
        <div><div class="summary">
          <div class="row"><span>Subtotal</span><b>${esc(Store.money(sub))}</b></div>
          <div class="row"><span>Postage</span><b>${free ? "Free" : esc(Store.money(ship))}</b></div>
          ${s.freeShippingOver && !free ? `<div class="muted small">Free postage over ${esc(Store.money(+s.freeShippingOver))}</div>` : ""}
          <div class="row total"><span>Total</span><span>${esc(Store.money(total))}</span></div>
        </div>
        <form class="f panel" id="co" style="margin-top:16px">
          <h3>Your details</h3>
          <label>Name<input name="name" required autocomplete="name"></label>
          <label>Email<input name="email" type="email" required autocomplete="email"></label>
          <label>Delivery address<textarea name="address" rows="3" required autocomplete="street-address"></textarea></label>
          <label>Note for ${esc(s.artist || "the artist")} (optional)<textarea name="note" rows="2" placeholder="Gift message, dedication, questions…"></textarea></label>
          <button class="btn" type="submit">Place order</button>
          <p class="muted small">You'll pay on the next step${s.paypal ? " with PayPal" : ""}. Nothing is charged until you do.</p>
        </form></div></div>`;
    $$("[data-d]", view).forEach(b => b.onclick = () => { const c = Store.cart(), l = c[+b.dataset.i]; l.qty = Math.max(1, l.qty + +b.dataset.d); Store.setCart(c); cartView(); });
    $$("[data-rm]", view).forEach(b => b.onclick = () => { const c = Store.cart(); c.splice(+b.dataset.rm, 1); Store.setCart(c); cartView(); });
    $("#co").onsubmit = (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      const order = { no: "DA-" + Date.now().toString(36).toUpperCase().slice(-6), at: new Date().toISOString(), customer: f, total, sub, ship: free ? 0 : ship,
        items: lines.map(l => ({ title: l.p.title, pid: l.p.id, opts: Object.fromEntries(Object.entries(l.opts).map(([k, v]) => [k, Store.optLabel(v)])), qty: l.qty, each: Store.unitPrice(l.p, l.opts), buyLink: l.p.buyLink || "" })) };
      localStorage.setItem("artshop.lastOrder", JSON.stringify(order));
      Store.setCart([]);
      location.hash = "#/order";
    };
  }

  function orderView() {
    setTab("");
    const o = JSON.parse(localStorage.getItem("artshop.lastOrder") || "null"), s = S();
    if (!o) return notFound();
    const lines = o.items.map(i => `${i.qty} × ${i.title}${Object.keys(i.opts).length ? " (" + Object.entries(i.opts).map(([k, v]) => k + ": " + v).join(", ") + ")" : ""} = ${Store.money(i.each * i.qty)}`).join("\n");
    const body = `Order ${o.no}\n\n${lines}\nPostage: ${Store.money(o.ship)}\nTotal: ${Store.money(o.total)}\n\nName: ${o.customer.name}\nEmail: ${o.customer.email}\nAddress:\n${o.customer.address}\n${o.customer.note ? "\nNote: " + o.customer.note + "\n" : ""}`;
    const mail = s.email ? `mailto:${s.email}?subject=${encodeURIComponent("New order " + o.no)}&body=${encodeURIComponent(body)}` : "";
    const pp = s.paypal ? `https://www.paypal.me/${encodeURIComponent(s.paypal.replace(/^@|.*paypal\.me\//g, ""))}/${o.total.toFixed(2)}${s.currency ? s.currency : ""}` : "";
    const igName = (s.instagram || "").replace(/^@/, ""), ig = !mail && igName ? "https://ig.me/m/" + encodeURIComponent(igName) : "";
    const single = o.items.length === 1 && o.items[0].qty === 1 && o.items[0].buyLink;
    view.innerHTML = `<div class="panel" style="max-width:720px;margin:0 auto;border-top:8px solid var(--pink)">
      <h1><span class="grad">Thank you, ${esc(o.customer.name.split(" ")[0])}! 🎉</span></h1>
      <p>Your order number is <b>${esc(o.no)}</b>. ${mail || ig ? "Two quick steps to finish:" : ""}</p>
      <ol>
        ${mail ? `<li><b>Send your order</b> so ${esc(s.artist || "the artist")} has your address.<br><a class="btn teal" style="margin:8px 0" href="${mail}" id="mailBtn">Email my order ✉️</a></li>`
          : ig ? `<li><b>Send your order</b>: copy it, then paste it in a message to @${esc(igName)}.<br><button class="btn teal" style="margin:8px 0" id="copyBtn">Copy my order 📋</button> <a class="btn purple" style="margin:8px 0" target="_blank" rel="noopener" href="${ig}">Message on Instagram</a></li>` : ""}
        ${single ? `<li><b>Pay securely</b><br><a class="btn" style="margin:8px 0" target="_blank" rel="noopener" href="${esc(o.items[0].buyLink)}">Pay ${esc(Store.money(o.total))} ›</a></li>`
          : pp ? `<li><b>Pay with PayPal</b>, quoting ${esc(o.no)}<br><a class="btn" style="margin:8px 0;background:#0070e0" target="_blank" rel="noopener" href="${pp}">Pay ${esc(Store.money(o.total))} with PayPal ›</a></li>`
          : `<li><b>Payment</b>: ${esc(s.artist || "The artist")} will reply with a payment link for ${esc(Store.money(o.total))}.</li>`}
      </ol>
      <pre style="white-space:pre-wrap;background:#fff8ec;border-radius:14px;padding:14px;font-family:inherit">${esc(body)}</pre>
      <a class="btn ghost" href="#/shop">Back to the shop</a></div>`;
    if ($("#copyBtn")) $("#copyBtn").onclick = () => navigator.clipboard.writeText(body).then(() => toast("Order copied"), () => toast("Select the order text below and copy it"));
  }

  function about() {
    setTab("about");
    const s = S();
    view.innerHTML = `<div class="about">
      <div class="portrait">${s.portrait ? `<img src="${Store.img(s.portrait)}" alt="${esc(s.artist)}">` : ""}</div>
      <div><h1><span class="grad">Hello, I'm ${esc((s.artist || s.name).split(" ")[0])}</span></h1>
        <div style="font-size:18px">${para(s.bio || "")}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          ${s.email ? `<a class="btn" href="mailto:${esc(s.email)}">Email me</a>` : ""}
          ${s.instagram ? `<a class="btn purple" target="_blank" rel="noopener" href="https://www.instagram.com/${esc(s.instagram.replace(/^@/, ""))}/">Instagram</a>` : ""}
          <a class="btn teal" href="#/shop">Shop</a></div>
        ${s.commissions ? `<div class="panel" style="margin-top:22px;border-left:8px solid var(--orange)"><h3>Commissions</h3>${para(s.commissions)}</div>` : ""}
      </div></div>`;
  }

  function notFound() { view.innerHTML = `<div class="empty"><h1><span class="grad">Oops!</span></h1><p>That page wandered off.</p><a class="btn" href="#/">Home</a></div>`; }

  // ---------- lightbox ----------
  function lightbox(items, i) {
    const lb = $("#lightbox"), im = $("img", lb), cap = $("figcaption", lb);
    const show = () => { im.src = items[i].src; cap.textContent = items[i].cap || ""; $(".lbPrev", lb).hidden = $(".lbNext", lb).hidden = items.length < 2; };
    show(); lb.hidden = false;
    $(".lbClose", lb).onclick = () => (lb.hidden = true);
    lb.onclick = (e) => { if (e.target === lb) lb.hidden = true; };
    $(".lbPrev", lb).onclick = () => { i = (i - 1 + items.length) % items.length; show(); };
    $(".lbNext", lb).onclick = () => { i = (i + 1) % items.length; show(); };
    document.onkeydown = (e) => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") $(".lbPrev", lb).click(); if (e.key === "ArrowRight") $(".lbNext", lb).click(); };
  }

  view.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"); if (g) location.hash = g.dataset.go; });

  function route() {
    C = Store.get(); chrome();
    const [, page, id] = (location.hash || "#/").split("/");
    $("#lightbox").hidden = true;
    ({ "": home, gallery, art: () => artDetail(id), shop, product: () => product(id), cart: cartView, order: orderView, about,
       host: () => window.Host ? Host.view(view, setTab) : notFound() }[page] || notFound)();
    if (!route.first) window.scrollTo(0, 0); route.first = false;
  }
  window.addEventListener("hashchange", route);
  Store.load().then(() => { route.first = true; route(); });
})();
