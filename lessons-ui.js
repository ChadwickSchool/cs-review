// The Assignments tab (Python for AI). The words are in course/python/lessons.js, which the course's builder writes.
//   renderLessonList, renderLesson   the list, and one page for each assignment
//   lessonHTML, stepsOf, compare     what the editor (workspace.js) shows beside the code, and what counts as done
//   answersHTML                      one student's predictions, results, and answers, for the teacher
import { lessons, UNITS } from "./course/python/lessons.js";
import { md } from "./md.js";
import { esc } from "./editor.js";
import { videoSlot } from "./quests-ui.js";
import { datesPanel } from "./dates-ui.js";
import { PYTHON_CLASS, PYTHON_TESTS, dayOf } from "./course/schedule.js";
export { lessons };
const TASK = "python", inline = (s) => md(s).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
// An assignment is a number (A05) or, in the command line bridge, a name (B2). slug is how it reads in an address.
const id2 = (n) => (typeof n === "number" ? "A" + String(n).padStart(2, "0") : n), slug = (l) => String(l.n).toLowerCase(), name = (l) => l.titles.map(([n, t]) => (n === null ? t : `Ex ${n} · ${t}`));
export const lessonOf = (id) => { const m = /^a(\d\d)$/.exec(id); return m ? lessons.find((l) => l.n === +m[1] && l.exercises) : null; };
export const workHash = (l) => "work-a" + String(l.n).padStart(2, "0");
// Code inside a list item is indented in the source.
const item = (s) => { const [a, code] = s.split(/\n\s*```\w*\n/); return code === undefined ? inline(a) : inline(a) + md("```\n" + code.replace(/\n?\s*```\s*$/, "").replace(/^ {3}/gm, "") + "\n```"); };

// ---------------------------------------------------------------- what there is to do, and what is done
/** Every step of an assignment, in order: { key, kind, x }. Keys name the student's saved predictions, results, and answers. */
export function stepsOf(l) {
  const out = [];
  for (const x of l.exercises || []) {
    if (x.predict) out.push({ key: `${x.n}-p`, kind: "predict", x, parts: Array.from({ length: x.predict }, (_, i) => `${x.n}-p${i + 1}`) });
    x.runs.forEach((r, i) => { out.push({ key: `${x.n}-r${i + 1}`, kind: "run", x, r }); if (r.table) out.push({ key: `${x.n}-t`, kind: "table", x, parts: Array.from({ length: r.table.rows * r.table.cols.length }, (_, k) => `${x.n}-t${k + 1}`) }); });
    x.drills.forEach((d, i) => out.push({ key: `${x.n}-d${i + 1}`, kind: "drill", x, d, parts: d.say ? [`${x.n}-d${i + 1}s`] : [] }));
    x.breaks.forEach((d, i) => out.push({ key: `${x.n}-b${i + 1}`, kind: "break", x, d, parts: d.say ? [`${x.n}-b${i + 1}s`] : [] }));
    if (x.write) out.push({ key: `${x.n}-w`, kind: "write", x, parts: x.write.items.map((_, i) => `${x.n}-w${i + 1}`) });
  }
  (l.reflect || []).forEach((_, i) => out.push({ key: `a${l.n}-q${i + 1}`, kind: "reflect", parts: [`a${l.n}-q${i + 1}`] }));
  return out;
}
const filled = (w, k) => !!(w?.answers?.[k] || "").trim();
export function isDone(w, s) {
  const words = (s.parts || []).every((k) => filled(w, k));
  return s.kind === "run" || s.kind === "drill" || s.kind === "break" ? !!w?.did?.[s.key] && words : words;
}
// Study Drills go one at a time. A student locks in a prediction (did["8-d1p"]), which opens the editor for that drill. The run
// closes it again until the next prediction. A drill that was run can be opened once more to fix the change (did["8-d1"].open).
const drillKeys = (x) => x.drills.map((_, i) => `${x.n}-d${i + 1}`);
export const lockedIn = (w, k) => !!(w?.did?.[k + "p"] || w?.did?.[k]);
/** The drill the editor is open for, or undefined. */
export const activeDrill = (w, x) => drillKeys(x).find((k) => (w?.did?.[k] ? w.did[k].open : w?.did?.[k + "p"]));
export const nextDrill = (w, x) => drillKeys(x).find((k) => !w?.did?.[k]);
/** Is this file shut until the next prediction? Gives the drill that comes next. An exercise whose program does not work yet keeps its files open. */
export function waitsFor(l, w, file) {
  const mine = (l.exercises || []).filter((x) => x.programs.some((p) => p.file === file || (p.uses || []).includes(file)));
  if (mine.some((x) => !x.runs.every((_, i) => w?.did?.[`${x.n}-r${i + 1}`]) || activeDrill(w, x))) return null;
  return mine.map((x) => nextDrill(w, x)).find(Boolean) || null;
}
export const progress = (w, l) => { const s = stepsOf(l); return { got: s.filter((x) => isDone(w, x)).length, of: s.length }; };

const clean = (s) => s.replace(/0x[0-9a-f]+/g, "0x").replace(/[ \t]+$/gm, "").trimEnd();
/** Is this the output the assignment shows? null when it is, or what to tell the student. */
export function compare(r, text, status) {
  const out = clean(text), lines = out.split("\n");
  if (r.last) return lines[lines.length - 1].includes(r.last) && !(r.last.startsWith("6 ") && /failed/.test(lines[lines.length - 1])) ? null : { say: `The last line should say \`${r.last}\`.` };
  if ((status === "error") !== !!r.fails) return { say: status === "error" ? "It stopped with an error. The last line names it." : "" };
  if (r.lines) return lines.length === r.lines && lines.every((l, i) => l.startsWith(i + 1 + " ")) ? null : { say: `It should print ${r.lines} numbered lines.` };
  const loose = r.loose ? new RegExp(r.loose) : null, soft = (l) => (loose?.test(l) ? l.replace(/[\d.]+/g, "#").replace(/\s+/g, " ") : l), want = clean(r.expect).split("\n");
  const i = Array.from({ length: Math.max(want.length, lines.length) }, (_, k) => k).find((k) => soft(want[k] ?? "\0") !== soft(lines[k] ?? "\0"));
  return i === undefined ? null : { line: i + 1, want: want[i], got: lines[i] };
}
/** What a drill or a break printed that the program did not print before. An error is only its last line. */
export function changed(before, text, status) {
  const out = clean(text).split("\n"), last = out[out.length - 1];
  if (status === "error" && !/ in [\d.]+s\b/.test(last)) return last.slice(0, 400);
  if (status === "stopped") return "KeyboardInterrupt";
  if (/ in [\d.]+s\b/.test(last)) return last.replace(/=+/g, "").trim();
  const had = new Map(); for (const l of clean(before || "").split("\n")) had.set(l, (had.get(l) || 0) + 1);
  const fresh = out.filter((l) => { const c = had.get(l) || 0; if (c) had.set(l, c - 1); return !c; }), gone = [...had.values()].reduce((t, c) => t + c, 0);
  const s = fresh.slice(0, 12).join("\n").slice(0, 600); return s || (gone ? `${gone} line${gone === 1 ? "" : "s"} no longer print${gone === 1 ? "s" : ""}.` : "The same output as before.");
}

// ---------------------------------------------------------------- the list, and one assignment's page
export async function renderLessonList(view, api) {
  const w = await api.work().catch(() => null);
  view.innerHTML = `<section class="hero"><h1>Assignments</h1>
      <p class="muted">One for each class. You write and run the Python in the site's editor. At the command line bridge, the work moves to VS Code on your laptop.</p></section>
    ${datesPanel([...lessons.filter((l) => !l.test && !l.inclass).map((l) => ({ date: PYTHON_CLASS[l.n][2], name: `${id2(l.n)} · ${l.titles.map((t) => t[1]).join(" and ")}`, href: "#lesson-" + slug(l) })), ...PYTHON_TESTS.map((x) => ({ ...x, test: true }))])}
    ${UNITS.map(([u, title]) => `<section class="panel"><h2>${typeof u === "number" ? `Unit ${u} · ` : ""}${esc(title)}</h2><ol class="questlist lessons">${lessons.filter((l) => (l.unit ?? null) === u).map((l) => { const p = l.exercises ? progress(w, l) : null; return `<li><a href="#lesson-${slug(l)}"><span class="qdate">${id2(l.n)}<br><span class="small">${dayOf(PYTHON_CLASS[l.n][0])}</span></span><span class="qname">${name(l).map(esc).join("<br>")}</span><span class="qmeta">${l.where !== "site" ? `<span class="badge">${l.where === "game" ? "GameShell" : "VS Code"}</span>` : l.test ? '<span class="badge">In class</span>' : p.got === p.of ? '<span class="badge now">done</span>' : p.got ? `${p.got} of ${p.of} steps` : ""}</span></a></li>`; }).join("")}</ol></section>`).join("")}`;
}
export async function renderLesson(view, id, api) {
  const i = lessons.findIndex((l) => slug(l) === id); if (i < 0) { location.hash = "lessons"; return; }
  const l = lessons[i], prev = lessons[i - 1], next = lessons[i + 1], w = await api.work().catch(() => null), p = l.exercises ? progress(w, l) : null;
  const nav = `<nav class="questnav noprint"><a href="#lessons">All assignments</a><span>${prev ? `<a href="#lesson-${slug(prev)}">← ${id2(prev.n)}</a>` : ""}${next ? `<a href="#lesson-${slug(next)}">${id2(next.n)} →</a>` : ""}</span></nav>`;
  view.innerHTML = `<article class="quest">${nav}
    <section class="panel"><p class="small muted">${dayOf(PYTHON_CLASS[l.n][0])} · ${PYTHON_CLASS[l.n][1]} minutes</p><h1>${id2(l.n)} · ${name(l).map(esc).join(" and ")}</h1>
      <p><b>${l.points} points. ${l.test || l.inclass ? "In class." : `Due ${dayOf(PYTHON_CLASS[l.n][2])}, at the start of class.`}</b></p>${l.lead ? md(l.lead) : ""}
      <div id="lvideo" class="noprint"></div>
      ${l.exercises ? `<div class="row noprint"><a class="btn primary" href="#${workHash(l)}">Open the editor</a><span class="muted">${p.got} of ${p.of} steps done</span></div>` : ""}
      ${l.where === "game" ? (api.hasGame() ? '<div class="row noprint"><a class="btn primary" href="#missions">Open GameShell</a></div>' : '<p class="noprint"><b>GameShell is not on your account yet.</b> Ask to have it added.</p>') : ""}
      ${l.zip ? `<div class="row noprint"><button class="btn primary" id="lzip">Download my files</button><span class="small muted">Every program you wrote on the site, in one .zip file.</span></div>` : ""}</section>
    ${l.exercises ? `<section class="panel"><h2>In the editor</h2><ol>${l.exercises.map((x) => `<li><b>Ex ${x.n} · ${esc(x.title)}.</b> ${x.programs.map((q) => `<code>${esc(q.file)}</code>`).join(" and ")}${x.drills.length ? `, ${x.drills.length} Study Drills` : ""}${x.breaks.length ? `, ${x.breaks.length} ways to break it` : ""}${x.write ? ", and a write-up" : ""}</li>`).join("")}${l.reflect ? `<li><b>Reflection Questions.</b> ${l.reflect.length}</li>` : ""}</ol></section>` : ""}
    ${l.test ? '<section class="panel" id="ltest"></section>' : ""}
    ${l.laptop ? `<section class="panel laptop"><h2>${l.where === "game" ? "In the game" : "On your laptop"}</h2>${md(l.laptop)}</section>` : ""}
    <section class="panel"><h2>Grading</h2><div class="tablewrap"><table class="ctable"><thead><tr><th></th><th>Points</th></tr></thead><tbody>${l.grading.map(([t, k]) => `<tr><td>${inline(t)}</td><td>${k}</td></tr>`).join("")}</tbody></table></div>${l.gradingNote ? md(l.gradingNote) : ""}</section>${nav}</article>`;
  await videoSlot(view.querySelector("#lvideo"), typeof l.n === "number" ? l.n : 100 + +l.n.slice(1), api, `${id2(l.n)}, ${l.titles.map((t) => t[1]).join(" and ")}`, () => renderLesson(view, id, api));
  const z = view.querySelector("#lzip"); if (z) z.onclick = async () => { const now = await api.work(), files = Object.fromEntries(Object.entries(now?.files || {}).filter(([f, v]) => v.trim() && f !== "python_test.py")); if (!Object.keys(files).length) return api.toast("There is nothing to download yet."); api.zip("python-for-ai files.zip", files); };
  if (l.test) testPanel(view.querySelector("#ltest"), api);
}

// ---------------------------------------------------------------- the Python Test. Its files are never in this repository:
// a teacher adds them on the day, and they can be read only while the test is open.
export const TEST_ID = "a17t", TEST_FILES = ["python_test.py", "test_python_test.py", "weather.csv"];
async function testPanel(el, api) {
  let t = null; try { t = await api.getTest(); } catch (e) { /* closed, for a student */ }
  const student = `<h2>Python Test</h2><p><b>40 minutes. Closed notes. No copying from earlier exercises.</b></p>${t?.open ? `<div class="row"><a class="btn primary" href="#work-${TEST_ID}">Start the test</a></div>` : "<p>The test is not open yet. It opens here on test day.</p>"}`;
  if (!api.isTeacher()) { el.innerHTML = student; return; }
  el.innerHTML = `<h2>Python Test</h2><p>${t ? `The test files are here. The test is <b>${t.open ? "open" : "closed"}</b>.` : "The test files are not here yet."} Students can read them only while the test is open.</p>
    <div class="row">${t ? `<button class="btn primary" id="topen">${t.open ? "Close the test" : "Open the test"}</button><a class="btn" href="#work-${TEST_ID}">Try it</a>` : ""}<label class="btn">${t ? "Replace the files" : "Add the three files"}<input type="file" id="tfiles" multiple accept=".py,.csv" hidden></label></div>
    <p class="small muted" id="tmsg" role="status">They are <code>python_test.py</code>, <code>test_python_test.py</code>, and <code>weather.csv</code>, in the course folder under Assignments, A17 test files. Pick all three at once.</p>`;
  const say = (m) => { el.querySelector("#tmsg").textContent = m; }, save = async (d) => { try { await api.saveTest(d); testPanel(el, api); } catch (e) { say("Could not save: " + (e.message || e)); } };
  const o = el.querySelector("#topen"); if (o) o.onclick = () => save({ files: t.files, open: !t.open });
  el.querySelector("#tfiles").onchange = async (e) => { const list = [...e.target.files], missing = TEST_FILES.filter((f) => !list.some((x) => x.name === f)); if (missing.length) return say("Missing: " + missing.join(", ")); save({ open: false, files: Object.fromEntries(await Promise.all(TEST_FILES.map(async (f) => [f, await list.find((x) => x.name === f).text()]))) }); };
}
/** The test, in the shape of an assignment, for the editor. */
export const testLesson = (t) => ({ n: 17, id: TEST_ID, isTest: true, exercises: [], reflect: [], data: [], start: { "python_test.py": t.files["python_test.py"] }, given: { "test_python_test.py": t.files["test_python_test.py"], "data/weather.csv": t.files["weather.csv"] } });
export const testHTML = (l, w) => `<h1>Python Test</h1><p><b>40 minutes. Closed notes. No copying from earlier exercises.</b></p>
  <h2>Write the functions</h2><p><code>python_test.py</code> has functions with no bodies. Each docstring says what the function returns. Write the bodies. Do not change the names or the parameters.</p>
  <h2>The data</h2><p>The first rows of <code>data/weather.csv</code>:</p><pre class="code ap">${esc(l.given["data/weather.csv"].split("\n").slice(0, 5).join("\n"))}</pre><p>Some values are <code>NA</code>.</p>
  <h2>Run the tests</h2><p>Press <b>Run</b> as often as you like. Read the lines that start with <code>E</code>. What is here when the test closes is what is graded.</p>
  <p class="big-ok" id="tscore" ${w.test ? "" : "hidden"}>${w.test ? `<b>${w.test.got} of ${w.test.of} tests pass.</b>` : ""}</p>`;

// ---------------------------------------------------------------- beside the code
const box = (w, k, label, rows = 1, off = false) => `<textarea class="ans" data-ans="${k}" rows="${rows}" aria-label="${esc(label)}" ${off ? "readonly" : ""} spellcheck="true">${esc(w.answers?.[k] || "")}</textarea>`;
const tick = (on) => `<span class="tick ${on ? "on" : ""}" role="img" aria-label="${on ? "Done" : "Not done"}">${on ? "✓" : ""}</span>`;
export function lessonHTML(l, w, { watching = false } = {}) {
  const all = stepsOf(l), done = (k) => isDone(w, all.find((s) => s.key === k)), did = (k) => w.did?.[k], p = progress(w, l);
  const variants = (x, list, c) => `<ol class="variants">${list.map((d, i) => { const k = `${x.n}-${c}${i + 1}`, r = did(k); return `<li>${tick(done(k))}<div>${item(d.text)}
      ${c === "d" ? `<label class="small">Prediction</label>${box(w, k, `Prediction, drill ${i + 1}`, 1, lockedIn(w, k) || watching)}` : ""}
      ${watching ? "" : c === "b" ? `<button class="btn small" data-rec="${k}">${r ? "Run it again" : "Run it broken"}</button>` : !lockedIn(w, k) ? `<button class="btn small" data-lock="${k}">Lock it in</button>` : !r || r.open ? `<button class="btn small primary" data-rec="${k}">Run this drill</button>` : activeDrill(w, x) ? "" : `<button class="btn small ghost" data-again="${k}">Fix my change</button>`}
      ${r ? `<pre class="printed" aria-label="What printed">${esc(r.out)}</pre>` : ""}${d.say ? `<label class="small">${c === "d" ? "What you saw" : "In your words"}</label>${box(w, k + "s", "What you saw", 2, watching)}` : ""}</div></li>`; }).join("")}</ol>`;
  const back = (x) => (watching ? "" : `<p class="row"><button class="btn small ghost" data-back="${x.n}">Put my program back</button><span class="small muted">The way it was when the output matched.</span></p>`);
  const ex = (x) => `<section class="ex"><h2 class="exh">Ex ${x.n} · ${esc(x.title)}</h2>${x.pre ? md(x.pre) : ""}
    ${x.programs.map((q) => `<h3>${esc(q.head || "Type this")}</h3><p>${q.pre ? inline(q.pre) + " " : ""}Type it in <button class="linkish" data-open="${esc(q.file)}">${esc(q.file)}</button>.</p><pre class="code ap prog">${esc(q.code.trimEnd())}</pre>`).join("")}
    ${x.predict ? `<h3>${tick(done(x.n + "-p"))} Predictions</h3><div class="preds">${Array.from({ length: x.predict }, (_, i) => `<label>${i + 1}${box(w, `${x.n}-p${i + 1}`, `Prediction for line ${i + 1}`, 1, !!did(x.n + "-p") || !!did(x.n + "-r1") || watching)}</label>`).join("")}</div><p class="small muted">Your predictions lock the first time you run it.</p>` : ""}
    ${x.runs.map((r, i) => `${r.before ? md(r.before) : i === 0 && x.runNote ? `<p>${inline(x.runNote)}</p>` : ""}<pre class="code ap">${esc(r.cmd)}</pre>${i === 0 && x.typeNote ? md(x.typeNote) : ""}
      <h3>${tick(done(`${x.n}-r${i + 1}`))} You should see</h3>${r.see ? md(r.see) : r.expect !== undefined ? `<pre class="code ap">${esc(r.expect)}</pre>${r.loose ? "<p>The times will differ on every run. The array should be several times faster.</p>" : ""}` : md(x.see)}${r.after ? md(r.after) : ""}
      ${r.table ? `<h3>${tick(done(x.n + "-t"))} The six errors</h3><div class="tablewrap"><table class="ctable tb"><thead><tr><th>Run</th>${r.table.cols.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${Array.from({ length: r.table.rows }, (_, a) => `<tr><td>${a + 1}</td>${r.table.cols.map((c, b) => `<td>${box(w, `${x.n}-t${a * r.table.cols.length + b + 1}`, `Run ${a + 1}, ${c}`, 1, watching)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}`).join("")}
    ${x.seeTail ? md(x.seeTail) : ""}${x.note ? md(x.note) : ""}${x.after ? md(x.after) : ""}
    ${x.write ? `<h3>${tick(done(x.n + "-w"))} ${esc(x.write.title)}</h3><p>${inline(x.write.intro)}</p><ol>${x.write.items.map((q, i) => `<li>${inline(q)}${box(w, `${x.n}-w${i + 1}`, q, 2, watching)}</li>`).join("")}</ol>` : ""}
    ${x.drills.length ? `<h3>Study Drills</h3><p>${inline((x.drillIntro || "Write your prediction, make the change, and run it.").replace("Make one change, predict, and run.", "Predict, make one change, and run."))}</p><p>The editor is locked between drills. Press <b>Lock it in</b> under your prediction to open it. You cannot change the prediction after that.</p>${variants(x, x.drills, "d")}${x.drillOutro ? md(x.drillOutro) : ""}${back(x)}` : ""}
    ${x.breaks.length ? `<h3>Break It</h3><p>${inline(x.breakIntro || "Make one change, run it, read the last line of the error, and undo the change.")}</p>${variants(x, x.breaks, "b")}${x.breakOutro ? md(x.breakOutro) : ""}${back(x)}` : ""}
    ${x.csq?.length ? `<h3>Common Student Questions</h3>${x.csq.map(([q, a]) => `<details><summary>${inline(q)}</summary>${md(a)}</details>`).join("")}` : ""}</section>`;
  return `<p class="small"><a href="#lessons">All assignments</a> · <a href="#lesson-${l.n}">Assignment page</a></p><h1>${id2(l.n)}</h1><p class="small muted" id="stepcount">${p.got} of ${p.of} steps done</p>${l.lead ? md(l.lead) : ""}
    ${l.exercises.map(ex).join("")}
    ${l.reflect?.length ? `<section class="ex"><h2 class="exh">Reflection Questions</h2><ol class="variants">${l.reflect.map(([q, h], i) => `<li>${tick(done(`a${l.n}-q${i + 1}`))}<div>${inline(q)}<p class="small muted"><i>How to get it:</i> ${inline(h)}</p>${box(w, `a${l.n}-q${i + 1}`, `Answer to question ${i + 1}`, 3, watching)}</div></li>`).join("")}</ol></section>` : ""}
    ${l.test ? `<p class="row"><a class="btn" href="#lesson-17">Go to the Python Test</a></p>` : ""}`;
}

// ---------------------------------------------------------------- for the teacher
export const listScore = (w) => [...lessons.filter((l) => l.exercises).map((l) => ({ l, p: progress(w, l) })).filter(({ p }) => p.got).slice(-3).map(({ l, p }) => `${id2(l.n)} ${p.got}/${p.of}`), ...(w.test ? [`Python Test ${w.test.got}/${w.test.of}`] : [])].join(", ");
export function answersHTML(w, n) {
  const l = lessons.find((x) => x.n === n), a = (k) => esc(w.answers?.[k] || "") || '<span class="muted">blank</span>', p = progress(w, l), at = (r) => (r ? new Date(r.t).toLocaleString("en-US", { month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" }) : "");
  const rows = (x, list, c) => list.map((d, i) => { const k = `${x.n}-${c}${i + 1}`, r = w.did?.[k]; return `<tr><td>${item(d.text)}</td><td>${c === "d" ? a(k) : ""}${d.say ? `${c === "d" ? "<br>" : ""}<span class="small muted">In their words:</span> ${a(k + "s")}` : ""}</td><td>${r ? `<pre class="printed">${esc(r.out)}</pre><span class="small muted">${at(r)}${r.again ? `, run ${r.again + 1} times` : ""}</span>` : '<span class="muted">not run</span>'}</td></tr>`; }).join("");
  return `<p>${p.got} of ${p.of} steps done.</p>${l.exercises.map((x) => `<h3>Ex ${x.n} · ${esc(x.title)}</h3><p>${x.runs.map((r, i) => { const d = w.did?.[`${x.n}-r${i + 1}`]; return `<code>${esc(r.cmd)}</code> ${d ? `matched ${at(d)}` : "has not matched yet"}`; }).join("<br>")}</p>
    ${x.predict ? `<details><summary>${x.predict} predictions</summary><ol>${Array.from({ length: x.predict }, (_, i) => `<li>${a(`${x.n}-p${i + 1}`)}</li>`).join("")}</ol>${w.did?.[`${x.n}-r1`]?.full ? `<pre class="printed">${esc(w.did[`${x.n}-r1`].full)}</pre>` : ""}</details>` : ""}
    ${x.runs.filter((r) => r.table).map((r) => `<div class="tablewrap"><table class="ctable"><tbody>${Array.from({ length: r.table.rows }, (_, i) => `<tr><td>${i + 1}</td>${r.table.cols.map((_, b) => `<td>${a(`${x.n}-t${i * r.table.cols.length + b + 1}`)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}
    ${x.write ? `<ol>${x.write.items.map((q, i) => `<li><span class="muted">${inline(q)}</span><br>${a(`${x.n}-w${i + 1}`)}</li>`).join("")}</ol>` : ""}
    ${x.drills.length + x.breaks.length ? `<div class="tablewrap"><table class="ctable answers"><thead><tr><th>Change</th><th>Prediction</th><th>What printed</th></tr></thead><tbody>${rows(x, x.drills, "d")}${rows(x, x.breaks, "b")}</tbody></table></div>` : ""}`).join("")}
    <h3>Reflection Questions</h3><ol>${(l.reflect || []).map(([q], i) => `<li><span class="muted">${inline(q)}</span><br>${a(`a${l.n}-q${i + 1}`)}</li>`).join("")}</ol>
    <h3>Grading</h3><div class="tablewrap"><table class="ctable"><tbody>${l.grading.map(([t, k]) => `<tr><td>${inline(t)}</td><td>${k}</td></tr>`).join("")}</tbody></table></div>`;
}
export { TASK };
