// Fills in what each lesson's program prints, by running it in the site's own Python. Run after the builder's site.py.
//   node tools/site-output.mjs <pyodide folder>      (the full Pyodide release, unpacked; the version is in py-core.js)
import { readFileSync as rd, writeFileSync as wr, readdirSync } from "node:fs"; import { resolve } from "node:path"; import { startPython } from "../py-core.js";
import { lessons, UNITS } from "../course/python/lessons.js";
const dist = resolve(process.argv[2]), { loadPyodide } = await import(dist + "/pyodide.mjs"), P = await startPython(loadPyodide, { indexURL: dist + "/" });
const D = "course/python/data/", FILE = "course/python/lessons.js"; P.put(Object.fromEntries(readdirSync(D).map((f) => ["data/" + f, rd(D + f)])));
const files = {}; let n = 0;
for (const les of lessons) for (const x of les.exercises || []) {
  for (const p of x.programs) files[p.file] = p.code;
  for (const r of x.runs) {
    if (r.last) continue; let o = ""; const got = await P.run({ command: r.cmd, files, typed: r.typed || [] }, (s) => { o += s; });
    if ((got.status === "error") !== !!r.fails || got.status === "input") throw new Error(`Ex ${x.n}: ${got.status}\n${o}`);
    if (r.lines) { if (o.trimEnd().split("\n").length !== r.lines) throw new Error(`Ex ${x.n} prints ${o.trimEnd().split("\n").length} lines`); } else r.expect = o.replace(/[ \t]+$/gm, "").trimEnd();
    n++;
  }
}
wr(FILE, rd(FILE, "utf8").split("\n")[0] + `\nexport const UNITS = ${JSON.stringify(UNITS)};\nexport const lessons = ${JSON.stringify(lessons, null, 1)};\n`); console.log(`${n} outputs`);
