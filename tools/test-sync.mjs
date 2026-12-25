// The merge in progress-sync.js, with no browser: node tools/test-sync.mjs
import { merge, same } from "../progress-sync.js";
let n = 0, bad = 0; const eq = (got, want, m) => { n++; if (!same(got, want)) { bad++; console.log("  FAIL: " + m + "\n    got  " + JSON.stringify(got) + "\n    want " + JSON.stringify(want)); } };
const c = (x) => JSON.parse(JSON.stringify(x)), go = (b, m, t) => merge(c(b), c(m), c(t));
eq(go({ a: 1 }, { a: 1, x: 1 }, { a: 1, y: 2 }), { a: 1, x: 1, y: 2 }, "new things on both sides are kept");
eq(go({ a: 1 }, { a: 2 }, { a: 1 }), { a: 2 }, "only this side changed"); eq(go({ a: 1 }, { a: 1 }, { a: 3 }), { a: 3 }, "only the other side changed"); eq(go({ a: 1 }, { a: 2 }, { a: 3 }), { a: 2 }, "both changed one word: the one being saved now");
eq(go({ a: 1, b: 1 }, { b: 1 }, { a: 1, b: 1 }), { b: 1 }, "deleted here stays deleted"); eq(go({ a: 1, b: 1 }, { a: 1, b: 1 }, { b: 1 }), { b: 1 }, "deleted there is deleted here"); eq(go({ a: 1 }, { a: 2 }, {}), { a: 2 }, "changed here and deleted there: kept");
eq(go({ cards: { q: { n: 1, ts: 1 } } }, { cards: { q: { n: 2, ts: 5, pick: 1 } } }, { cards: { q: { n: 2, ts: 9, typed: "x" } } }), { cards: { q: { n: 2, ts: 9, typed: "x" } } }, "a card answered in both: the later answer, whole");
eq(go({ cards: { q: { n: 1, ts: 1 } } }, { cards: { q: { n: 2, ts: 9 } } }, { cards: { q: { n: 2, ts: 5 } } }), { cards: { q: { n: 2, ts: 9 } } }, "and the same the other way");
eq(go({ mocks: [{ ts: 1 }] }, { mocks: [{ ts: 1 }, { ts: 4, s: 2 }] }, { mocks: [{ ts: 1 }, { ts: 3, s: 1 }] }), { mocks: [{ ts: 1 }, { ts: 3, s: 1 }, { ts: 4, s: 2 }] }, "tests taken in both places, in order");
eq(go({ apps: [{ id: "a", v: 1 }, { id: "b" }] }, { apps: [{ id: "b" }] }, { apps: [{ id: "a", v: 1 }, { id: "b", v: 2 }, { id: "c" }] }), { apps: [{ id: "b", v: 2 }, { id: "c" }] }, "an app deleted here, changed there, and made there");
eq(go({ time: { days: { d: { s: 100, c: { x: 100 } } } } }, { time: { days: { d: { s: 160, c: { x: 160 } } } } }, { time: { days: { d: { s: 130, c: { x: 100, y: 30 } } } } }), { time: { days: { d: { s: 190, c: { x: 160, y: 30 } } } } }, "time on the site adds up, once");
eq(go({}, { decks: { csa: { cards: { a: { ts: 1 } }, mocks: [] } } }, { decks: { csa: { cards: { b: { ts: 2 } }, mocks: [{ ts: 7 }] } } }), { decks: { csa: { cards: { a: { ts: 1 }, b: { ts: 2 } }, mocks: [{ ts: 7 }] } } }, "two first visits at once");
eq(go({ l: [1, 2] }, { l: [1, 2, 3] }, { l: [9] }), { l: [1, 2, 3] }, "a plain list changed in both stays as it is here"); eq(go({ firstSeen: 5 }, { firstSeen: 9 }, { firstSeen: 3 }), { firstSeen: 3 }, "first seen is the earliest");
{ const mine = { cards: { a: { ts: 1 } } }, held = mine.cards; merge({ cards: {} }, mine, { cards: { b: { ts: 2 } } }); eq(held, { a: { ts: 1 }, b: { ts: 2 } }, "a page that is holding the cards sees the merged ones"); }
{ const m = { b: 1, a: { y: 1, x: 2 } }; eq(merge({ a: { x: 2, y: 1 }, b: 1 }, m, { a: { y: 1, x: 2 }, b: 1 }), m, "the order of names does not matter"); eq(go({}, { a: 1 }, {}), { a: 1 }, "nothing there"); }
// Merging twice changes nothing more, and with random edits no new entry from either side is ever lost.
let seed = 3; const r = (k) => (seed = (seed * 16807) % 2147483647) % k;
for (let t = 0; t < 3000; t++) {
  const base = { cards: {}, mocks: [] }; for (let k = 0; k < r(6); k++) base.cards["b" + k] = { ts: k + 1, n: 1 }; for (let k = 0; k < r(4); k++) base.mocks.push({ ts: k + 1 });
  const side = (s) => { const x = c(base); for (let k = 0; k < r(5); k++) x.cards[s + k] = { ts: 100 + r(50), n: 1 }; for (const k of Object.keys(base.cards)) if (r(3) === 0) x.cards[k] = { ts: 100 + r(99), n: 2 }; for (let k = 0; k < r(3); k++) x.mocks.push({ ts: s === "m" ? 200 + k : 300 + k }); return x; };
  const mine = side("m"), theirs = side("t"), out = go(base, mine, theirs), lost = [...Object.entries(mine.cards), ...Object.entries(theirs.cards)].some(([k, v]) => !(out.cards[k]?.ts >= v.ts)) || [...mine.mocks, ...theirs.mocks].some((x) => !out.mocks.some((y) => y.ts === x.ts)) || new Set(out.mocks.map((x) => x.ts)).size !== out.mocks.length;
  n++; if (lost || !same(go(theirs, out, theirs), out)) { bad++; console.log("  FAIL: random edits, round " + t); break; }
}
console.log(`${n - bad} of ${n} checks pass`); process.exit(bad ? 1 : 0);
