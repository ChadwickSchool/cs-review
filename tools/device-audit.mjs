// What test-devices.mjs checks on each page. auditPage runs inside the page, so it uses nothing from outside itself.
export function auditPage({ touch }) {
  const out = [], add = (kind, what) => out.push({ kind, what: String(what).replace(/\s+/g, " ").trim().slice(0, 160) });
  const W = document.documentElement.clientWidth, H = window.innerHeight, main = document.querySelector("main") || document.body;
  const name = (e) => e.tagName.toLowerCase() + (e.id && !/\d/.test(e.id) ? "#" + e.id : "") + (typeof e.className === "string" && e.className.trim() ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
  const shown = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0 && (e.checkVisibility?.() ?? true); };
  const label = (e) => (e.getAttribute("aria-label") || e.innerText || e.title || e.placeholder || "").trim();
  // The page itself must not scroll sideways.
  const over = document.documentElement.scrollWidth - W;
  if (over > 1) {
    const held = (e) => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) return true; return false; };
    const wide = [...document.body.querySelectorAll("*")].filter((e) => e.getBoundingClientRect().right > W + 1 && shown(e) && !held(e)), deep = wide.filter((e) => !wide.some((x) => x !== e && e.contains(x)));
    add("scrolls sideways", `${over}px, ${[...new Set(deep.map(name))].slice(0, 3).join(", ")}`);
  }
  // Words that only show up when something is missing. Code is left out: a lesson may be about them.
  const w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  for (let t; (t = w.nextNode());) { const m = t.data.match(/\bundefined\b|\bNaN\b|\[object \w+\]|Invalid Date/); if (m && !t.parentElement.closest("pre, code, textarea, script, style, .code, svg") && shown(t.parentElement)) add("broken text", t.data.slice(Math.max(0, m.index - 50), m.index + 50)); }
  for (const e of document.querySelectorAll("img")) { if (!e.hasAttribute("alt")) add("picture with no alt text", e.src.slice(-60)); if (e.complete && !e.naturalWidth && shown(e) && /^(http:\/\/(localhost|127)|blob:|data:)/.test(e.src)) add("broken picture", e.src.slice(-60)); }
  for (const e of document.querySelectorAll("button, a[href], input:not([type=hidden]), select, textarea, [role=button]")) {
    if (!shown(e)) continue;
    const named = label(e) || e.getAttribute("aria-labelledby") || e.labels?.length || e.querySelector("img[alt]:not([alt='']), svg[aria-label], svg title");
    if (!named) add("control with no name", name(e));
    if (!touch || e.disabled) continue;
    const r = e.getBoundingClientRect(), s = getComputedStyle(e), box = e.closest("label")?.getBoundingClientRect() || r;
    if (s.display !== "inline" && Math.min(Math.max(r.height, box.height), Math.max(r.width, box.width)) < 24) add("too small to tap", `${name(e.closest(".who, li, td, nav, label") || e)} > ${name(e)}, ${Math.round(Math.min(r.width, r.height))}px`);
    // iPhones zoom the page in when a box with text under 16px gets the keyboard.
    if (W <= 960 && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) && !/^(checkbox|radio|range|button|submit|file|color)$/.test(e.type) && parseFloat(s.fontSize) < 16) add("iPhone zooms in on this box", `${name(e)} ${s.fontSize}`);
  }
  for (const e of document.querySelectorAll("button, .btn")) if (shown(e) && /hidden|clip/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 2) add("words cut off", `${name(e)} "${label(e)}"`);
  // A header that stays on screen should leave room for the page.
  for (const e of document.querySelectorAll("body > *")) if (/sticky|fixed/.test(getComputedStyle(e).position) && shown(e) && e.getBoundingClientRect().height > H * 0.35) add("header covers the page", `${name(e)} ${Math.round(e.getBoundingClientRect().height)} of ${H}px`);
  if (!main.innerText.trim() && !main.querySelector("canvas, textarea, iframe")) add("empty page", location.hash);
  return out;
}
export const devices = {
  "small phone": { viewport: { width: 320, height: 568 }, touch: true, scale: 2 },
  "Android phone": { viewport: { width: 360, height: 740 }, touch: true, scale: 3 },
  iPhone: { viewport: { width: 390, height: 664 }, touch: true, scale: 3 },
  "phone on its side": { viewport: { width: 750, height: 342 }, touch: true, scale: 3 },
  iPad: { viewport: { width: 768, height: 954 }, touch: true, scale: 2 },
  "iPad on its side": { viewport: { width: 1024, height: 698 }, touch: true, scale: 2 },
  Chromebook: { viewport: { width: 1366, height: 641 }, touch: true, scale: 1 },
  laptop: { viewport: { width: 1280, height: 720 }, scale: 1 },
  "dark laptop": { viewport: { width: 1280, height: 720 }, scale: 1, dark: true },
  "laptop at 200% zoom": { viewport: { width: 640, height: 360 }, scale: 2 },
  "big monitor": { viewport: { width: 1920, height: 1080 }, scale: 1 },
};
