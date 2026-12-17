// Back / Home / Forward buttons shown on every page of mabram12.github.io, so you can move between pages
// even when the site is opened from the Home Screen (no Safari toolbar there).
(() => {
  if (window.top !== window || document.getElementById("hubnav")) return;
  const home = location.pathname === "/" || location.pathname === "/index.html";
  // Games keep the full screen, so the bar floats (and fades). Apps and the home page get a strip of their own at the top.
  const float = (document.currentScript && document.currentScript.dataset.mode) === "float";
  const css = `#hubnav{position:fixed;z-index:2147483000;top:calc(env(safe-area-inset-top) + 6px);left:50%;transform:translateX(-50%);display:flex;gap:2px;padding:3px;border-radius:999px;
    background:rgba(20,20,30,.72);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 2px 10px rgba(0,0,0,.3);transition:opacity .4s;font:600 15px -apple-system,system-ui,sans-serif}
    #hubnav.float{left:auto;right:calc(env(safe-area-inset-right) + 6px);transform:none}#hubnav.dim{opacity:.35}#hubnav.push{position:absolute;top:calc(env(safe-area-inset-top) + 4px)}#hubnav.push.dim{opacity:1}#hubnav button{all:unset;cursor:pointer;color:#fff;min-width:34px;height:28px;padding:0 6px;border-radius:999px;text-align:center;line-height:28px;font-size:17px;-webkit-tap-highlight-color:transparent}
    #hubnav button:active{background:rgba(255,255,255,.2)}#hubnav button[disabled]{opacity:.3}`;
  if (!float) { const pad = parseFloat(getComputedStyle(document.documentElement).paddingTop) || 0; document.documentElement.style.paddingTop = pad + 36 + "px"; }
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const bar = document.createElement("div"); bar.id = "hubnav"; bar.className = float ? "float" : "push"; bar.setAttribute("role", "navigation"); bar.setAttribute("aria-label", "Site navigation");
  const mk = (label, aria, fn) => { const b = document.createElement("button"); b.textContent = label; b.setAttribute("aria-label", aria); b.addEventListener("click", (e) => { e.stopPropagation(); fn(); }); bar.appendChild(b); return b; };
  const sameSite = () => { try { return document.referrer && new URL(document.referrer).origin === location.origin; } catch { return false; } };
  mk("‹", "Back", () => { if (history.length > 1 && (sameSite() || home)) history.back(); else if (!home) location.href = "/"; });
  if (!home) mk("⌂", "All apps", () => { location.href = "/"; });
  mk("›", "Forward", () => history.forward());
  ["pointerdown", "touchstart", "mousedown"].forEach((t) => bar.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
  let tm; const wake = () => { bar.classList.remove("dim"); clearTimeout(tm); tm = setTimeout(() => bar.classList.add("dim"), 2500); };
  bar.addEventListener("pointerdown", wake); wake();
  (document.body ? Promise.resolve() : new Promise((r) => addEventListener("DOMContentLoaded", r))).then(() => document.body.appendChild(bar));
})();
