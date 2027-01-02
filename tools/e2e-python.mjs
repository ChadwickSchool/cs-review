// The Python for AI assignments, in Chromium: every program typed by hand and run in the site's own Python.
//   PLAYWRIGHT_FROM=... node tools/e2e-python.mjs [folder for pictures] [folder with the three Python Test files, with weather.csv in data/] [a solution to it]
// Serve this folder on 8765, with the full Pyodide release (the version in py-core.js) at /pyodide/ on the same server.
import { createRequire } from "node:module"; import { mkdirSync, readFileSync as rd, writeFileSync } from "node:fs";
import { lessons } from "../course/python/lessons.js";
const { chromium } = createRequire((process.env.PLAYWRIGHT_FROM || process.cwd() + "/node_modules") + "/")("playwright");
const out = process.argv[2] || "/tmp/shots", T = process.argv[3], SOL = process.argv[4], B = "http://localhost:8765/index.html?demo&course=ml&pyodide=/pyodide/"; mkdirSync(out, { recursive: true });
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log("  FAIL: " + m); } };
const b = await chromium.launch({ args: ["--disable-dev-shm-usage"] }), ctx = await b.newContext({ viewport: { width: 1400, height: 860 }, acceptDownloads: true }); await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "http://localhost:8765" });
const p = await ctx.newPage(); p.on("pageerror", (e) => ok(false, "page error: " + e.message));
const ta = ".ed-ta", val = () => p.$eval(ta, (e) => e.value), outText = () => p.textContent("#wkout"), shot = (f, o) => p.screenshot({ path: `${out}/${f}.png`, ...o });
const go = async (h, s) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForSelector(s); };
const signIn = async (who) => { if (await p.$("#signout")) await p.click("#signout"); await p.waitForSelector(`[data-as=${who}]`); await p.click(`[data-as=${who}]`); await p.waitForSelector("#signout"); };
const idle = () => p.waitForFunction(() => !document.querySelector("#wkstop") && !/^(Running|Loading)/.test(document.querySelector("#wkout").textContent.trim()), null, { timeout: 90000 });
const cmd = async (c) => { await p.fill(".wk-cmd input", c); await p.press(".wk-cmd input", "Enter"); await idle(); };
const tab = async (f) => { await p.click(`#wktabs [data-f='${f}']`); };
// Typing, with the editor's own indents put right by hand.
const type = async (text) => {
  await p.click(ta); await p.keyboard.press("ControlOrMeta+A"); await p.keyboard.press("Delete"); const lines = text.replace(/\n$/, "").split("\n"); let auto = 0;
  for (const [i, l] of lines.entries()) { const want = /^ */.exec(l)[0].length; if (l.trim()) { if (want < auto) for (let k = auto; k > want; k -= 4) await p.keyboard.press("Backspace"); else if (want > auto) await p.keyboard.type(" ".repeat(want - auto)); await p.keyboard.type(l.slice(want)); } if (i < lines.length - 1) await p.keyboard.press("Enter"); auto = l.trim() ? want + (/:\s*(#.*)?$/.test(l) ? 4 : 0) : auto; }
};
const line = async (t) => { await p.click(ta); await p.keyboard.press("ControlOrMeta+End"); await p.keyboard.press("Enter"); const v = await val(), a = /[^\n]*$/.exec(v)[0].length; for (let k = 0; k < a; k += 4) await p.keyboard.press("Backspace"); await p.keyboard.type(t); };
const flat = (s) => s.replace(/[ \t]+$/gm, "").trimEnd();
const setAns = (k, v) => p.fill(`[data-ans="${k}"]`, v);
const locked = () => p.$eval(ta, (e) => e.readOnly), lockIn = async (k, v) => { await setAns(k, v); await p.click(`[data-lock='${k}']`); await p.waitForSelector(`[data-rec='${k}']`); };
const drill = async (k, v, change) => { await lockIn(k, v); await change(); await p.click(`[data-rec='${k}']`); await p.waitForSelector(`[data-rec='${k}']`, { state: "detached", timeout: 60000 }); };

await p.goto(B); await signIn("student"); await p.waitForSelector(".choices-home");
ok(/Open the assignments/.test(await p.textContent("main")) && !(await p.$("nav a[href='#review']")) && !(await p.$("nav a[href='#mock']")), "home, with no review pages"); await shot("p01-home");
await go("lessons", ".questlist"); ok(await p.$$eval(".questlist li", (x) => x.length) === lessons.length, "every assignment is listed"); await shot("p02-list", { fullPage: true });
for (const l of lessons) { const id = typeof l.n === "number" ? "A" + String(l.n).padStart(2, "0") : l.n; await go("lesson-" + String(l.n).toLowerCase(), `h1:has-text('${id} ')`); const t = await p.textContent("main"); ok(!/undefined|NaN|\[object/.test(l.n === 49 ? t.replaceAll("NaN", "") : t), "page " + l.n); ok(!!(await p.$("a[href^='#work-a']")) === !!l.exercises, "editor link " + l.n); if ([1, 5, "B1", 17, "B2", "B3", 29].includes(l.n)) await shot("p03-lesson" + l.n, { fullPage: true }); }
await go("lesson-b1", "a[href='#missions']"); await p.click("a[href='#missions']"); await p.waitForSelector("a[href='#play']"); ok(true, "B1 opens GameShell"); await go("lesson-b2", "ol[start='3']"); ok(/(^|[^#])# forever\.py/.test(await p.textContent(".laptop")) && !/## /.test(await p.textContent(".laptop")), "code keeps its comments, and Step 8 of B2 counts on from 3");
ok(/not open yet/.test(await (await go("lesson-17", "#ltest h2"), p.textContent("#ltest"))), "the Python Test is shut");
// A run before Python is ready says so
await go("work-a02", ta); await p.reload(); await p.waitForSelector(".wk-cmd button"); await p.click(".wk-cmd button"); ok(/^Loading Python/.test((await outText()).trim()), "says that Python is loading: " + await outText()); await idle(); ok(!/Loading|Running/.test(await outText()), "then runs");
// Every program in the course
for (const l of lessons.filter((x) => x.exercises)) {
  await go("work-a" + String(l.n).padStart(2, "0"), ta);
  for (const x of l.exercises) {
    for (const q of x.programs) { await tab(q.file); await type(q.code); ok(flat(await val()) === flat(q.code), `typed ${q.file}`); }
    if (x.predict) { await cmd(x.runs[0].cmd); ok(!/twenty|lines\./.test(await outText()) && !(await p.$(".tick.on")), `Ex ${x.n} waits for the predictions`); for (let i = 1; i <= x.predict; i++) await setAns(`${x.n}-p${i}`, "True"); }
    for (const [i, r] of x.runs.entries()) {
      if (x.n === 24 && i === 1) { await p.click(ta); await type(x.programs[0].code.replace("== 12", "== 13").replace("# test_stats.py\n", "# test_stats.py\nimport pytest\n\n") + "\n\ndef test_mean_of_nothing():\n    with pytest.raises(ZeroDivisionError):\n        mean([])\n"); }
      await cmd(r.cmd); for (const t of r.typed || []) { await p.waitForSelector(".stdin"); await p.keyboard.type(t); await p.keyboard.press("Enter"); await p.waitForTimeout(60); await idle(); }
      const s = await outText(); ok(/matches|lines\. Compare|The last line says/.test(s), `Ex ${x.n}, run ${i + 1}: ${s.slice(0, 300)}`);
    }
    if ([5, 20, 24, 34].includes(x.n)) await shot("p04-ex" + x.n);
    if (x.n === 34) ok(await p.$$eval(".pic img", (z) => z.filter((i) => i.naturalWidth > 100).length) === 3, "three pictures"); if (x.n === 16) ok(/penguins_clean\.csv/.test(await outText()), "a file it wrote is listed");
  }
}
// One assignment from start to end: predictions, drills, breaks, and answers
await go("work-a06", ta); await p.reload(); await p.waitForSelector(ta); const six = lessons.find((l) => l.n === 6).exercises[0]; await tab("ex08.py"); ok(flat(await val()) === flat(six.programs[0].code), "the program is still there after a reload");
ok(await locked() && /Study Drill 1/.test(await p.textContent("#wklock")) && !(await p.$("[data-rec^='8-d']")), "the editor is locked before the first prediction"); await shot("p05-locked");
await p.click(ta); await p.keyboard.type("x"); ok(flat(await val()) === flat(six.programs[0].code), "a locked editor takes no typing");
await p.click("#wklock button"); ok(await p.evaluate(() => document.activeElement.dataset.ans) === "8-d1", "the note goes to the prediction"); await p.click("[data-lock='8-d1']"); await p.waitForTimeout(150); ok(await locked(), "a blank prediction does not open it");
await lockIn("8-d1", "74"); ok(!(await locked()) && await p.$("[data-ans='8-d1'][readonly]") && await p.isHidden("#wklock"), "a prediction opens the editor, and cannot change"); await setAns("8-d2", "two"); await p.click("[data-lock='8-d2']"); await p.waitForTimeout(150); ok(!(await p.$("[data-rec='8-d2']")), "one drill at a time");
await p.click("[data-rec='8-d1']"); await p.waitForTimeout(200); ok(!(await p.$("li:has([data-ans='8-d1']) .printed")), "a drill needs the change"); await p.reload(); await p.waitForSelector(ta); await tab("ex08.py"); ok(!(await locked()) && await p.$("[data-ans='8-d1'][readonly]"), "still open for that drill after a reload");
await line("print(temps[-2])"); await p.click("[data-rec='8-d1']"); await p.waitForSelector("li:has([data-ans='8-d1']) .printed", { timeout: 60000 }); ok(/^\s*\S+\s*$/.test(await p.$eval("li:has([data-ans='8-d1']) .printed", (e) => e.textContent)), "the drill keeps the line that is new"); ok(await locked() && /Study Drill 2/.test(await p.textContent("#wklock")), "locked again until the next prediction"); await shot("p05-drill");
await p.click("[data-again='8-d1']"); ok(!(await locked()) && await p.$("[data-ans='8-d1'][readonly]"), "a change can be fixed, and its prediction stays"); await line("print(temps[-1])"); await p.click("[data-rec='8-d1']"); await p.waitForSelector("[data-again='8-d1']", { timeout: 60000 }); ok(await locked(), "and then it is locked again");
await p.click("[data-back='8']"); await p.waitForTimeout(100); ok(flat(await val()) === flat(six.programs[0].code) && await locked(), "put my program back"); await p.click("[data-rec='8-b1']"); await p.waitForTimeout(150); ok(!(await p.$("li:has([data-rec='8-b1']) .printed")), "Break It comes after the drills");
for (let i = 2; i <= six.drills.length; i++) await drill(`8-d${i}`, "a guess", () => line(`print("drill ${i}")`)); ok(!(await locked()) && !/is locked/.test(await outText()), "open after the last drill"); await p.click("[data-back='8']");
await line("print(temps[10])"); await p.click("[data-rec='8-b1']"); await p.waitForSelector("li:has([data-rec='8-b1']) .printed", { timeout: 30000 }); ok(/^IndexError/.test(await p.$eval("li:has([data-rec='8-b1']) .printed", (e) => e.textContent)), "a break keeps the last line of the error"); await p.click("#wkout .linkish"); ok(await p.$(".ln.err"), "the error jumps to its line"); await p.click("[data-back='8']");
await p.evaluate(() => navigator.clipboard.writeText("An answer from a chatbot")); await p.click("[data-ans='a6-q1']"); await p.keyboard.press("ControlOrMeta+V"); ok(await p.inputValue("[data-ans='a6-q1']") === "", "no pasting into an answer"); await p.keyboard.type("The first is 68."); await p.click(ta); await p.keyboard.press("ControlOrMeta+V"); ok(!(await val()).includes("chatbot"), "no pasting into the program");
await line("print(1"); await cmd("uv run ex08.py"); ok(/SyntaxError/.test(await outText()), "a syntax error"); await p.click("[data-back='8']"); await cmd("uv run nothing.py"); ok(/no file named/.test(await outText()), "a wrong file name"); await cmd("python ex08.py"); ok(/starts with uv run/.test(await outText()), "a wrong command");
// a program that never ends
await go("work-a05", ta); await tab("ex07.py"); await p.waitForTimeout(100); await p.evaluate(() => 0); const seven = lessons.find((l) => l.n === 5).exercises[1].programs[0].code; for (let i = 1; i <= 5; i++) await drill(`7-d${i}`, "a guess", () => line(`print("drill ${i}")`)); await type(seven.replace("    count += 1\n", "")); await p.click("[data-rec='7-b1']"); await p.waitForSelector("#wkstop"); await p.waitForTimeout(1200); await p.click("#wkstop"); await idle(); ok(/KeyboardInterrupt/.test(await outText()) && /KeyboardInterrupt/.test(await p.$eval("li:has([data-rec='7-b1']) .printed", (e) => e.textContent)), "Stop ends it"); await p.click("[data-back='7']"); await cmd("uv run ex07.py"); ok(/5050/.test(await outText()), "Python starts again after Stop");
// a wrong line says which
await line("print('extra')"); await p.evaluate(() => 0); await go("work-a07", ta); await go("lesson-b2", "#lzip"); const [dl] = await Promise.all([p.waitForEvent("download"), p.click("#lzip")]); await dl.saveAs(out + "/files.zip"); ok(rd(out + "/files.zip").includes("ex43.py"), "the files for the laptop");
await go("lessons", ".questlist"); ok(/of \d+ steps/.test(await p.textContent(".questlist")), "the list shows progress");
// the Python Test
if (T) {
  await signIn("teacher"); await go("lesson-17", "#ltest .row"); await p.setInputFiles("#tfiles", [T + "/python_test.py", T + "/test_python_test.py", T + "/data/weather.csv"]); await p.waitForSelector("#topen"); ok(/closed/.test(await p.textContent("#ltest")), "added, and closed"); await shot("p06-test-teacher");
  await signIn("student"); await go("lesson-17", "#ltest h2"); ok(!(await p.$("a[href='#work-a17t']")), "a student cannot open a closed test"); await p.evaluate(() => { location.hash = "work-a17t"; }); await p.waitForTimeout(400); ok(!(await p.$(ta)), "not by its address either");
  await signIn("teacher"); await go("lesson-17", "#topen"); await p.click("#topen"); await p.waitForFunction(() => /is open/.test(document.querySelector("#ltest").textContent));
  await signIn("student"); await go("lesson-17", "a[href='#work-a17t']"); await p.click("a[href='#work-a17t']"); await p.waitForSelector(ta); ok(await p.$$eval("#wktabs [data-f]", (x) => x.length) === 1, "only the test file"); await p.click(".wk-cmd button"); await idle(); ok(/0 of 6/.test(await p.textContent("#tscore")), "nothing passes yet: " + (await outText()).slice(-200));
  if (SOL) { await type(rd(SOL, "utf8")); await p.click(".wk-cmd button"); await idle(); ok(/6 of 6/.test(await p.textContent("#tscore")), "a solution passes: " + (await outText()).slice(-300)); await shot("p07-test"); }
}
// the teacher
await go("lessons", ".questlist"); await signIn("teacher"); await go("work-list", "table"); const row = await p.textContent("tr:has-text('Demo Student')"); ok(/A28 \d+\/\d+/.test(row), "the class list: " + row); await shot("p08-list");
await p.click("tr:has-text('Demo Student') a"); await p.waitForSelector("#ansof"); await p.selectOption("#ansof", "6"); const an = await p.textContent("#answers"); ok(/The first is 68/.test(an) && /IndexError/.test(an), "a student's answers"); ok(!/does not end at/.test(await p.textContent("#pbnote")), "the playback ends at the saved code: " + await p.textContent("#pbnote")); await shot("p09-answers", { fullPage: true });
await go("teacher", "h1"); ok(!/undefined|NaN/.test(await p.textContent("main")), "the Class page");
await b.close(); console.log(`${n - bad} of ${n} checks pass`); process.exit(bad ? 1 : 0);
