// Saves a student's progress without losing any. The whole record is one document, so three things could erase work:
// another tab or computer saving over it, a save that never arrives, and a record that did not load. This file handles the
// first two (app.js, handleUser, handles the third):
//   Before a save, if this tab may be behind (another tab saved, the window was away, or some time has passed), it reads the
//   saved record and merges the two. A save with no connection is tried again until it works, and the student is told.
const plain = (x) => !!x && typeof x === "object" && !Array.isArray(x);
const copy = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
export function same(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, k) => same(x ?? null, b[k] ?? null));
  if (!plain(a) || !plain(b)) return false;
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].every((k) => same(a[k], b[k])); // a missing value and undefined are the same
}
// What tells one entry of a list from another: a saved app's id, when a test was taken, when a visit began.
const idOf = (x) => (plain(x) ? x.id ?? x.ts ?? x.start ?? null : null);
function mergeList(base, mine, theirs) {
  const all = [...mine, ...theirs]; if (!all.length || all.some((x) => idOf(x) === null)) return; // not a list of entries: this tab's copy stays
  const was = new Map((base || []).map((x) => [idOf(x), x])), their = new Map(theirs.map((x) => [idOf(x), x])), have = new Set(mine.map(idOf));
  const out = mine.filter((x) => their.has(idOf(x)) || !was.has(idOf(x)) || !same(x, was.get(idOf(x)))) // dropped there and not changed here: drop it
    .map((x) => { const t = their.get(idOf(x)); return t && was.has(idOf(x)) && same(x, was.get(idOf(x))) ? copy(t) : x; });
  for (const t of theirs) if (!have.has(idOf(t)) && !was.has(idOf(t))) out.push(copy(t));
  if (out.every((x) => typeof (x.ts ?? x.start) === "number")) out.sort((a, b) => (a.ts ?? a.start) - (b.ts ?? b.start));
  mine.splice(0, mine.length, ...out);
}
/** Brings the changes in theirs into mine, in place. base is the record both started from. */
export function merge(base, mine, theirs, path = []) {
  base = plain(base) ? base : {};
  for (const k of new Set([...Object.keys(base), ...Object.keys(theirs)])) {
    const b = base[k], m = mine[k], t = theirs[k], at = [...path, k];
    if (same(t, b) || same(t, m)) continue; // nothing new there
    if (same(m, b)) { if (t === undefined) delete mine[k]; else if (plain(m) && plain(t)) merge(b, m, t, at); else mine[k] = copy(t); continue; }
    // Changed in both places.
    if (t === undefined || m === undefined) { if (m === undefined && b === undefined) mine[k] = copy(t); continue; }
    if (at[0] === "time" && typeof m === "number" && typeof t === "number") mine[k] = m + t - (b || 0); // seconds on the site add up
    else if (Array.isArray(m) && Array.isArray(t)) mergeList(b, m, t);
    else if (plain(m) && plain(t)) {
      // One answered card is one thing: the later answer wins, whole.
      if (typeof m.ts === "number" && typeof t.ts === "number") { if (t.ts > m.ts) { for (const x of Object.keys(m)) delete m[x]; Object.assign(m, copy(t)); } }
      else merge(b, m, t, at);
    } else if (k === "firstSeen") mine[k] = Math.min(m, t);
  }
  return mine;
}

const LATE = 5000, OLD = 45000;
// load(id) and store(id, data) are the backend's. current() is { id, data } for whoever is signed in, or null.
// waiting(true) when work is not saved yet, waiting(false) when it is.
export function progressSaver({ load, store, current, waiting }) {
  let base = null, whose = null, synced = 0, behind = false, running = null, again = false, isWaiting = false;
  const tabs = (() => { try { return new BroadcastChannel("review-progress"); } catch (e) { return null; } })();
  if (tabs) tabs.onmessage = (e) => { if (e.data === whose) behind = true; };
  addEventListener("focus", () => { behind = true; });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") behind = true; });
  const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
  const tell = (on) => { if (on === isWaiting) return; isWaiting = on; (on ? addEventListener : removeEventListener)("beforeunload", warn); waiting(on); };
  const pause = () => new Promise((r) => { const t = setTimeout(done, LATE); function done() { clearTimeout(t); removeEventListener("online", done); r(); } addEventListener("online", done); });
  const forGood = (e) => /permission-denied|invalid-argument|unauthenticated/.test(e?.code || "");
  async function run() {
    do {
      again = false; const now = current(); if (!now || now.id !== whose) break;
      const late = setTimeout(() => tell(true), navigator.onLine === false ? 0 : LATE);
      try {
        if (behind || Date.now() - synced > OLD) {
          behind = false; let theirs; try { theirs = await load(now.id); } catch (e) { behind = true; throw e; }
          if (current()?.data !== now.data) break;
          if (theirs) { if (!same(theirs, base)) merge(base, now.data, theirs); base = copy(theirs); }
        }
        const sent = copy(now.data); await store(now.id, sent);
        if (whose === now.id) { base = sent; synced = Date.now(); } tabs?.postMessage(now.id); tell(false);
      } catch (e) {
        if (forGood(e)) { tell(false); throw e; }
        if (current()?.data !== now.data) break;
        tell(true); await pause(); again = true;
      } finally { clearTimeout(late); }
    } while (again);
    tell(false);
  }
  return {
    // The record as it was loaded (null for a new student), before anything is changed.
    start(id, loaded) { whose = id; base = copy(loaded) || {}; synced = Date.now(); behind = false; },
    stop() { whose = null; base = null; tell(false); },
    // Resolves when the work is saved. Rejects when it cannot be, or is not yet: then it keeps trying by itself.
    save() {
      if (running) again = true; else { running = run().finally(() => { running = null; }); running.catch(() => {}); }
      let t; return Promise.race([running, new Promise((_, no) => { t = setTimeout(() => no(Object.assign(new Error("Not saved yet"), { code: "waiting" })), LATE + 500); })]).finally(() => clearTimeout(t));
    },
  };
}
