// Pair programming in the editor (workspace.js). A teacher picks a driver and a navigator on the Work page. Both see the same
// code as it changes. Only the driver types and runs it. Everything is saved to both students' accounts.
//   pairs/{id}       { course, task, driver, sids, names, prev, status, changedAt }   written by teachers. status: starting, on, done
//   pairOf/{sid}     { <task>: pair id }   which pair a student is in, for each task
//   pairs/{id}/live/code     { files, file, sel, seq }   the driver's code, a moment after each change
//   pairs/{id}/live/result   { r, label, at }   the last run
//   pairs/{id}/live/{sid}    { seen, away }   who has the editor open
// The database rules let only the driver write the code (and, for 20 seconds, the one who was driving before a swap).
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const roleOf = (p, sid) => (!p || p.status === "done" ? "solo" : p.status === "starting" ? "wait" : p.driver === sid ? "driver" : "navigator");
export const partner = (p, sid) => p.sids.find((s) => s !== sid);
const blank = (sid, task) => ({ sid, task, files: {}, passes: {}, runs: [], away: [], blocked: { n: 0, last: 0 }, ms: 0, n: 0, started: Date.now() });

/** Starts a pair from one student's code. The other student's code is kept in their account, in `kept`, and in their playback. */
export async function startPair({ backend, course, task, driver, navigator, from, names, starts, diff, grant }) {
  const id = `${task}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, sids = [driver, navigator];
  const pair = { course, task, driver, sids, names, prev: "", status: "starting" };
  await backend.savePair(id, pair); for (const s of sids) await backend.setPairOf(s, task, id);
  try {
    await wait(2500); // anyone with the editor open saves what they have first
    const docs = Object.fromEntries(await Promise.all(sids.map(async (s) => { const w = (await backend.loadWork(backend.workId(s, task))) || blank(s, task); delete w.id; return [s, w]; })));
    const src = docs[from], other = docs[partner(pair, from)], files = { ...src.files }, now = Date.now(), changed = {}, ev = [];
    // Whatever is open for one is open for both. The server signs a pass for each student.
    const need = Object.keys(src.passes || {}).filter((t) => !other.passes?.[t]); if (need.length) { const all = await grant(other.sid); other.passes = { ...other.passes, ...Object.fromEntries(need.map((t) => [t, all[t]])) }; }
    // In a lab, both have the same machines from here on.
    if (src.lab || other.lab) { other.lab = JSON.parse(JSON.stringify(src.lab || { set: from, round: {}, done: {}, got: 0, log: [] })); other.answers = { ...src.answers }; }
    for (const f of new Set([...Object.keys(files), ...Object.keys(other.files)])) {
      const was = other.files[f] ?? starts[f] ?? "", will = files[f] ?? starts[f] ?? "";
      if (was !== will) { if (was !== (starts[f] ?? "")) changed[f] = was; ev.push([now, f, ...diff(was, will), 1]); }
    }
    if (Object.keys(changed).length) other.kept = [...(other.kept || []), { at: now, files: changed }].slice(-3);
    for (const s of sids) {
      const w = docs[s], list = [[now, "", "pair", 0, names[partner(pair, s)] || ""], ...(w === other && ev.length ? [[now, "", "driver", from, names[from]], ...ev] : [])];
      await backend.addLog(backend.workId(s, task), { at: now, ev: JSON.stringify(list), ...(w.n ? {} : { start: JSON.stringify(starts) }) });
      Object.assign(w, { files: { ...files }, n: (w.n || 0) + 1, pair: id, updated: now }); await backend.saveWork(backend.workId(s, task), w);
    }
    await backend.saveLive(id, "code", { files: JSON.stringify(files), file: "", sel: [0, 0], seq: 0 });
    await backend.savePair(id, { ...pair, status: "on" });
  } catch (e) { await endPair(backend, { id, ...pair }).catch(() => {}); throw e; }
  return id;
}
const plain = ({ id, changedAt, ...p }) => p;
export const swapPair = (backend, p) => backend.savePair(p.id, { ...plain(p), driver: partner(p, p.driver), prev: p.driver });
export async function endPair(backend, p) { await backend.savePair(p.id, { ...plain(p), prev: p.driver, status: "done" }); for (const s of p.sids) await backend.setPairOf(s, p.task, ""); }

/** Watches which pair a student is in, and that pair. Calls cb with the pair (or null) each time either changes. */
export function watchPair(backend, sid, task, cb) {
  let id = null, stopPair = () => {}, off = false;
  const stopOf = backend.watchPairOf(sid, (d) => { const next = d?.[task] || ""; if (next === id || off) return; const had = id; id = next; stopPair(); stopPair = () => {}; if (next) stopPair = backend.watchPairDoc(next, (p) => { if (!off && id === next) cb(p); }); else cb(null, !!had); });
  return () => { off = true; stopOf(); stopPair(); };
}
