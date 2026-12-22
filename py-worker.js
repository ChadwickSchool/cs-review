// The student's Python runs here, away from the page, so a program that never ends can be stopped (python-run.js ends the worker).
import { startPython } from "./py-core.js";
let P = null;
onmessage = async ({ data: m }) => {
  try {
    if (m.type === "start") {
      const { loadPyodide } = await import(m.base + "pyodide.mjs");
      P = await startPython(loadPyodide, { indexURL: m.base }); postMessage({ type: "ready" }); return;
    }
    if (m.type === "files") { if (m.empty) P.empty(); P.put(m.files); return; }
    if (m.type === "run") {
      let buf = "", at = Date.now();
      const flush = () => { if (buf) postMessage({ type: "out", id: m.id, text: buf }); buf = ""; at = Date.now(); };
      const r = await P.run(m, (s) => { buf += s; if (buf.length > 4000 || Date.now() - at > 60) flush(); }, (name) => postMessage({ type: "loading", id: m.id, name }));
      flush(); postMessage({ type: "done", id: m.id, ...r });
    }
  } catch (e) { postMessage({ type: "failed", id: m.id, message: String(e?.message || e) }); }
};
