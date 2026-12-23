// Lab 2: do the loops on the page and the server's counts agree? Start algs-grader's server/local.sh first (port 8080).
// Sends every version of every loop, as real code, to be compared with the server's count at every n from 1 to 200.
import { LOOPS, loopsOf, version, counts } from "../course/counts-work.js";
const post = async (b) => (await fetch("http://localhost:8080", { method: "POST", body: JSON.stringify({ task: "counts", sid: "x", ...b }) })).json();
const seen = new Set(); let bad = 0, sets = 0;
for (let i = 0; seen.size < 24 && i < 60; i++) {
  const set = "student-" + i, r = await post({ action: "check", set, files: { "Counts.java": `public class Counts {\n${loopsOf(set).map((c, k) => `public static long loop${k + 1}(long n) { if (n > 200) return 0; long steps = 0;\n${c}\nreturn steps; }`).join("\n")}\npublic static void main(String[] a) { } }` } });
  sets++; LOOPS.forEach((_, k) => { const t = r.tests?.[k]; if (!t?.ok) { bad++; console.log(set, "loop", k + 1, "version", version(set, k + 1), t?.why || r); } else seen.add(k + "/" + version(set, k + 1)); });
}
console.log(`${seen.size} of 24 loops agree, from ${sets} students${bad ? `, and ${bad} did not` : ""}`); process.exit(bad || seen.size < 24 ? 1 : 0);
