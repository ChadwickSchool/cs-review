// The page's side of the student's Python (py-worker.js). One worker for the whole visit, started when a lesson opens.
import { CDN } from "./py-core.js";
let w = null, ready = null, up = false, base = CDN, wanted = {}, n = 0, job = null;

function start() {
  if (ready) return ready; up = false;
  const mine = w = new Worker(new URL("py-worker.js", document.baseURI), { type: "module" });
  ready = new Promise((ok, no) => {
    mine.onerror = (e) => { e.preventDefault?.(); fail("Python did not load. Check the connection, then reload the page."); no(new Error("worker")); };
    mine.onmessage = ({ data: m }) => {
      if (m.type === "ready") { up = true; return ok(); }
      if (m.type === "failed" && !m.id) { fail(""); return no(new Error(m.message)); }
      if (!job || m.id !== job.id) return;
      if (m.type === "out") { job.text += m.text; job.see(job.text); }
      else if (m.type === "loading") job.note(m.name);
      else if (m.type === "failed") { console.error(m.message); end({ status: "broken" }); }
      else end({ status: m.status, wrote: m.wrote });
    };
  });
  ready.then(() => mine.postMessage({ type: "files", empty: true, files: wanted }), () => {});
  mine.postMessage({ type: "start", base }); return ready;
}
function fail() { w?.terminate(); w = null; ready = null; if (job) end({ status: "broken" }); }
function end(r) { const j = job; job = null; j?.done({ ...r, text: j.text }); }

/** Gets Python and a lesson's data files ready. from is another address for Pyodide, for testing. */
export async function prepare(names, from) {
  if (from && from !== base) { base = from; fail(); }
  const files = Object.fromEntries(await Promise.all(names.map(async (f) => { const r = await fetch("course/python/" + f); if (!r.ok) throw new Error(f); return [f, new Uint8Array(await r.arrayBuffer())]; })));
  wanted = files; const had = ready; await start(); if (had) w.postMessage({ type: "files", empty: true, files });
}
/** Adds files to the folder, such as the Python Test's data. */
export function addFiles(files) { wanted = { ...wanted, ...files }; if (ready) ready.then(() => w.postMessage({ type: "files", files })).catch(() => {}); }
/** Runs one command. see(text) gets everything printed so far. */
export async function runPython({ command, files, typed = [] }, { see = () => {}, note = () => {} } = {}) {
  try { if (!up || !ready) { note("Python"); await start(); note(null); } } catch (e) { console.error(e); return { status: "broken", text: "" }; }
  return new Promise((done) => { job = { id: ++n, text: "", see, note, done }; w.postMessage({ type: "run", id: n, command, files, typed }); });
}
/** Stops the program. Python starts again behind the page. */
export function stopPython() {
  if (!job) return; w.terminate(); w = null; ready = null;
  job.text = job.text.trimEnd().split("\n").slice(-400).join("\n") + "\nKeyboardInterrupt\n"; end({ status: "stopped", wrote: [] }); start().catch(() => {});
}
