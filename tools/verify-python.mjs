// Runs recorded programs in the site's own Python and compares what they print with ordinary Python's output.
//   node tools/verify-python.mjs <pyodide folder> <runs.json> <data folder>
// The Pyodide folder is the full release, unpacked: https://github.com/pyodide/pyodide/releases (the version in py-core.js).
// runs.json comes from the course's builder (record.py). It has the answers to the drills: keep it out of this repository.
import { readFileSync as rd, readdirSync } from "node:fs"; import { resolve } from "node:path"; import { startPython } from "../py-core.js";
const [dist, runs, data] = process.argv.slice(2).map((p) => resolve(p)), { loadPyodide } = await import(dist + "/pyodide.mjs");
const P = await startPython(loadPyodide, { indexURL: dist + "/" }); const all = JSON.parse(rd(runs, "utf8"));
const files = Object.fromEntries(readdirSync(data).filter((f) => /\.(csv|txt|json)$/.test(f)).map((f) => ["data/" + f, rd(data + "/" + f)]));
const norm = (s) => s.replace(/0x[0-9a-f]+/g, "0x").replace(/^.*(seconds|times faster).*$/gm, "").replace(/[ \t]+$/gm, "").trimEnd(); let bad = 0;
for (const r of all) {
  P.put(files); let o = ""; const x = await P.run({ command: ["uv run", r.name, ...r.args].join(" "), files: { ...r.files, [r.name]: r.code }, typed: r.stdin ? r.stdin.replace(/\n$/, "").split("\n") : [] }, (s) => { o += s; });
  const want = norm(r.out), err = r.err, last = o.trimEnd().split("\n").pop(), got = norm(o);
  const okOut = x.status === "error" ? norm(o).startsWith(want) : got === want, okErr = err ? last === err : x.status === "ok" || (x.status === "input");
  if (!okOut || !okErr) { bad++; console.log(`--- ${r.name} ${x.status}`); if (!okErr) console.log("  want:", err, "\n  got: ", last); if (!okOut) { const a = want.split("\n"), b = norm(o).split("\n"), i = a.findIndex((l, k) => l !== b[k]); console.log(`  line ${i + 1}\n  want: ${a[i]}\n  got:  ${b[i]}`); } }
}
console.log(`${all.length - bad} of ${all.length} runs print the same as ordinary Python`);
