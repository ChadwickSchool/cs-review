// Finds the pages of the demo by following its links, and hands each one to visit().
// do(fn, arg) runs fn in the page. The caller has already opened ?demo&course=<id>.
export const settle = `(async () => { const m = () => (document.querySelector("#view") || document.body); let last = -1; for (let k = 0; k < 160; k++) { const n = m().innerHTML.length, wait = /^\\s*(Loading|Opening)[^]{0,40}$/.test(m().innerText); if (n === last && !wait && n > 40) return true; last = n; await new Promise((r) => setTimeout(r, 60)); } return false; })()`;
export async function walk({ run, visit, each = 2, start = [], skip = null }) {
  const seen = new Set(), kinds = {}, queue = ["home", ...start];
  const links = () => run(`[...document.querySelectorAll("a[href^='#']")].filter((a) => a.getClientRects().length).map((a) => a.getAttribute("href").slice(1)).filter(Boolean)`);
  while (queue.length) {
    const h = queue.shift(); if (seen.has(h) || skip?.test(h)) continue;
    const kind = h.replace(/(-of-|student-|work\/\w+\/|labwork-[\d.]+-|coursework-m\d+-|ctwork-).+$/, "$1*").replace(/\d+(\.\d+)*/g, "N");
    if ((kinds[kind] = (kinds[kind] || 0) + 1) > each) continue;
    seen.add(h);
    await run(`(async () => { if (location.hash.slice(1) !== ${JSON.stringify(h)}) location.hash = ${JSON.stringify(h)}; await new Promise((r) => setTimeout(r, 30)); return ${settle}; })()`);
    await visit(h);
    queue.push(...(await links()));
  }
  return seen.size;
}
