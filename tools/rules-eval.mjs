// Reads a Firestore rules file and answers one question: would this person be allowed to do this?
// It covers the part of the rules language that this site's rules use, and stops on anything it does not know.
// It is a stand-in for Google's Firestore emulator, which has the last word.
class Bad extends Error {}
const bad = (m) => { throw new Bad(m); };
export class Time { constructor(ms) { this.ms = ms; } }
class Span { constructor(ms) { this.ms = ms; } }
class Path { constructor(p) { this.p = p; } }
const type = (v) => v === null || v === undefined ? "null" : Array.isArray(v) ? "list" : v instanceof Set ? "set" : v instanceof Time ? "timestamp" : v instanceof Span ? "duration" : v instanceof Path ? "path" : typeof v === "number" ? (Number.isInteger(v) ? "int" : "float") : typeof v === "boolean" ? "bool" : typeof v === "string" ? "string" : typeof v === "function" ? "function" : "map";
const same = (a, b) => { const t = type(a); if (t !== type(b)) return false; if (t === "list") return a.length === b.length && a.every((x, i) => same(x, b[i])); if (t === "set") return a.size === b.size && [...a].every((x) => b.has(x)); if (t === "timestamp" || t === "duration") return a.ms === b.ms; if (t === "map") { const k = Object.keys(a); return k.length === Object.keys(b).length && k.every((x) => x in b && same(a[x], b[x])); } return a === b; };

function tokens(src) {
  const out = [], re = /\s+|\/\/[^\n]*|\/\*[^]*?\*\/|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\d+\.\d+|\d+)|([A-Za-z_]\w*)|(\$\(|==|!=|<=|>=|&&|\|\||[-+*\/%<>!?:;,.(){}\[\]=])/y;
  while (re.lastIndex < src.length) { const at = re.lastIndex, m = re.exec(src); if (!m) throw new Error("rules: cannot read " + JSON.stringify(src.slice(at, at + 30)));
    if (m[1]) out.push({ k: "s", v: m[1].slice(1, -1).replace(/\\(.)/g, "$1") }); else if (m[2]) out.push({ k: "n", v: +m[2] }); else if (m[3]) out.push({ k: "w", v: m[3] }); else if (m[4]) out.push({ k: "p", v: m[4] }); }
  return out;
}

export function parseRules(src) {
  const T = tokens(src); let i = 0;
  const is = (v) => T[i] && T[i].k !== "s" && T[i].v === v, eat = (v) => { if (!is(v)) throw new Error(`rules: wanted ${v}, found ${T[i]?.v} (token ${i})`); return T[i++]; }, opt = (v) => is(v) && !!++i, word = () => { if (T[i].k !== "w") throw new Error("rules: wanted a name, found " + T[i].v); return T[i++].v; };
  const bin = (next, ...ops) => () => { let a = next(); while (ops.some(is)) { const o = T[i++].v; a = [o, a, next()]; } return a; };
  const list = (end) => { const a = []; while (!is(end)) { a.push(expr()); if (!opt(",")) break; } eat(end); return a; };
  const path = () => { const parts = []; while (opt("/")) { if (opt("$(")) { parts.push(expr()); eat(")"); } else if (opt("(")) { const w = word(); eat(")"); parts.push(["lit", "(" + w + ")"]); } else parts.push(["lit", word()]); } return ["path", parts]; };
  const atom = () => { const t = T[i];
    if (t.k === "s" || t.k === "n") { i++; return ["lit", t.v]; }
    if (is("/")) return path(); if (opt("(")) { const e = expr(); eat(")"); return e; } if (opt("[")) return ["list", list("]")];
    if (opt("{")) { const m = []; while (!is("}")) { const k = expr(); eat(":"); m.push([k, expr()]); if (!opt(",")) break; } eat("}"); return ["map", m]; }
    const w = word(); return w === "true" ? ["lit", true] : w === "false" ? ["lit", false] : w === "null" ? ["lit", null] : ["var", w]; };
  const post = () => { let a = atom(); for (;;) { if (opt(".")) a = ["dot", a, word()]; else if (opt("[")) { a = ["at", a, expr()]; eat("]"); } else if (opt("(")) a = ["call", a, list(")")]; else return a; } };
  const unary = () => (opt("!") ? ["!", unary()] : opt("-") ? ["neg", unary()] : post());
  const mul = bin(unary, "*", "/", "%"), add = bin(mul, "+", "-"), rel = bin(add, "<", "<=", ">", ">=", "in", "is"), eq = bin(rel, "==", "!="), and = bin(eq, "&&"), or = bin(and, "||");
  function expr() { const c = or(); if (!opt("?")) return c; const a = expr(); eat(":"); return ["?", c, a, expr()]; }
  const block = (scope) => { while (!opt("}")) {
    if (opt("function")) { const n = word(); eat("("); const ps = []; while (!is(")")) { ps.push(word()); if (!opt(",")) break; } eat(")"); eat("{"); eat("return"); const body = expr(); opt(";"); eat("}"); scope.fns[n] = { ps, body }; }
    else if (opt("allow")) { const ops = [word()]; while (opt(",")) ops.push(word()); let cond = ["lit", true]; if (opt(":")) { eat("if"); cond = expr(); } eat(";"); scope.allows.push({ ops, cond }); }
    else { eat("match"); const segs = []; while (opt("/")) { if (opt("{")) { const n = word(); const deep = opt("=") && (eat("*"), eat("*"), true); eat("}"); segs.push({ n, deep }); } else if (opt("(")) { segs.push({ lit: "(" + word() + ")" }); eat(")"); } else segs.push({ lit: word() }); } eat("{"); const s = { segs, fns: {}, allows: [], kids: [], up: scope }; scope.kids.push(s); block(s); }
  } };
  eat("rules_version"); eat("="); i++; eat(";"); eat("service"); const service = word() + (eat("."), "." + word()); eat("{"); const root = { segs: [], fns: {}, allows: [], kids: [] }; block(root); return { service, root };
}
export const allowsOf = (s) => [...s.allows, ...s.kids.flatMap(allowsOf)];

// db: { "students/a": {...} }. auth: null or { uid, token }. write: the whole document after the write.
export function check(rules, { db, auth, op, path, write, now = Date.now(), prefix = "/databases/(default)/documents/", resource }) {
  const read = new Set(), full = prefix + path, data = path in db ? db[path] : undefined, bytes = (v) => JSON.stringify(v).length;
  const wrap = (d, p) => ({ data: d, id: p.split("/").pop(), size: () => bytes(d) });
  const fetch = (p) => { const k = (p instanceof Path ? p.p : bad("a path")).replace(/^\/databases\/\(default\)\/documents\//, ""); read.add(k); if (read.size > 10) bad("more than 10 lookups"); return k; };
  const G = { request: { auth, time: new Time(now), method: op, resource: write === undefined ? null : wrap(write, path) }, resource: resource || (data === undefined ? null : wrap(data, path)),
    get: (p) => { const k = fetch(p); return k in db ? wrap(db[k], k) : null; }, exists: (p) => fetch(p) in db, string: (v) => String(v), duration: { value: (n, u) => new Span(n * { s: 1e3, m: 6e4, h: 36e5, d: 864e5, ms: 1 }[u]) },
    firestore: { get: (p) => { const k = fetch(p); return k in db ? wrap(db[k], k) : null; }, exists: (p) => fetch(p) in db } };
  const method = (o, n) => { const t = type(o), M = {
    string: { lower: () => o.toLowerCase(), upper: () => o.toUpperCase(), size: () => o.length, matches: (r) => new RegExp("^(?:" + r + ")$").test(o), split: (r) => o.split(new RegExp(r)) },
    list: { size: () => o.length, hasAny: (l) => [...l].some((x) => o.some((y) => same(x, y))), hasAll: (l) => [...l].every((x) => o.some((y) => same(x, y))), hasOnly: (l) => o.every((x) => [...l].some((y) => same(x, y))), toSet: () => new Set(o) },
    set: { size: () => o.size, difference: (s) => new Set([...o].filter((x) => !s.has(x))), hasOnly: (l) => [...o].every((x) => [...l].includes(x)), hasAny: (l) => [...l].some((x) => o.has(x)), hasAll: (l) => [...l].every((x) => o.has(x)) },
    timestamp: { toMillis: () => o.ms }, function: {},
    map: { size: () => Object.keys(o).length, keys: () => Object.keys(o), get: (k, d) => (k in o ? o[k] : d), diff: (b) => ({ affectedKeys: () => new Set([...new Set([...Object.keys(o), ...Object.keys(b)])].filter((k) => !(k in o && k in b && same(o[k], b[k])))) }) } }[t] || bad(`.${n} of ${t}`);
    return Object.hasOwn(M, n) ? M[n] : bad(`no .${n}() on ${t}`); };
  const bool = (v) => (typeof v === "boolean" ? v : bad("not true or false")), num = (v) => (typeof v === "number" ? v : bad("not a number"));
  const lookup = (n, s, vars) => { if (n in vars) return vars[n]; for (let x = s; x; x = x.up) if (n in x.fns) { const f = x.fns[n]; return Object.assign((...a) => { if (a.length !== f.ps.length) throw new Error("rules: " + n + " takes " + f.ps.length); return ev(f.body, x, { ...vars.__path, __path: vars.__path, ...Object.fromEntries(f.ps.map((p, k) => [p, a[k]])) }); }, {}); } if (n in G) return G[n]; throw new Error("rules: nothing is called " + n); };
  function ev(e, s, v) { const [o, a, b, c] = e, E = (x) => ev(x, s, v); switch (o) {
    case "lit": return a; case "list": return a.map(E); case "map": return Object.fromEntries(a.map(([k, x]) => [E(k), E(x)])); case "path": return new Path("/" + a.map((x) => String(E(x) instanceof Path ? E(x).p : E(x))).join("/"));
    case "var": return lookup(a, s, v);
    // An error on one side of && or || does not matter when the other side settles it.
    case "&&": case "||": { const stop = o === "||"; let err; try { if (bool(E(a)) === stop) return stop; } catch (x) { if (!(x instanceof Bad)) throw x; err = x; } if (bool(E(b)) === stop) return stop; if (err) throw err; return !stop; }
    case "!": return !bool(E(a)); case "neg": return -num(E(a)); case "?": return bool(E(a)) ? E(b) : E(c);
    case "==": return same(E(a), E(b)); case "!=": return !same(E(a), E(b));
    case "in": { const x = E(a), l = E(b); return type(l) === "map" ? x in l : type(l) === "list" ? l.some((y) => same(x, y)) : type(l) === "set" ? l.has(x) : bad("in"); }
    case "is": { const t = type(E(a)); return t === b[1] || (b[1] === "number" && (t === "int" || t === "float")); }
    case "+": { const x = E(a), y = E(b); if (type(x) === "string" && type(y) === "string") return x + y; if (x instanceof Time && y instanceof Span) return new Time(x.ms + y.ms); return num(x) + num(y); }
    case "-": return num(E(a)) - num(E(b)); case "*": return num(E(a)) * num(E(b)); case "/": return num(E(a)) / num(E(b)); case "%": return num(E(a)) % num(E(b));
    case "<": case "<=": case ">": case ">=": { let x = E(a), y = E(b); if (type(x) !== type(y) && !(typeof x === "number" && typeof y === "number")) bad(`${type(x)} ${o} ${type(y)}`); if (x === null || x === undefined) bad("null compared"); if (typeof x === "object") { x = x.ms; y = y.ms; } return o === "<" ? x < y : o === "<=" ? x <= y : o === ">" ? x > y : x >= y; }
    case "dot": { const x = E(a); if (x === null || x === undefined) bad("." + b + " of null"); if (type(x) === "map" && Object.hasOwn(x, b)) return x[b]; bad("no ." + b); }
    case "at": { const x = E(a), k = E(b); if (type(x) === "list") return Number.isInteger(k) && k < x.length ? x[k] : bad("index"); return x && type(x) === "map" && Object.hasOwn(x, k) ? x[k] : bad("no " + k); }
    case "call": { let f; if (a[0] === "dot") { const x = E(a[1]); if (x === null || x === undefined) bad("." + a[2] + "() of null"); f = Object.hasOwn(x, a[2]) && typeof x[a[2]] === "function" ? x[a[2]] : method(x, a[2]); } else f = E(a); return f(...b.map(E)); }
  } throw new Error("rules: " + o); }
  const kinds = { get: ["get", "read"], list: ["list", "read"], create: ["create", "write"], update: ["update", "write"], delete: ["delete", "write"] }[op];
  const go = (s, segs, vars) => { let v = vars, k = 0; for (const g of s.segs) { if (g.deep) { if (k >= segs.length) return false; v = { ...v, [g.n]: new Path("/" + segs.slice(k).join("/")) }; k = segs.length; } else if (k >= segs.length || (g.lit !== undefined && g.lit !== segs[k])) return false; else { if (g.n) v = { ...v, [g.n]: segs[k] }; k++; } }
    if (k === segs.length) for (const al of s.allows) if (al.ops.some((x) => kinds.includes(x))) { try { if (al.force ?? bool(ev(al.cond, s, { ...v, __path: v }))) return true; } catch (x) { if (!(x instanceof Bad)) throw x; } }
    return s.kids.some((x) => go(x, segs.slice(k), v)); };
  return go(rules.root, full.split("/").filter(Boolean), {});
}
