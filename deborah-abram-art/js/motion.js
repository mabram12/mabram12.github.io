// Scroll-driven motion: reveals, parallax, a pinned "how it works" story, a horizontal art rail,
// word-by-word quotes and a marquee that reacts to scroll speed. Everything is off for reduced motion.
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let io = null, items = [], lastY = scrollY, vel = 0, ticking = false, mqX = 0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function progress(el) { // 0 when the section's top hits the top of the viewport, 1 when its end reaches the bottom
    const r = el.getBoundingClientRect(), span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span, 0, 1) : clamp(1 - r.top / innerHeight, 0, 1);
  }

  function frame() {
    ticking = false;
    const y = scrollY; vel = vel * 0.85 + (y - lastY) * 0.15; lastY = y;
    for (const it of items) it(y);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  function mount(root) {
    items = [];
    if (io) io.disconnect();
    const reveal = root.querySelectorAll("[data-reveal]");
    if (reduce) { reveal.forEach(el => el.classList.add("in")); return; }
    io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveal.forEach((el, i) => { if (el.dataset.delay == null && el.parentElement && el.parentElement.hasAttribute("data-stagger")) el.style.transitionDelay = ([...el.parentElement.children].indexOf(el) * 90) + "ms"; io.observe(el); });

    // parallax: data-speed="0.2" moves the element against the scroll
    root.querySelectorAll("[data-speed]").forEach(el => {
      const s = +el.dataset.speed, rot = +(el.dataset.rot || 0);
      items.push(() => { const r = el.parentElement.getBoundingClientRect(), c = r.top + r.height / 2 - innerHeight / 2; el.style.transform = `translate3d(0,${(c * -s).toFixed(1)}px,0) rotate(${(rot + c * s * 0.01).toFixed(2)}deg)`; });
    });

    // pinned story: [data-story] with .storyImg children and .storyStep children
    root.querySelectorAll("[data-story]").forEach(sec => {
      const imgs = sec.querySelectorAll(".storyImg"), steps = sec.querySelectorAll(".storyStep"), bar = sec.querySelector(".storyBar i"), n = steps.length;
      items.push(() => {
        const p = progress(sec), k = Math.min(n - 1, Math.floor(p * n * 0.999));
        steps.forEach((s, i) => s.classList.toggle("on", i === k));
        imgs.forEach((im, i) => { im.classList.toggle("on", i === k); im.style.transform = `scale(${(1.12 - 0.12 * ((p * n) % 1)).toFixed(3)})`; });
        if (bar) bar.style.transform = `scaleX(${p.toFixed(3)})`;
      });
    });

    // horizontal rail: [data-rail] tall section, .railTrack slides left as you scroll down
    root.querySelectorAll("[data-rail]").forEach(sec => {
      const track = sec.querySelector(".railTrack");
      const size = () => { sec.style.height = (track.scrollWidth - innerWidth + innerHeight + 80) + "px"; };
      size(); track.querySelectorAll("img").forEach(im => im.complete || im.addEventListener("load", size, { once: true }));
      items.push(() => {
        const p = progress(sec), max = track.scrollWidth - innerWidth + 40;
        track.style.transform = `translate3d(${(-p * max).toFixed(1)}px,0,0)`;
        track.querySelectorAll(".railCard").forEach(c => { const r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - innerWidth / 2) / innerWidth; c.style.setProperty("--d", d.toFixed(3)); });
      });
    });

    // word-by-word quote
    root.querySelectorAll("[data-words]").forEach(el => {
      const words = el.textContent.trim().split(/\s+/); el.innerHTML = words.map(w => `<span>${w.replace(/[&<>]/g, "")} </span>`).join("");
      const spans = el.querySelectorAll("span");
      items.push(() => { const r = el.getBoundingClientRect(), p = clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.6), 0, 1); spans.forEach((s, i) => s.classList.toggle("lit", i < p * spans.length)); });
    });

    // marquee reacts to scroll speed and direction
    root.querySelectorAll(".marquee div").forEach(m => {
      m.style.animation = "none";
      items.push(() => {}); // updated by its own loop below
      const loop = () => { if (!m.isConnected) return; mqX -= 0.6 + Math.min(Math.abs(vel) * 0.6, 22) * (vel < 0 ? -1 : 1); const w = m.scrollWidth / 2; if (mqX < -w) mqX += w; if (mqX > 0) mqX -= w; m.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`; requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    });

    // gentle tilt on the hero collage following the pointer
    const tilt = root.querySelector("[data-tilt]");
    if (tilt && matchMedia("(pointer:fine)").matches) {
      tilt.addEventListener("pointermove", (e) => { const r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tilt.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg"); tilt.style.setProperty("--ry", (x * 10).toFixed(2) + "deg"); });
      tilt.addEventListener("pointerleave", () => { tilt.style.setProperty("--rx", "0deg"); tilt.style.setProperty("--ry", "0deg"); });
    }
    frame();
  }

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { document.querySelectorAll("[data-rail]").forEach(sec => { const t = sec.querySelector(".railTrack"); sec.style.height = (t.scrollWidth - innerWidth + innerHeight + 80) + "px"; }); onScroll(); });
  window.Motion = { mount, reduce };
})();
