// Firestore cannot store a list inside a list, and a source's table is one ({ table: { head: [...], rows: [[...], ...] } }).
// pack() turns each inner list into { "~list": [...] } before a document is saved, and unpack() turns it back after it is
// read. A document saved before this (12/24) has no such marker, so unpack() returns it unchanged. pack() also drops
// undefined values, which Firestore refuses too.
const MARK = "~list";
export function pack(x, inList = false) {
  if (Array.isArray(x)) { const list = x.map((v) => (v === undefined ? null : pack(v, true))); return inList ? { [MARK]: list } : list; }
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined).map(([k, v]) => [k, pack(v)]));
  return x;
}
export function unpack(x) {
  if (Array.isArray(x)) return x.map(unpack);
  if (x && typeof x === "object") return Array.isArray(x[MARK]) ? x[MARK].map(unpack) : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, unpack(v)]));
  return x;
}
/** The path of the first thing Firestore would refuse, or null. The demo backend uses it, so tests catch what the live site would. */
export function refused(x, path = "", inList = false) {
  if (x === undefined) return path || "the document";
  if (Array.isArray(x)) { if (inList) return path; for (let i = 0; i < x.length; i++) { const r = refused(x[i], `${path}[${i}]`, true); if (r) return r; } return null; }
  if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) { const r = refused(v, path ? `${path}.${k}` : k); if (r) return r; }
  return null;
}
