// Stands in for vendor/firebase.js in tools/test-safety.mjs, so the site's real sign-in and saving code runs with no real account.
// The "server" is localStorage, so two tabs share it and a reload keeps it. window.fakeFb(…) turns faults on and off:
//   offline: reads fail and writes wait in this tab's memory, as Firestore's do.   failReads: ["progress"]   failWrites: ["progress"]   slow: ms
const KEY = "fake-server", CTL = "fake-ctl", AUTH = "fake-auth";
const real = window.__realStorage || window.localStorage, load = (k, d) => JSON.parse(real.getItem(k) || JSON.stringify(d));
const server = () => load(KEY, { docs: {}, accounts: {}, files: {} }), put = (s) => real.setItem(KEY, JSON.stringify(s));
const ctl = () => ({ ...load(CTL, {}), ...(window.__fake || {}) }), wait = () => new Promise((r) => setTimeout(r, ctl().slow || 5));
const err = (code, m = code) => Object.assign(new Error(m), { code });
export const initializeApp = (c, name = "main") => ({ name }), getFirestore = () => ({}), getStorage = () => ({});
// ---------------------------------------------------------------- sign-in
const auths = {};
export const getAuth = (app) => (auths[app.name] ||= { name: app.name, currentUser: null, subs: [] });
const userOf = (a) => a && { uid: a.uid, email: a.email || null, emailVerified: !!a.verified, displayName: a.name || "", photoURL: "", providerData: [{ providerId: a.provider || "password", uid: a.ghId || a.email }], getIdToken: async () => "token-" + a.uid };
const become = (auth, a) => { auth.currentUser = userOf(a); if (auth.name === "main") a ? real.setItem(AUTH, a.uid) : real.removeItem(AUTH); auth.subs.forEach((f) => f(auth.currentUser)); return { user: auth.currentUser }; };
export const onAuthStateChanged = (auth, f) => { auth.subs.push(f); setTimeout(() => { const id = real.getItem(AUTH); auth.currentUser = userOf(Object.values(server().accounts).find((a) => a.uid === id)); f(auth.currentUser); }, 5); };
export const signInWithPopup = async (auth, p) => { await wait(); const c = ctl(); if (c.popup) throw err(c.popup); if (c.offline) throw err("auth/network-request-failed"); const a = server().accounts[c.popupUser]; if (!a) throw err("auth/popup-closed-by-user"); return become(auth, a); };
export const signInWithEmailAndPassword = async (auth, e, pw) => { await wait(); if (ctl().offline) throw err("auth/network-request-failed"); const a = server().accounts[e]; if (!a || a.password !== pw) throw err("auth/invalid-credential"); return become(auth, a); };
export const createUserWithEmailAndPassword = async (auth, e, pw) => { await wait(); if (ctl().offline) throw err("auth/network-request-failed"); const s = server(); if (s.accounts[e]) throw err("auth/email-already-in-use"); if (pw.length < 6) throw err("auth/weak-password"); s.accounts[e] = { uid: "u-" + e, email: e, password: pw }; put(s); return become(auth, s.accounts[e]); };
export const signOut = async (auth) => { await wait(); become(auth, null); };
export const sendPasswordResetEmail = async () => wait(), sendEmailVerification = async () => wait(), reauthenticateWithCredential = async () => wait();
export const updatePassword = async (u, pw) => { await wait(); const s = server(); s.accounts[u.email].password = pw; put(s); };
export const getAdditionalUserInfo = () => ({ username: ctl().login || "tester" });
class P { setCustomParameters() {} addScope() {} } export class GithubAuthProvider extends P { static credentialFromResult() { return null; } static credentialFromError() { return null; } } export class GoogleAuthProvider extends P {}
export const EmailAuthProvider = { credential: (e, p) => ({ e, p }) };
// ---------------------------------------------------------------- data, as strict as Firestore about what it takes
const check = (v, at, inArray) => {
  if (v === undefined) throw err("invalid-argument", "Unsupported field value: undefined (at " + at + ")");
  if (typeof v === "function" || typeof v === "symbol") throw err("invalid-argument", "Unsupported field value at " + at);
  if (Array.isArray(v)) { if (inArray) throw err("invalid-argument", "Nested arrays are not supported (at " + at + ")"); v.forEach((x, k) => check(x, at + "." + k, true)); }
  else if (v && typeof v === "object" && !v.__time) for (const [k, x] of Object.entries(v)) { if (k === "") throw err("invalid-argument", "A field name cannot be empty (at " + at + ")"); check(x, at + "." + k, false); }
};
const times = (v) => (v?.__time ? Date.now() : Array.isArray(v) ? v.map(times) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, times(x)])) : v);
export const serverTimestamp = () => ({ __time: 1 });
export const doc = (db, ...p) => ({ path: p.join("/"), col: p[0], id: p[p.length - 1] }), collection = (db, ...p) => ({ col: p.join("/"), cs: [] });
export const where = (f, op, v) => ({ f, op, v }), limit = (n) => ({ n }), query = (c, ...cs) => ({ col: c.col, cs: [...c.cs, ...cs] });
const snap = (id, d) => ({ id, metadata: { hasPendingWrites: false }, exists: () => d !== undefined, data: () => (d === undefined ? undefined : JSON.parse(JSON.stringify(d))) });
const readable = async (col) => { await wait(); const c = ctl(); if (c.offline) throw err("unavailable", "Failed to get document because the client is offline."); if (c.failReads?.includes(col.split("/")[0])) throw err("unavailable", "The read failed"); };
export const getDoc = async (r) => { await readable(r.col); return snap(r.id, server().docs[r.path]); };
export const getDocs = async (q) => {
  // Firestore does not fail a query with no connection: it answers from its cache, which is empty here.
  if (ctl().offline) { await wait(); return { empty: true, docs: [], metadata: { fromCache: true } }; }
  await readable(q.col); const pre = q.col + "/";
  let l = Object.entries(server().docs).filter(([k]) => k.startsWith(pre) && !k.slice(pre.length).includes("/"));
  for (const c of q.cs) l = c.n ? l.slice(0, c.n) : l.filter(([, d]) => (c.op === "==" ? d[c.f] === c.v : c.op === "array-contains" ? d[c.f]?.includes(c.v) : c.op === ">=" ? d[c.f] >= c.v : true));
  return { empty: !l.length, docs: l.map(([k, d]) => snap(k.slice(pre.length), d)) };
};
const held = []; const flush = () => { if (!ctl().offline) while (held.length) held.shift()(); }; setInterval(flush, 50);
// A write made while offline waits: its promise settles only when the tab is back online, and closing the tab loses it.
const write = async (r, f) => {
  const c = ctl(); if (c.failWrites?.includes(r.col)) { await wait(); throw err("permission-denied", "Missing or insufficient permissions."); }
  if (c.offline) return new Promise((ok) => held.push(() => { f(); ok(); })); await wait(); f();
};
const into = (a, b) => { for (const [k, v] of Object.entries(b)) if (v && typeof v === "object" && !Array.isArray(v) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) into(a[k], v); else a[k] = v; return a; };
export const setDoc = async (r, d, o) => { check(d, r.path); const v = times(JSON.parse(JSON.stringify(d))); if (JSON.stringify(v).length > 1e6) throw err("invalid-argument", "The document is over 1 MB"); return write(r, () => { const s = server(); s.docs[r.path] = o?.merge && s.docs[r.path] ? into(s.docs[r.path], v) : v; s.writes = (s.writes || 0) + 1; put(s); }); };
export const updateDoc = async (r, d) => { check(d, r.path); const v = times(d); return write(r, () => { const s = server(); s.docs[r.path] = { ...s.docs[r.path], ...v }; put(s); }); };
export const deleteDoc = async (r) => write(r, () => { const s = server(); delete s.docs[r.path]; put(s); });
export const onSnapshot = (r, f) => { let last = null; const t = setInterval(() => { const d = r.path ? server().docs[r.path] : Object.entries(server().docs).filter(([k]) => k.startsWith(r.col + "/")), j = JSON.stringify(d ?? null); if (j === last) return; last = j; f(r.path ? snap(r.id, d) : { docs: d.map(([k, x]) => snap(k.split("/").pop(), x)) }); }, 100); return () => clearInterval(t); };
export const ref = (s, path) => ({ path });
export const getBytes = async (r) => {
  await wait(); const c = ctl(), [, course] = r.path.split("/"), s = server(), uid = real.getItem(AUTH), e = s.docs["entitlements/" + uid];
  if (c.offline || c.failReads?.includes("storage")) throw err("storage/retry-limit-exceeded"); if (!((e?.courses?.[course] || 0) > Date.now()) && s.accounts.boss?.uid !== uid) throw err("storage/unauthorized");
  const f = await fetch("/dist-decks/" + r.path); if (!f.ok) throw err("storage/object-not-found"); return f.arrayBuffer();
};
