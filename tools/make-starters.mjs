// Not in use since December 2026: the starting files have been changed in course/csa-quests/starters.js since.
// Writes course/csa-quests/starters.js from the crawler template: node tools/make-starters.mjs ../ap-csa-crawler
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const from = process.argv[2] || "../ap-csa-crawler", out = {};
for (const d of ["my", "src/mine"]) for (const f of readdirSync(`${from}/${d}`).sort()) out[`${d}/${f}`] = readFileSync(`${from}/${d}/${f}`, "utf8");
writeFileSync("course/csa-quests/starters.js", "// The files a student starts the quests with, from the crawler template (src/mine and my). Made by tools/make-starters.mjs.\nexport const starters = " + JSON.stringify(out, null, 1) + ";\n");
