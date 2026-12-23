// Figures that go one step at a time, for the pages that teach something. In a page's words, a line [[fig selection]] becomes a figure, and
// [[ask Question || Answer]] becomes a question with its answer folded away. Nothing here needs the server.
import { esc } from "./editor.js";

// ---- sorting a row of bars. Each algorithm says what it does, and every compare and swap is a frame.
const ROWS = { "mixed up": [5, 2, 8, 1, 7, 3, 6, 4], "in order": [1, 2, 3, 4, 5, 6, 7, 8], "in reverse": [8, 7, 6, 5, 4, 3, 2, 1], "nearly in order": [1, 2, 4, 3, 5, 6, 8, 7] };
const LONG = { "mixed up": [9, 4, 12, 7, 1, 11, 3, 8, 13, 2, 6, 10, 5], "in order": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], "in reverse": [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1], "small and large mixed": [1, 8, 2, 9, 3, 10, 4, 11, 5, 12, 6, 13, 7] };
function record(row, work) {
  const a = [...row], frames = []; let c = 0, s = 0, done = () => false;
  const frame = (say, on = [], kind = "") => frames.push({ a: [...a], on, kind, say, c, s, done: a.map((_, i) => done(i)) });
  frame("The start."); work({ a, less(i, j, say) { c++; const r = a[i] < a[j]; frame(`Is ${a[i]} less than ${a[j]}? ${r ? "Yes" : "No"}.${say ? " " + say(r) : ""}`, [i, j], "compare"); return r; }, swap(i, j, say) { [a[i], a[j]] = [a[j], a[i]]; s++; frame(say || `Swap ${a[j]} and ${a[i]}.`, [i, j], "swap"); }, say: frame, settle(f) { done = f; } });
  done = () => true; frame(`In order, after ${c} compares and ${s} swap${s === 1 ? "" : "s"}.`); return frames;
}
const SORTS = {
  selection: ({ a, less, swap, say, settle }) => { for (let i = 0; i < a.length - 1; i++) { let m = i; for (let j = i + 1; j < a.length; j++) if (less(j, m, (r) => (r ? `${a[j]} is the smallest so far.` : `${a[m]} is still the smallest.`))) m = j; if (m !== i) swap(i, m, `${a[m]} is the smallest of the rest. Swap it into place ${i + 1}.`); else say(`${a[i]} is the smallest of the rest, and it is in its place.`); settle((k) => k <= i); } },
  insertion: ({ a, less, swap, say, settle }) => { for (let i = 1; i < a.length; i++) { settle((k) => k < i); say(`The next item is ${a[i]}. Everything to its left is in order.`, [i]); for (let j = i; j > 0 && less(j, j - 1, (r) => (r ? "It has to go further left." : "It stays here."));  j--) swap(j, j - 1); } },
  bubble: ({ a, less, swap, say, settle }) => { let go = true; for (let e = a.length; go && e > 1; e--) { go = false; for (let i = 1; i < e; i++) if (less(i, i - 1)) { swap(i, i - 1); go = true; } settle((k) => k >= e - 1); say(go ? `End of a pass. ${a[e - 1]} is in its place.` : "A pass with no swaps, so everything is in order."); } },
  shell: ({ a, less, swap, say }) => { for (const h of [4, 1]) { say(h > 1 ? `Step ${h}. Compare items that are ${h} apart.` : "Step 1. This is insertion sort, on a row that is nearly in order."); for (let i = h; i < a.length; i++) for (let j = i; j >= h && less(j, j - h); j -= h) swap(j, j - h); say(`The row is ${h}-sorted.`); } },
};
const bars = (f, name) => { const n = f.a.length, w = 34, H = 118, top = Math.max(...f.a); return `<svg viewBox="0 0 ${n * w} ${H + 40}" role="img" aria-label="${esc(f.a.join(", "))}">${f.a.map((v, i) => { const h = 12 + (v / top) * (H - 16), on = f.on.includes(i), cls = on ? f.kind || "next" : f.done[i] ? "done" : ""; return `<g class="bar ${cls}"><rect x="${i * w + 3}" y="${H - h}" width="${w - 6}" height="${h}" rx="3"/><text x="${i * w + w / 2}" y="${H + 16}">${v}</text>${on ? `<text class="mark" x="${i * w + w / 2}" y="${H + 34}">${f.kind === "swap" ? "↔" : "▲"}</text>` : ""}</g>`; }).join("")}</svg>`; };
const sortFigure = (name) => ({ inputs: Object.keys(name === "shell" ? LONG : ROWS), frames: (k) => record((name === "shell" ? LONG : ROWS)[k], SORTS[name]), draw: bars, count: (f) => `${f.c} compare${f.c === 1 ? "" : "s"}, ${f.s} swap${f.s === 1 ? "" : "s"}` });

// ---- a shuffle: each card picks a place among the ones before it, itself included
const shuffleFigure = { inputs: ["one shuffle", "another one", "and another"], frames: () => { const a = [1, 2, 3, 4, 5, 6], out = [{ a: [...a], on: [], kind: "", say: "Six cards in order.", done: a.map(() => false) }]; for (let i = 1; i < a.length; i++) { const j = Math.floor(Math.random() * (i + 1)), d = a.map((_, k) => k <= i); out.push({ a: [...a], on: [i], kind: "next", say: `Card ${i + 1}. Pick one of the first ${i + 1} places, each with the same chance.`, done: a.map((_, k) => k < i) }); [a[i], a[j]] = [a[j], a[i]]; out.push({ a: [...a], on: i === j ? [i] : [i, j], kind: "swap", say: i === j ? `Place ${j + 1}, where it is already. It stays, and that is allowed.` : `Place ${j + 1}. Swap.`, done: d }); } out.push({ a: [...a], on: [], kind: "", say: "All 720 orders had the same chance.", done: a.map(() => true) }); return out; }, draw: bars, count: () => "" };

// ---- three colors in one pass
const FLAGS = { "mixed up": [2, 0, 1, 2, 0, 1, 0, 2, 1], "in reverse": [2, 2, 2, 1, 1, 1, 0, 0, 0], "two colors": [1, 0, 1, 1, 0, 1, 0, 0, 1] };
const flagFigure = { inputs: Object.keys(FLAGS), frames: (k) => {
  const a = [...FLAGS[k]], out = []; let lo = 0, i = 0, hi = a.length - 1, looks = 0, swaps = 0; const f = (say) => out.push({ a: [...a], lo, i, hi, say, looks, swaps });
  f("Nothing is known yet. Everything from i to high is unknown.");
  while (i <= hi) { looks++; const c = a[i]; if (c === 0) { [a[i], a[lo]] = [a[lo], a[i]]; swaps++; lo++; i++; f("A 0. Swap it to low. Both low and i move on, because what came back is a 1 or the same stripe."); } else if (c === 2) { [a[i], a[hi]] = [a[hi], a[i]]; swaps++; hi--; f("A 2. Swap it to high. Only high moves, because what came back has not been looked at."); } else { i++; f("A 1. It is in the middle already. Move on."); } }
  f("i has passed high, so nothing is unknown. Done."); return out; },
  draw: (f) => { const w = 40, n = f.a.length, p = [["low", f.lo], ["i", f.i], ["high", f.hi]]; return `<svg viewBox="0 0 ${n * w + 40} 112" role="img" aria-label="${f.a.join(", ")}">${f.a.map((c, i) => `<g class="stripe c${c}${i >= f.i && i <= f.hi ? " unknown" : ""}"><rect x="${i * w + 2}" y="4" width="${w - 4}" height="56" rx="3"/><text x="${i * w + w / 2}" y="38">${c}</text></g>`).join("")}${p.map(([t, i], k) => `<text class="mark" x="${i * w + w / 2}" y="${76 + 15 * k}">▲ ${t}</text>`).join("")}</svg>`; }, count: (f) => `${f.looks} look${f.looks === 1 ? "" : "s"}, ${f.swaps} swap${f.swaps === 1 ? "" : "s"}` };

// ---- geometry: which way three pins turn, and the hull
const S = 22, pt = ([x, y]) => [x * S + 14, 190 - y * S], side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
const line = (p, cls) => `<polyline class="${cls}" points="${p.map((q) => pt(q).join(",")).join(" ")}"/>`, dot = (q, cls, t = "") => { const [x, y] = pt(q); return `<g class="pin ${cls}"><circle cx="${x}" cy="${y}" r="5"/>${t ? `<text x="${x + 8}" y="${y - 7}">${t}</text>` : ""}</g>`; };
const TURNS = [["a left turn: 1", [1, 1], [6, 2], [8, 6]], ["a right turn: -1", [1, 5], [5, 7], [9, 4]], ["straight on: 0", [1, 1], [4, 3], [7, 5]]];
const turnFigure = { inputs: [], frames: () => TURNS.map(([t, ...p]) => ({ p, say: `From a to b to c is ${t}.` })), draw: (f) => `<svg viewBox="0 -14 262 210" role="img" aria-label="${esc(f.say)}">${line(f.p.slice(0, 2), "edge")}${line(f.p.slice(1), "edge new")}${f.p.map((q, i) => dot(q, "corner", "abc"[i])).join("")}</svg>`, count: () => "" };
const PINS = [[3, 1], [8, 2], [10, 5], [6, 3], [9, 7], [6, 5], [5, 8], [4, 4], [2, 7], [1, 4]];
const hullFigure = { inputs: [], frames: () => {
  const s = PINS.reduce((a, b) => (b[1] < a[1] || (b[1] === a[1] && b[0] < a[0]) ? b : a)), rest = PINS.filter((p) => p !== s).sort((a, b) => -side(s, a, b)), out = [], h = [s], f = (say, next) => out.push({ h: [...h], next, say, order: out.length ? rest : [], s });
  f("Find the lowest pin. It has to be a corner."); f("Sort the other pins by their angle from it, counterclockwise. The numbers show the order.");
  rest.forEach((q, k) => { while (h.length > 1 && side(h[h.length - 2], h[h.length - 1], q) <= 0) { f(`Going to pin ${k + 1} is not a left turn, so the last corner was not a corner after all. Take it off.`, q); h.pop(); } h.push(q); f(`Pin ${k + 1} is a left turn. Put it on.`); });
  out.push({ h: [...h, s], say: `Back at the start. The hull has ${h.length} corners.`, order: rest, s }); return out; },
  draw: (f) => `<svg viewBox="0 -14 262 210" role="img" aria-label="${f.h.length} pins on the hull so far">${line(f.h, "edge")}${f.next ? line([f.h[f.h.length - 1], f.next], "edge bad") : ""}${PINS.map((q) => dot(q, f.h.includes(q) ? "corner" : f.next === q ? "next" : "", q === f.s ? "start" : f.order.includes(q) ? String(f.order.indexOf(q) + 1) : "")).join("")}</svg>`, count: () => "" };

export const FIGURES = { selection: sortFigure("selection"), insertion: sortFigure("insertion"), bubble: sortFigure("bubble"), shell: sortFigure("shell"), shuffle: shuffleFigure, flag: flagFigure, turn: turnFigure, hull: hullFigure };
const kept = {};

/** The words of a page, with places for the figures and the questions. */
export const withFigures = (html) => html.replace(/<p>\[\[fig (\w+)\]\]<\/p>/g, '<div class="fig" data-fig="$1"></div>').replace(/<p>\[\[ask ([\s\S]*?) \|\| ([\s\S]*?)\]\]<\/p>/g, '<details class="ask"><summary>$1</summary><p>$2</p></details>');
export function mountFigures(root) {
  root.querySelectorAll("[data-fig]").forEach((el) => {
    const name = el.dataset.fig, fig = FIGURES[name]; if (!fig) return; const k = (kept[name] ||= { input: fig.inputs[0], at: 0 }); k.frames ||= fig.frames(k.input); let timer = null;
    const stop = () => { clearInterval(timer); timer = null; }, last = () => k.frames.length - 1;
    el.innerHTML = `<div class="figpic"></div><p class="figsay" role="status"></p><div class="figbar"><button type="button" class="btn small" data-go="-1">Back</button><button type="button" class="btn small primary" data-go="1">Next</button><button type="button" class="btn small ghost" data-play>Play</button><button type="button" class="btn small ghost" data-go="0">Start over</button>${fig.inputs.length ? `<select aria-label="Which one">${fig.inputs.map((x) => `<option ${x === k.input ? "selected" : ""}>${x}</option>`).join("")}</select>` : ""}<span class="small muted figat"></span></div>`;
    const $ = (s) => el.querySelector(s), show = () => { const f = k.frames[k.at], c = fig.count(f); $(".figpic").innerHTML = fig.draw(f, name); $(".figsay").textContent = f.say; $(".figat").textContent = `${k.at + 1} of ${k.frames.length}${c ? ". " + c : ""}`; $('[data-go="-1"]').disabled = !k.at; $('[data-go="1"]').disabled = k.at >= last(); $("[data-play]").textContent = timer ? "Pause" : "Play"; };
    const go = (d) => { k.at = d ? Math.max(0, Math.min(last(), k.at + d)) : 0; show(); };
    el.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => { stop(); go(+b.dataset.go); }));
    $("[data-play]").onclick = () => { if (timer) { stop(); return show(); } if (k.at >= last()) k.at = 0; timer = setInterval(() => { if (!el.isConnected) return stop(); if (k.at >= last()) { stop(); return show(); } go(1); }, 700); show(); };
    const sel = $("select"); if (sel) sel.onchange = () => { stop(); k.input = sel.value; k.frames = fig.frames(k.input); k.at = 0; show(); };
    show();
  });
}
