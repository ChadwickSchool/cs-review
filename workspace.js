// The editor for the quests (AP CSA), the projects (Post AP I), and the assignments (Python for AI). Java is compiled and run by a
// server (algs-grader/server, its address in site.js). Python runs in the student's own browser (python-run.js), with no server. What makes it more than a text box:
//   * Text gets in by typing. Code can be moved around inside the workspace, and nothing can be pasted or dropped in from
//     outside, or copied out. See makeEditor's guard in editor.js.
//   * Every change is kept with its time (work/{id}/log), so a teacher can play back how the code was written.
//   * Leaving the page covers the editor until the student comes back. The time away is kept.
//   * A project's own files stay shut until the student's tests are accepted. The server decides that, and gives a pass it checks later.
// None of this can see a phone or a second computer. The playback is what shows code that was copied out by hand.
import { esc, makeEditor, hl, langOf } from "./editor.js";
import { md } from "./md.js";
import { quests } from "./course/csa-quests/index.js";
import { starters } from "./course/csa-quests/starters.js";
import { FINAL } from "./course/csa-final.js";
import { startPair, swapPair, endPair, watchPair, roleOf, partner } from "./pairs.js";
import { bst1, bst2 } from "./course/bst-work.js";
import { percolation } from "./course/percolation-work.js";
import { queues } from "./course/queues-work.js";
import { collinear } from "./course/collinear-work.js";
import { puzzle } from "./course/puzzle-work.js";
import { kdtree } from "./course/kdtree-work.js";
import { mystery, GROWTHS, MACHINES } from "./course/mystery-work.js";
import { counts, loopsOf } from "./course/counts-work.js";
import { faster } from "./course/faster-work.js";
import { eggs } from "./course/eggs-work.js";
import { sorts, twosorts, shell, shuffle, atwork, KINDS } from "./course/sorts-work.js";
import { merge, inversions, orders, fewest } from "./course/merge-work.js";
import { quick, select, equals, jars } from "./course/quick-work.js";
import { heap, heapsort, stream, meals } from "./course/heap-work.js";
import { table, words, ranktree, range } from "./course/table-work.js";
import { withFigures, mountFigures } from "./figures.js";
import { bytes, ITEMS, objectOf } from "./course/bytes-work.js";
import { reportGuide } from "./course/report-guide.js";
import { lessons, lessonOf, lessonHTML, stepsOf, isDone, lockedIn, activeDrill, nextDrill, waitsFor, progress, compare, changed, listScore, answersHTML, testLesson, testHTML, TEST_ID } from "./lessons-ui.js";
import { openGame } from "./game-ui.js";
import { prepare, addFiles, runPython, stopPython } from "./python-run.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inline = (s) => md(s).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
// The name "4b" is Part 2 of Project 4, as in PROJECT_DUE.
export const PROJECT_WORK = { 4: bst1, "4b": bst2, 6: percolation, 7: queues, 8: collinear, 9: puzzle, 10: kdtree };
// Labs. Those with lab: true (1, 2, 5, and 6) have no tests to write first. The others work like projects. The student writes one program, then answers questions about machines that only the server can run.
export const LAB_WORK = [mystery, counts, faster, eggs, bytes, sorts, twosorts, shell, shuffle, atwork, merge, inversions, orders, fewest, quick, select, equals, jars, heap, heapsort, stream, meals, table, words, ranktree, range];
const allProjects = Object.values(PROJECT_WORK).sort((a, b) => a.n - b.n || (a.part || 0) - (b.part || 0));
const projectOf = (task) => [...allProjects, ...LAB_WORK].find((p) => p.task === task);
const TASKS = { crawler: { course: "csa", title: "Quests" }, python: { course: "ml", title: "Assignments" }, ...Object.fromEntries(allProjects.map((p) => [p.task, { course: "dsa", title: `Project ${p.n}. ${p.title}` }])), ...Object.fromEntries(LAB_WORK.map((p) => [p.task, { course: "dsa", title: `Lab ${p.n}. ${p.title}` }])) };
// A project's gates: tests for one class, and the files they open. work.passes has the server's pass for each one that is open.
const openGates = (proj, work) => proj.gates.filter((g) => work?.passes?.[g.test]);
// Which project the teacher's pages show, for each course.
const picked = (course) => { const l = Object.keys(TASKS).filter((t) => TASKS[t].course === course); let t = ""; try { t = sessionStorage.getItem("work-task-" + course); } catch (e) {} return l.includes(t) ? t : l[0]; };
const pick = (course, t) => { try { sessionStorage.setItem("work-task-" + course, t); } catch (e) {} };
/** The files that make the crawler a student's own and belong to no quest. They open in the editor like a quest, as #work-game. */
const GAME = { n: 0, game: true, title: "Make the game yours", file: "my/character.txt my/spell.txt my/level.txt my/dialogue.txt" };
/** Asks the server for the game. files: what a student changed. scores: their table of high scores, kept apart from what they type. */
const edited = (work) => Object.fromEntries(Object.entries(work?.files || {}).map(([f, v]) => [f, started(v)]).filter(([f, v]) => v !== starters[f]));
// The checker skips a file that says NOT STARTED YET. The files no longer say it, and work saved before 12/25 may.
const started = (text) => String(text).replace("NOT STARTED YET", "");
/** A check on one quest always sends that quest's own files, so a student sees its rows from the first press. */
const forQuest = (work, q) => ({ ...(q.n > 0 ? Object.fromEntries((q.file.match(/(?:src\/mine|my)\/\w+\.(?:java|txt)/g) || []).filter((f) => starters[f] !== undefined).map((f) => [f, started(work.files[f] ?? starters[f])])) : {}), ...edited(work) });
const gameFiles = (work) => ({ ...edited(work), ...(work?.scores ? { "my/scores.txt": work.scores } : {}) });
async function askGame(ctx, files, body) {
  const url = ctx.runner(); if (!url) return { error: "Running code is not turned on yet." }; const token = await ctx.backend.token();
  return (await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: JSON.stringify({ task: "crawler", action: "play", sid: ctx.sid(), files, ...body }) })).json();
}
let closeGame = null;
export function leaveCrawler() { closeGame?.(); closeGame = null; }
/** The game on a page of its own. sid: the student whose classes it runs on, for a teacher. */
export async function renderGame(view, ctx, sid = "") {
  leaveCrawler(); view.innerHTML = '<p class="muted">Opening the crawler...</p>'; const at = location.hash, id = ctx.backend.workId(sid || ctx.sid(), "crawler");
  let work; try { work = await ctx.backend.loadWork(id); } catch (e) { view.innerHTML = '<section class="panel"><h1>Your work did not load</h1><p>Check the connection, then reload the page.</p></section>'; return; } if (location.hash !== at) return;
  const s = sid ? await ctx.backend.findStudent({ email: sid }).then((x) => x || (sid.startsWith("gh-") ? ctx.backend.findStudent({ ghId: sid.slice(3) }) : null)).catch(() => null) : null; if (location.hash !== at) return;
  view.innerHTML = `<section class="hero"><h1>${sid ? `The crawler, on ${esc(s?.name || s?.login || sid)}'s classes` : "The crawler"}</h1><p class="muted">${sid ? "Their classes, as they are saved now. Their scores do not change." : "The dungeon runs on the classes you have written so far. Every quest you finish puts one more of them in the game."}</p>
      ${sid ? `<div class="row"><a class="btn" href="#work-of-${encodeURIComponent(sid)}">Back to their work</a></div>` : '<div class="row"><a class="btn" href="#work-game">Change your character, spell, and level</a><a class="btn ghost" href="#quests">All quests</a></div>'}</section>
    <section class="gm-page" id="gmpage"></section>`;
  const files = gameFiles(work);
  closeGame = openGame($("#gmpage"), { who: sid ? "Their" : "Your", send: (b) => askGame(ctx, files, b), ended: async (scores) => { if (sid || !work) return; files["my/scores.txt"] = scores; try { const { id: _, ...now } = await ctx.backend.loadWork(id); await ctx.backend.saveWork(id, { ...now, scores }); } catch (e) { console.error(e); } } });
}
export const yoursText = (q) => q.yours.body;
const clock = (ms) => { const s = Math.round(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : m ? `${m} min${m < 5 && s % 60 ? ` ${s % 60} s` : ""}` : `${s} s`; };
const when = (t) => (t ? new Date(t).toLocaleString("en-US", { weekday: "short", month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" }) : "");
const base = (f) => f.split("/").pop();

// ---------------------------------------------------------------- the quest's words
/** Each step ends with Check and the rows that pass by then. They were run on the checker one step at a time, so change a step and its rows together. */
export const steps = (q) => q.steps;
export function questFiles(q) {
  const f = [...(q.file.match(/(?:src\/mine|my)\/\w+\.(?:java|txt)/g) || []), ...(q.challenge?.file?.match(/(?:src\/mine|my)\/\w+\.(?:java|txt)/g) || [])];
  return [...new Set(f)].filter((x) => starters[x] !== undefined);
}

// ---------------------------------------------------------------- keeping what was typed
/** The one change between two texts: [where, how many characters were taken out, what was put in]. */
export function diff(a, b) {
  let i = 0; const n = Math.min(a.length, b.length); while (i < n && a[i] === b[i]) i++;
  let j = 0; while (j < n - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  return [i, a.length - i - j, b.slice(i, b.length - j)];
}
export const apply = (text, [at, del, ins]) => text.slice(0, at) + ins + text.slice(at + del);

let live = null; // the workspace on screen

// ---------------------------------------------------------------- no copying from the pages a student works from
export function shield(on, toast) {
  document.body.classList.toggle("nocopy", on);
  if (shield.on === on) return; shield.on = on;
  const f = on ? "addEventListener" : "removeEventListener";
  shield.stop ||= (e) => { if (e.target.closest?.("input, textarea") && e.type !== "contextmenu") return; e.preventDefault(); if (e.type === "copy" || e.type === "beforeprint") toast("Copying is turned off on this page."); if (live && e.type === "copy") live.blocked("copy", 0); };
  shield.keys ||= (e) => { const k = (e.key || "").toLowerCase(); if ((e.ctrlKey || e.metaKey) && ["p", "s", "u"].includes(k)) { e.preventDefault(); e.stopPropagation(); } };
  for (const t of ["copy", "cut", "contextmenu", "dragstart"]) document[f](t, shield.stop, true);
  document[f]("keydown", shield.keys, true);
}

// ---------------------------------------------------------------- the workspace
export async function leave() { if (!live) return; const l = live; live = null; l.stop(); await l.flush(); document.body.classList.remove("working"); }

/** id: "q18" for a quest, "percolation" for the project, "a05" for an assignment, "a17t" for the Python Test. */
export async function renderWork(view, id, ctx) {
  await leave();
  const q = id === "game" ? GAME : id === "final" ? FINAL : /^q\d+$/.test(id) ? quests.find((x) => x.n === +id.slice(1)) : null, proj = q ? null : projectOf(id);
  let les = lessonOf(id);
  if (id === TEST_ID) { const t = await ctx.getTest().catch(() => null); if (!t || (!t.open && !ctx.isTeacher())) { ctx.toast("The Python Test is not open."); location.hash = "lesson-17"; return; } les = testLesson(t); }
  if (!q && !proj && !les) { location.hash = "home"; return; }
  const task = q ? "crawler" : les ? "python" : proj.task, sid = ctx.sid(), wid = ctx.backend.workId(sid, task), start = q ? starters : les ? les.start || {} : proj.starters;
  view.innerHTML = '<p class="muted">Opening your work...</p>';
  let work, pair = null, mate = null, role = "solo", mwid = "";
  try {
    if (!ctx.isTeacher()) pair = await ctx.backend.getPairOf(sid, task); role = roleOf(pair, sid); if (role === "solo") pair = null;
    work = await ctx.backend.loadWork(wid);
    if (role === "driver" || role === "navigator") {
      const code = await ctx.backend.loadLive(pair.id, "code"); if (code) work = { ...work, files: JSON.parse(code.files) };
      if (role === "driver") { mwid = ctx.backend.workId(partner(pair, sid), task); mate = await ctx.backend.loadWork(mwid); if (mate) delete mate.id; }
    }
  } catch (e) { view.innerHTML = '<section class="panel"><h1>Your work did not load</h1><p>Check the connection, then reload the page. Nothing was lost.</p></section>'; return; }
  const fresh = !work;
  // What was typed in the last moments before the page closed, if it did not reach the server (keep, below).
  let late = null; const DRAFT = "cs-review-unsaved:" + wid;
  try { late = JSON.parse(localStorage.getItem(DRAFT) || "null"); localStorage.removeItem(DRAFT); } catch (e) { /* storage blocked */ }
  if (late && (role === "wait" || role === "navigator" || late.pair !== (pair ? pair.id : "") || late.at <= (work?.updated || 0))) late = null;
  if (late) work = { ...work, files: late.files, ...(late.answers ? { answers: late.answers } : {}) };
  work = { sid, task, files: {}, passes: {}, runs: [], away: [], blocked: { n: 0, last: 0 }, ms: 0, n: 0, started: Date.now(), ...work }; delete work.id;
  const lab = proj?.lab ? (work.lab ||= { set: sid, round: {}, done: {}, got: 0, log: [] }) : null, labNow = () => work.lab;
  const text = (f) => work.files[f] ?? start[f] ?? "";
  const ownClass = () => q?.n === 26 || q?.final;   // a file for a class the student names
  const names = () => (les ? (les.isTest ? ["python_test.py"] : [...new Set(les.exercises.flatMap((x) => x.programs.flatMap((p) => [...(p.uses || []), p.file])))].sort((a, b) => order(a) - order(b))) : q ? [...questFiles(q), ...(ownClass() ? Object.keys(work.files).filter((f) => start[f] === undefined) : [])] : Object.keys(start));
  const order = (f) => { const k = les.exercises.flatMap((x) => x.programs.map((p) => p.file)).indexOf(f); return k < 0 ? 99 : k; };
  const gateOf = (f) => proj?.gates.find((g) => g.test + ".java" === f), isOpen = (g) => !!work.passes[g.test], allOpen = () => proj.gates.every(isOpen);
  const shut = (f) => !!proj && !lab && !gateOf(f) && !proj.gates.some((g) => isOpen(g) && g.opens.includes(f));
  const watching = role === "navigator" || role === "wait", other = pair ? pair.names[partner(pair, sid)] || "your partner" : "";
  let closePlay = null, follow = true, seq = 0, pushing = null, ran = 0, stops = [];
  let file = names()[0], ed = null, events = late ? [...(work.updated === late.base ? [] : late.sent), ...late.ev] : [], dirty = !!late, sent = [], slow = false, last = Date.now(), typing = 0, toldAway = 0, awayAt = 0, running = false;

  document.body.classList.add("working");
  view.innerHTML = `<div class="wk">
    <section class="wk-read" aria-label="Instructions" id="wkread"></section>
    <section class="wk-code${role === "solo" ? "" : " paired"}" aria-label="${watching ? "The code" : "Your code"}">
      ${role === "solo" ? "" : '<div class="wk-pair" id="wkpair"></div>'}
      <div class="wk-tabs" role="tablist" id="wktabs"></div>
      <div class="wk-ed"><div class="wk-lock" id="wklock" role="status" hidden></div><div id="wked"></div></div>
      <div class="wk-bar" id="wkbar"></div>
      <div class="wk-out" id="wkout" role="status" tabindex="0" aria-label="Results"></div>
      <div class="wk-away" id="wkaway" hidden><div><h2>You left this page</h2><p id="wkawaytext"></p><button class="btn primary big" id="wkback">Continue</button></div></div>
    </section></div>`;

  // ---- what to read
  function read() {
    const el = $("#wkread");
    if (les) return readLesson(el);
    if (lab) return readLab(el);
    if (q?.game) el.innerHTML = `<p class="small"><a href="#quests">All quests</a> · <a href="#game">The crawler</a></p><h1>${esc(q.title)}</h1><p>These files are not graded. The lines that start with <code>//</code> in each one say what goes in it.</p>
      <ul><li><code>character.txt</code> is your character, who joins Rook and Mote.</li><li><code>spell.txt</code> is your spell. It is number 4 in the spell book.</li><li><code>level.txt</code> is your own level. It comes after level 3, and you can start on it. Quests 36 to 40 use it too.</li><li><code>dialogue.txt</code> is what the person on your level says. Put an <code>N</code> on the level first.</li></ul>
      <p>Press <b>Play</b> to see a change. If a file has a mistake, the game says so in its messages.</p>`;
    else if (q?.final) el.innerHTML = `<p class="small"><a href="#quests">All quests</a> · <a href="#game">The crawler</a></p><h1>Final project · ${esc(q.title)}</h1>${md(q.body)}`;
    else if (q) el.innerHTML = `<p class="small"><a href="#quests">All quests</a> · <a href="#quest-${q.n}">Quest page</a></p><h1>Quest ${q.n} · ${esc(q.title)}</h1><p>${inline(q.intro)}</p>
      <h2>What you write</h2>${md(q.write)}<h2>Steps</h2><ol class="qsteps">${steps(q).map((s) => `<li>${md(s)}</li>`).join("")}</ol>
      ${q.yours ? `<h2>Yours · ${esc(q.yours.title)}</h2>${md(yoursText(q))}` : ""}
      <h2>Hints</h2>${q.start.map((h, k) => `<details${k ? " hidden" : ""}><summary>Hint ${k + 1}</summary><div>${md(h)}</div></details>`).join("")}
      <h2>Challenge · ${esc(q.challenge.title)}</h2><p class="small muted">Extra. Not graded.</p>${md(q.challenge.body)}`;
    else el.innerHTML = `<p class="small"><a href="#projects">All projects</a>${proj.label ? "" : ` · <a href="#project-${proj.n}">Project page</a>`}</p><h1>${proj.label || `Project ${proj.n}`} · ${esc(proj.title)}</h1>
      <ol class="wk-stages">${proj.gates.map((g) => { const many = proj.gates.length > 1 || proj.label, o = isOpen(g), next = !o && g === proj.gates.find((x) => !isOpen(x)); return `<li class="${o ? "done" : next ? "now" : ""}">${many ? `Tests for ${g.cls}` : "Write tests"}</li><li class="${o ? (work.best >= 100 ? "done" : "now") : ""}">${many ? g.opens.map((f) => f.replace(".java", "")).join(", ") : "Write the project"}</li>`; }).join("")}<li class="${work.best >= 100 ? "done" : ""}">Pass the hidden tests</li></ol>
      ${proj.teach ? `<details class="teach" ${openGates(proj, work).length ? "" : "open"}><summary>How it works</summary><div>${withFigures(md(proj.teach))}</div></details>` : ""}
      ${proj.gates.filter((g, k, l) => isOpen(g) || g === l.find((x) => !isOpen(x))).sort((a, b) => isOpen(b) - isOpen(a) || (isOpen(a) ? proj.gates.indexOf(b) - proj.gates.indexOf(a) : 0)).map((g) => md(isOpen(g) ? g.building : g.testing)).join("<hr>")}<h2>What it promises</h2>${md(proj.read)}`;
    mountFigures(el); $$("details:not(.teach, .ask)", el).forEach((d, k, all) => d.addEventListener("toggle", () => { if (d.open && all[k + 1]) all[k + 1].hidden = false; }));
  }
  // ---- a lab: the program, then the questions. work.lab has what is done. In Lab 1 it also has how many times each machine was replaced.
  const num = (x) => Math.round(x).toLocaleString("en-US");
  const kindName = (k) => KINDS.find(([x]) => x === k)?.[1] || k;
  function readLab(el) {
    const y = el.scrollTop, asked = $$("details", el).map((d) => d.open), on = document.activeElement?.dataset?.lab, L = labNow(), off = watching ? "disabled" : "", a = work.answers || {}, best = (n, of, what) => (n ? `. Best so far: ${n} of ${of}${what}` : "");
    const grow = (id, label, list, first = "grows like") => `<select data-lab="${id}" aria-label="${label}" ${off}><option value="">${first}</option>${list.map(([k, t]) => `<option value="${k}" ${a[id] === k ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
    const box = (m, hint, label) => `<input data-lab="${m}p" value="${esc(a[m + "p"] || "")}" placeholder="${hint}" aria-label="${label}" autocomplete="off" inputmode="decimal" ${off}>`, lock = `<button class="btn small" ${off}>Lock it in</button>`;
    // Each lab has two parts: a name, the points, what the student works on, and whether it is done.
    const parts = {
      mystery: () => [{ name: "Your program", points: "40 points" + best(L.got, 16, " tests"), done: L.got === 16 },
        { name: "Your machines", points: "12 points each", done: MACHINES.every((m) => L.done[m]), html: `<div class="labs">${MACHINES.map((m) => { const d = L.done[m]; return d
          ? `<div class="lab done"><b>${m}</b><span>${esc(d.was)}${d.steps ? `. You said ${num(d.guess)}. It takes ${num(d.steps)}.` : ""}</span></div>`
          : `<form class="lab" data-m="${m}"><b>${m}</b>${grow(m + "g", `How machine ${m} grows`, GROWTHS.filter(([k]) => m !== "E" || ["n", "n2", "n3"].includes(k)))}${m === "E" ? "" : box(m, "steps at 1,048,576", `Steps machine ${m} takes at 1,048,576`)}${lock}</form>`; }).join("")}</div>` }],
      sorts: () => [{ name: "Your program", points: "40 points" + best(L.got, 16, " tests"), done: L.got === 16 },
        { name: "Your sorts", points: "12 points each", done: MACHINES.every((m) => L.done[m]), html: `<div class="labs">${MACHINES.map((m) => { const d = L.done[m]; return d
          ? `<div class="lab done"><b>${m}</b><span>${esc(kindName(d.was))}. You said ${num(d.guess)}. It takes ${num(d.steps)}.</span></div>`
          : `<form class="lab" data-m="${m}"><b>${m}</b>${grow(m + "g", `Which sort ${m} is`, KINDS, "this is")}${box(m, "compares for 1,000,000 in order", `Compares sort ${m} takes for 1,000,000 numbers in order`)}${lock}</form>`; }).join("")}</div>` }],
      counts: () => [{ name: "Your formulas", points: "80 points" + best(L.got, 16, " tests"), done: L.got === 16, before: `<h2>Your loops</h2>${loopsOf(L.set).map((c, k) => `<h3>Loop ${k + 1}</h3><pre class="code">${hl(c)}</pre>`).join("")}` },
        { name: "Order of growth", points: "20 points" + best(L.right, 8, ""), done: L.right === 8, html: `<form id="growths"><div class="labs two">${[1, 2, 3, 4, 5, 6, 7, 8].map((k) => `<label class="lab"><span>Loop ${k}</span>${grow(k + "g", `How loop ${k} grows`, GROWTHS)}</label>`).join("")}</div><button class="btn" ${off}>Check the growths</button></form>` }],
      bytes: () => [{ name: "Six objects", points: "8 points each", done: ITEMS.every((m) => L.done[m]), html: ITEMS.map((m) => { const d = L.done[m], o = objectOf(L.set, +m, L.round[m] || 0); return `<h3>${m}. ${esc(o.title)}</h3><pre class="code">${hl(o.code)}</pre>${d
          ? `<div class="labs"><div class="lab done"><b>${num(d.steps)}</b><span>${esc(d.was)}.</span></div></div>` : `<p>${inline(o.ask)}</p><div class="labs"><form class="lab" data-m="${m}">${box(m, "bytes", `Bytes for ${o.title}`)}${lock}</form></div>`}`; }).join("") },
        { name: "A smaller class", points: "52 points" + best(L.part, 52, ""), done: L.part === 52 }],
    }[proj.task](), now = parts.findIndex((p) => !p.done);
    el.innerHTML = `<p class="small"><a href="#projects">All projects</a></p><h1>Lab ${proj.n} · ${esc(proj.title)}</h1>
      <ol class="wk-stages">${parts.map((p, k) => `<li class="${p.done ? "done" : k === now ? "now" : ""}">${p.name}</li>`).join("")}</ol>${withFigures(md(proj.read))}
      ${parts.map((p, k) => `${p.before || ""}<h2>Part ${k + 1}. ${p.name}</h2><p class="small muted">${p.points}</p>${md(k ? proj.part2 : proj.part1)}${p.html || ""}`).join("")}
      <p><b>Score: ${proj.score(L)} of 100.</b></p>`;
    mountFigures(el); $$("details", el).forEach((d, k) => { d.open = !!asked[k]; });
    $$("[data-lab]", el).forEach((t) => (t.oninput = () => { (work.answers ||= {})[t.dataset.lab] = t.value; dirty = true; push(); }));
    $$("form.lab", el).forEach((f) => (f.onsubmit = (e) => { e.preventDefault(); lockIn(f.dataset.m); }));
    const g = $("#growths", el); if (g) g.onsubmit = (e) => { e.preventDefault(); if (running || watching) return; const l = [1, 2, 3, 4, 5, 6, 7, 8].map((k) => work.answers?.[k + "g"] || ""), k = l.indexOf(""); if (k >= 0) return ctx.toast(`Pick a growth for loop ${k + 1} first.`); run("growth", "Checking the growths", { growths: l }); };
    if (on) $(`[data-lab="${on}"]`, el)?.focus(); el.scrollTop = y;
  }
  /** What a student typed as a number: 12,345 or 1.2e9 or 3.4 * 10^12. */
  const asNumber = (s) => { const m = String(s || "").replace(/[,\s_]/g, "").match(/^(\d+\.?\d*|\.\d+)(?:e\+?(\d+)|[x*×]10\^?(\d+))?$/i); return m ? +m[1] * 10 ** +(m[2] || m[3] || 0) : NaN; };
  function lockIn(m) {
    if (running || watching) return; const a = work.answers || {}, guess = asNumber(a[m + "p"]);
    if (proj === bytes) return guess > 0 ? run("lock", `Checking your answer for number ${m}`, { machine: m, guess }) : ctx.toast("Write a number of bytes first.");
    if (!a[m + "g"]) return ctx.toast(proj === sorts ? `Pick which sort ${m} is first.` : `Pick how machine ${m} grows first.`);
    if ((m !== "E" || proj === sorts) && !(guess > 0)) return ctx.toast("Write your prediction as a number, such as 12,345,678 or 1.2e7.");
    run("lock", `Checking your answer for ${proj === sorts ? "sort" : "machine"} ${m}`, { machine: m, growth: a[m + "g"], ...(m === "E" && proj !== sorts ? {} : { guess }) });
  }
  /** Keeps what the server said about a program or an answer. */
  function labResult(r) {
    const L = labNow();
    if (r.program) L.got = Math.max(L.got || 0, r.got); if (r.part !== undefined) L.part = Math.max(L.part || 0, r.part);
    if (r.locked) {
      const m = r.locked, k = { t: Date.now(), m, said: r.said, was: r.was, ok: r.ok, ...(r.steps ? { guess: r.guess, steps: r.steps } : {}) }; L.log = [...(L.log || []), k].slice(-60);
      if (r.ok) L.done[m] = k; else L.round[m] = (L.round[m] || 0) + 1; for (const x of ["g", "p"]) delete work.answers?.[m + x];
    }
    if (r.growth) L.right = Math.max(L.right || 0, r.right);
    if (r.program || r.locked || r.growth) work.best = Math.max(work.best || 0, proj.score(L));
  }
  // ---- an assignment: predictions, results, and answers are kept in the work, beside the files
  function readLesson(el) {
    const y = el.scrollTop, on = document.activeElement?.dataset?.ans, at = document.activeElement?.selectionStart, open = $$("details", el).map((d) => d.open);
    el.innerHTML = les.isTest ? testHTML(les, work) : lessonHTML(les, work, { watching });
    $$("details", el).forEach((d, k) => { d.open = !!open[k]; });
    $$("[data-ans]", el).forEach((t) => {
      const grow = () => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; }; if (t.value) grow();
      t.oninput = () => { (work.answers ||= {})[t.dataset.ans] = t.value; dirty = true; grow(); const now = Date.now(); if (now - typing < 60000) work.ms += now - typing; typing = now; const s = $("#wksaved"); if (s && !slow) s.textContent = "Saving..."; count(); };
      if (!ctx.isTeacher()) for (const k of ["paste", "drop"]) t.addEventListener(k, (e) => { e.preventDefault(); e.stopPropagation(); blocked(k, (e.clipboardData?.getData("text/plain") || "").length); });
      if (t.dataset.ans === on) { t.focus(); try { t.setSelectionRange(at, at); } catch (e) {} }
    });
    $$("[data-open]", el).forEach((b) => (b.onclick = () => { openFile(b.dataset.open); }));
    $$("[data-lock]", el).forEach((b) => (b.onclick = () => predicted(b.dataset.lock)));
    $$("[data-again]", el).forEach((b) => (b.onclick = () => { work.did[b.dataset.again].open = Date.now(); openDrill(b.dataset.again); }));
    $$("[data-rec]", el).forEach((b) => (b.onclick = () => record(b.dataset.rec)));
    $$("[data-back]", el).forEach((b) => (b.onclick = () => putBack(les.exercises.find((x) => x.n === +b.dataset.back))));
    el.scrollTop = y;
  }
  const count = () => { const p = progress(work, les), el = $("#stepcount"); if (el) el.textContent = `${p.got} of ${p.of} steps done`; };
  const mainCmd = (f) => les.isTest ? "uv run pytest test_python_test.py" : les.exercises.flatMap((x) => x.programs).find((p) => p.file === f)?.cmd.replace(/^(uv run \w+\.py) .*$/, "$1") || `uv run ${f}`;
  let cmd = "";
  function openFile(f) { if (f !== file) { file = f; cmd = mainCmd(f); tabs(); show(); bar(); push(); } ed.textarea.focus(); }
  const filesOf = (x) => x.programs.flatMap((p) => [...(p.uses || []), p.file]);
  const readyFor = (x) => x.runs.every((_, i) => work.did?.[`${x.n}-r${i + 1}`]);
  const drillName = (key) => `Study Drill ${key.match(/\d+$/)[0]}`, waiting = () => (les && !les.isTest ? waitsFor(les, work, file) : null);
  const toPrediction = (key) => { const t = $(`[data-ans="${key}"]`); t.scrollIntoView({ block: "center" }); t.focus({ preventScroll: true }); };
  /** The prediction is final, and the editor opens for that drill. */
  function predicted(key) {
    if (running || watching) return; const x = stepsOf(les).find((k) => k.key === key).x, on = activeDrill(work, x);
    if (!readyFor(x)) return ctx.toast(`First run Ex ${x.n} and match the output.`);
    if (on) return ctx.toast(`Run ${drillName(on)} first.`);
    if (!(work.answers?.[key] || "").trim()) { ctx.toast("Write your prediction first."); return toPrediction(key); }
    (work.did ||= {})[key + "p"] = { t: Date.now() }; openDrill(key);
  }
  /** Shows the editor open for a drill, here and on a partner's screen, and saves. */
  function openDrill(key) {
    const x = stepsOf(les).find((k) => k.key === key).x; if (!filesOf(x).includes(file)) { file = x.programs[x.programs.length - 1].file; cmd = mainCmd(file); tabs(); bar(); }
    if (mate) Object.assign(mate, { answers: { ...mate.answers, ...work.answers }, did: { ...mate.did, ...work.did } });
    dirty = true; push(); readLesson($("#wkread")); show(); ed.textarea.focus(); flush();
  }
  /** Runs what is in the editor and keeps what it printed as the result of one drill or break. */
  function record(key) {
    const s = stepsOf(les).find((k) => k.key === key), x = s.x, mine = filesOf(x);
    if (!readyFor(x)) return ctx.toast(`First run Ex ${x.n} and match the output.`);
    if (s.kind === "drill" && !lockedIn(work, key)) return predicted(key);
    if (s.kind === "break" && nextDrill(work, x)) return ctx.toast("Finish the Study Drills first.");
    if (s.d.edit && mine.every((f) => work.good?.[f] === undefined || text(f).trimEnd() === work.good[f].trimEnd())) return ctx.toast("Make the change in the editor first.");
    if (!mine.includes(file)) { file = x.programs[x.programs.length - 1].file; cmd = mainCmd(file); tabs(); show(); bar(); }
    runCommand(key);
  }
  function putBack(x) { let n = 0; for (const f of filesOf(x)) { const g = work.good?.[f]; if (g !== undefined && g !== text(f)) { change(f, g); n++; } } if (n) show(); ctx.toast(n ? "Your program is back the way it was." : readyFor(x) ? "Nothing has changed." : "The output has not matched yet, so there is nothing to put back."); }
  /** A run, with a line to type in when the program asks. A program that asks starts again with everything typed so far. */
  async function runCommand(key, typed = []) {
    if (running || watching) return; const line = (cmd.trim() || mainCmd(file)).replace(/\s+/g, " "), x = les.exercises.find((e) => e.predict && e.runs[0].cmd === line);
    if (x && !isDone(work, stepsOf(les).find((s) => s.key === x.n + "-p"))) { ctx.toast(`Fill in all ${x.predict} predictions first.`); $$(`[data-ans^="${x.n}-p"]`).find((t) => !t.value.trim())?.focus(); return; }
    if (x && !work.did?.[x.n + "-p"]) { (work.did ||= {})[x.n + "-p"] = { t: Date.now() }; dirty = true; readLesson($("#wkread")); }
    if (les.isTest && !ctx.isTeacher()) { const t = await ctx.getTest().catch(() => null); if (!t?.open) { ctx.toast("The test is closed."); await flush(); location.hash = "lesson-17"; return; } }
    running = true; bar(); const out = $("#wkout"); if (!typed.length) { out.innerHTML = `<p class="muted">Running...</p>`; flush(); }
    const files = les.isTest ? { "python_test.py": text("python_test.py") } : Object.fromEntries([...new Set([...Object.keys(work.files).filter((f) => f !== "python_test.py"), ...names()])].map((f) => [f, text(f)]));
    let shownAt = Date.now(); const see = (t) => { if (Date.now() - shownAt < 250) return; shownAt = Date.now(); out.innerHTML = `<pre>${esc(t.slice(-20000))}</pre>`; out.scrollTop = out.scrollHeight; };
    const r = await runPython({ command: line, files, typed }, { see, note: (p) => { out.innerHTML = p === null ? `<p class="muted">Running...</p>` : `<p class="muted">Loading ${esc({ numpy: "NumPy", matplotlib: "Matplotlib", pytest: "pytest" }[p] || p)}. The first time can take half a minute...</p>`; } });
    running = false; if (live !== me) return; bar();
    if (r.status === "input") {
      out.innerHTML = `<pre>${esc(r.text)}<input class="stdin" aria-label="Type what the program asked for, then press Enter" autocomplete="off" spellcheck="false"></pre><p class="small muted">The program is waiting. Type, then press Enter.</p>`; out.classList.remove("bad");
      const i = $(".stdin", out); i.focus(); i.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); runCommand(key, [...typed, i.value]); } }; return;
    }
    if (r.status === "broken") { out.innerHTML = "<p><b>Python did not load.</b> Check the connection, then press Run again. Your work is saved.</p>"; return; }
    finish(r, line, key);
  }
  function finish(r, line, key) {
    const did = (work.did ||= {}), now = Date.now(), ran = (n, ok) => { work.runs.push({ t: now, a: line, ok }); if (work.runs.length > 400) work.runs.shift(); };
    let say = "", good = r.status === "ok";
    if (les.isTest) {
      const last = r.text.trimEnd().split("\n").pop(), num = (w) => +(last.match(new RegExp(`(\\d+) ${w}`))?.[1] || 0), got = num("passed"), of = Math.max(got + num("failed"), 6);
      work.test = { got, of, t: now }; good = got === of; ran(line, good); const el = $("#tscore"); if (el) { el.hidden = false; el.innerHTML = `<b>${got} of ${of} tests pass.</b>`; }
    } else if (key) {
      const s = stepsOf(les).find((k) => k.key === key), base = s.x.runs.findIndex((k) => k.cmd === line), i = base < 0 ? s.x.runs.length - 1 : base, before = s.x.runs[i].expect ?? did[`${s.x.n}-r${i + 1}`]?.full;
      const was = did[key]; did[key] = { t: now, out: changed(before, r.text, r.status), ...(was && s.kind === "drill" ? { again: (was.again || 0) + 1 } : {}) }; ran(line, good); good = true; say = `<p class="big-ok">Kept as <b>${key.includes("-d") ? "Study Drill" : "Break It"} ${key.match(/\d+$/)[0]}</b>. ${s.kind === "drill" && nextDrill(work, s.x) ? `The editor is locked. Lock in your prediction for ${drillName(nextDrill(work, s.x))} to open it.` : ""} Undo the change before the next one, unless the assignment says to leave it.</p>`;
      if (s.kind === "drill" && !isDone(work, s)) say += "<p>Now write what you saw.</p>";
    } else {
      const tries = les.exercises.flatMap((x) => x.runs.map((k, i) => ({ x, k, id: `${x.n}-r${i + 1}` }))).filter(({ k }) => k.cmd === line.replace(/\s+/g, " ")).map((e) => ({ ...e, off: compare(e.k, r.text, r.status) }));
      const hit = tries.find((e) => !e.off); ran(line, hit ? true : good);
      if (hit) { const fresh = !did[hit.id]; if (fresh || hit.k.last) { (work.good ||= {}); for (const f of filesOf(hit.x)) work.good[f] = text(f); } if (fresh) did[hit.id] = { t: now, ...(hit.k.lines ? { full: r.text.slice(0, 4000) } : {}) }; good = true; say = `<p class="big-ok"><b>${hit.k.lines ? `${hit.k.lines} lines. Compare them with your predictions.` : hit.k.last ? `The last line says ${esc(hit.k.last)}.` : "The output matches."}</b>${readyFor(hit.x) && nextDrill(work, hit.x) && !activeDrill(work, hit.x) ? ` The editor is locked. Lock in your prediction for ${drillName(nextDrill(work, hit.x))} to open it.` : ""}</p>`; }
      else if (tries.length && !did[tries[tries.length - 1].id]) { const o = tries.find((e) => !did[e.id])?.off; if (o) say = o.line ? `<p><b>Not the same yet.</b> Look at line ${o.line} of the output.</p><table class="two"><tr><th>Yours</th><td><code>${o.got === undefined ? "nothing" : esc(o.got) || "a blank line"}</code></td></tr><tr><th>Expected</th><td><code>${o.want === undefined ? "nothing" : esc(o.want) || "a blank line"}</code></td></tr></table>` : o.say ? `<p>${inline(o.say)}</p>` : ""; }
    }
    dirty = true; const pics = (r.wrote || []).filter((f) => f.png).map((f) => ({ name: f.name, url: f.url || dataURL(f.png) })), docs = (r.wrote || []).filter((f) => !f.png);
    const shown = { py: 1, ok: good, say, text: r.text.slice(0, 60000), pics, docs };
    if (mate) { Object.assign(mate, { answers: { ...mate.answers, ...work.answers }, did: { ...mate.did, ...did }, good: work.good, runs: [...(mate.runs || []), { t: now, a: line, ok: good, pair: 1 }].slice(-400) }); const small = JSON.stringify(shown).length < 700000 ? shown : { ...shown, pics: [] }; ctx.backend.saveLive(pair.id, "result", { r: JSON.stringify(small), label: "Running", at: now }).catch(() => {}); ctx.backend.saveLive(pair.id, "code", { files: JSON.stringify(work.files), answers: JSON.stringify(work.answers || {}), did: JSON.stringify(did), file, sel: [0, 0], seq: ++seq }).catch(() => {}); }
    flush(); readLesson($("#wkread")); if (shutNow !== waiting()) show(); const out = $("#wkout"); out.innerHTML = result(shown); out.scrollTop = 0; out.classList.toggle("bad", !good); jumps(out);
  }
  const dataURL = (b) => { let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return "data:image/png;base64," + btoa(s); };
  const pyResult = (r) => `${r.say}<pre>${esc(r.text || "It printed nothing.").replace(/File &quot;\/python-for-ai\/(\w+\.py)&quot;, line (\d+)/g, (m, f, n) => (names().includes(f) ? `<button class="linkish" data-file="${f}" data-line="${n}">${m}</button>` : m))}</pre>
    ${r.pics.map((p) => `<figure class="pic"><img src="${p.url}" alt="${esc(p.name)}"><figcaption class="small">${esc(p.name)}</figcaption></figure>`).join("")}
    ${r.docs.length ? `<h3>Files it wrote</h3>${r.docs.map((d) => `<details><summary>${esc(d.name)} <span class="small muted">${d.size.toLocaleString("en-US")} bytes</span></summary><pre>${esc(d.text)}${d.size > 4000 ? "\n..." : ""}</pre></details>`).join("")}` : ""}`;

  function tabs() {
    $("#wktabs").innerHTML = names().map((f) => `<button role="tab" aria-selected="${f === file}" class="${f === file ? "on" : ""}" data-f="${esc(f)}" ${shut(f) ? "disabled" : ""} title="${shut(f) ? "Opens when your tests are accepted" : esc(f)}">${shut(f) ? "🔒 " : ""}${esc(base(f))}</button>`).join("") + (ownClass() && !watching ? '<button id="wknew" role="tab" aria-selected="false">+ your class</button>' : "") + '<span class="wk-saved small" id="wksaved"></span>';
    $$("[data-f]", $("#wktabs")).forEach((b) => (b.onclick = () => { file = b.dataset.f; if (les) cmd = mainCmd(file); follow = false; tabs(); show(); bar(); ed.textarea.focus(); push(); if (watching) banner(); }));
    const on = $("#wktabs .on"); if (on) $("#wktabs").scrollLeft = Math.max(0, on.offsetLeft - $("#wktabs").offsetLeft - 40);
    const add = $("#wknew"); if (add) add.onclick = () => { const n = prompt("Name your class, with a capital letter first:"); if (n === null) return; const c = n.trim().replace(/\.java$/, ""); if (!/^[A-Z][A-Za-z0-9]{0,30}$/.test(c)) return ctx.toast("Use letters and numbers, starting with a capital letter."); const f = `src/mine/${c}.java`; if (names().includes(f)) return ctx.toast("You already have that file."); change(f, `package mine;\n\npublic class ${c} {\n\n}\n`); file = f; tabs(); show(); };
  }
  let shutNow = null;   // the drill this file waits for, when the editor is locked
  const guard = ctx.isTeacher() ? null : { clip: "", blocked: (kind, n) => blocked(kind, n) };   // a teacher can paste
  function show() {
    const host = $("#wked"), pane = host.parentElement, y = pane.dataset.f === file ? pane.scrollTop : 0; pane.dataset.f = file; host.innerHTML = ""; host.className = ""; shutNow = waiting();
    const note = $("#wklock"); note.hidden = !shutNow; if (shutNow) { note.innerHTML = `<b>🔒 The editor is locked.</b> ${watching ? `It opens when ${esc(other)} locks in a prediction for ${drillName(shutNow)}.` : `Write your prediction for ${drillName(shutNow)}, then press <b>Lock it in</b>. <button class="btn small">Go to it</button>`}`; const go = $("button", note); if (go) go.onclick = () => toPrediction(shutNow); }
    ed = makeEditor(host, { code: text(file), label: base(file), minLines: 18, guard, watch: watching || !!shutNow, lang: langOf(file), onChange: (v) => change(file, v) });
    pane.scrollTop = y; if (role === "driver") for (const t of ["keyup", "click"]) ed.textarea.addEventListener(t, () => push());
  }
  function change(f, v) {
    if (watching) return; const was = text(f); if (was === v) return; const now = Date.now();
    events.push([now, f, ...diff(was, v)]); work.files[f] = v; dirty = true; if (now - typing < 60000) work.ms += now - typing; typing = now; push();
    const s = $("#wksaved"); if (s && !slow) s.textContent = "Saving...";
  }
  function blocked(kind, n) {
    if (kind === "copy") return; const now = Date.now(); events.push([now, "", kind, n, ""]); work.blocked = { n: (work.blocked.n || 0) + 1, last: now }; dirty = true;
    ctx.toast(kind === "paste" || kind === "drop" ? "Pasting from outside is turned off. Type your code. You can still move code around inside the editor." : "That text did not come from the keyboard, so it was not added.");
  }

  // ---- saving: the files, then the log of changes
  let saving = null;
  // With no connection a save does not fail. It waits, so after a few seconds the page says so.
  const NOT = "Not saved yet. Check the connection.";
  async function inTime(save) { const t = setTimeout(() => { slow = true; const s = $("#wksaved"); if (s && live === me) s.textContent = NOT; }, 6000); try { return await save; } finally { clearTimeout(t); slow = false; } }
  // The page is closing, and a save may not get out in time. Keep what is unsaved in this browser, for the next time it opens.
  function keep() {
    if (watching || ctx.isTeacher() || (!dirty && !events.length && !sent.length && !pushing)) return;
    try { localStorage.setItem(DRAFT, JSON.stringify({ at: Date.now(), pair: pair ? pair.id : "", base: work.updated || 0, files: work.files, answers: work.answers, sent, ev: events })); } catch (e) { /* storage blocked or full */ }
  }
  // In a pair, the driver's code goes to the partner's screen about twice a second while it changes.
  function push(now) {
    if (role !== "driver") return; if (pushing && !now) return; clearTimeout(pushing);
    const send = async () => { pushing = null; try { await inTime(ctx.backend.saveLive(pair.id, "code", { files: JSON.stringify(work.files), ...(les || lab ? { answers: JSON.stringify(work.answers || {}), did: JSON.stringify((lab ? work.lab : work.did) || {}) } : {}), file, sel: [ed?.textarea.selectionStart || 0, ed?.textarea.selectionEnd || 0], seq: ++seq })); } catch (e) { console.error(e); } };
    if (now) return send(); pushing = setTimeout(send, 450);
  }
  // The same work goes into the partner's account: the files, the runs, and the log. Their own pastes and times away stay theirs.
  async function saveMate(ev) {
    if (!mate) return;
    if (ev.some((e) => e[1])) { await ctx.backend.addLog(mwid, { at: Date.now(), ev: JSON.stringify(ev.filter((e) => e[1] || e[2] === "driver")), ...(mate.n ? {} : { start: JSON.stringify(start) }) }); mate.n = (mate.n || 0) + 1; }
    Object.assign(mate, { files: work.files, updated: work.updated, ...(les ? { answers: { ...mate.answers, ...work.answers } } : {}), ...(lab ? { lab: work.lab, answers: work.answers || {}, best: Math.max(mate.best || 0, work.best || 0) } : {}) }); await ctx.backend.saveWork(mwid, mate);
  }
  async function flush() {
    if (watching) return; if (saving) await saving; if (pushing) await push(true); if (!dirty && !events.length) return;
    saving = (async () => {
      const ev = sent = events; events = []; dirty = false; work.updated = Date.now();
      try {
        await inTime((async () => { if (ev.length) { await ctx.backend.addLog(wid, { at: Date.now(), ev: JSON.stringify(ev), ...(work.n === 0 ? { start: JSON.stringify(start) } : {}) }); work.n++; }
        await ctx.backend.saveWork(wid, work); await saveMate(ev); })()); sent = []; try { localStorage.removeItem(DRAFT); } catch (e) { /* storage blocked */ } const s = $("#wksaved"); if (s && live === me) s.textContent = mate ? "Saved for both of you" : "Saved";
      } catch (e) { console.error(e); events = ev.concat(events); sent = []; dirty = true; const s = $("#wksaved"); if (s && live === me) s.textContent = "Not saved. Check the connection."; }
    })(); await saving; saving = null;
  }

  // ---- leaving the page
  const gone = () => { if (!awayAt && !document.hasFocus()) awayAt = Date.now(); };
  const onBlur = () => setTimeout(() => { if (live === me) gone(); }, 250);
  const onHide = () => { if (document.visibilityState === "hidden") { if (!awayAt) awayAt = Date.now(); keep(); flush(); } };
  const onFocus = () => {
    if (!awayAt || live !== me) return; const ms = Date.now() - awayAt; if (ms < 3000) { awayAt = 0; return; }
    $("#wkawaytext").textContent = `You were away for ${clock(ms)}. That is kept with your work. The assignment and the results stay on this page, so you can finish without leaving it.`; $("#wkaway").hidden = false; $$(".wk-code", view).forEach((x) => (x.inert = false)); $("#wkback").focus();
  };
  const back = () => { const ms = Date.now() - awayAt; work.away.push({ at: awayAt, s: Math.round(ms / 1000) }); if (work.away.length > 300) work.away.shift(); events.push([awayAt, "", "away", Math.round(ms / 1000), ""]); awayAt = 0; dirty = true; here(); $("#wkaway").hidden = true; if (closePlay) { $$(".wk-code", view).forEach((x) => (x.inert = true)); $("#gmstage")?.focus(); } else ed.textarea.focus(); };
  if (!ctx.isTeacher()) { addEventListener("blur", onBlur); addEventListener("focus", onFocus); document.addEventListener("visibilitychange", onHide); document.addEventListener("visibilitychange", onFocus); }
  $("#wkback").onclick = back;
  const tick = setInterval(() => { ed?.checkOutside(); if (dirty && Date.now() - last > 15000) { last = Date.now(); flush(); } }, 2000);
  const onUnload = () => { keep(); flush(); };
  addEventListener("pagehide", onUnload);

  // ---- running
  const here = () => { if (role === "driver" || role === "navigator") ctx.backend.saveLive(pair.id, sid, { seen: Date.now(), away: work.away.slice(-100) }).catch(() => {}); };
  async function call(action, extra = {}) {
    const url = ctx.runner(); if (!url) return { error: "Running code is not turned on yet. Your work is saved." };
    const files = q ? forQuest(work, q) : Object.fromEntries(names().filter((f) => !shut(f)).map((f) => [f, text(f)]));
    const token = await ctx.backend.token();
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: JSON.stringify({ task, action, sid, ...(proj ? { passes: work.passes } : {}), ...(lab ? { set: labNow().set, rounds: labNow().round } : {}), files, ...(mate ? { partner: partner(pair, sid) } : {}), ...extra }) });
    return r.json();
  }
  async function run(action, label, extra) {
    if (running || watching) return; running = true; bar(); flush(); if (role === "driver") ctx.backend.saveLive(pair.id, "result", { r: "", label, at: Date.now() }).catch(() => {}); const out = $("#wkout"); out.innerHTML = `<p class="muted">${esc(label)}...</p>`;
    let r; try { r = await call(action, extra); } catch (e) { r = { error: "The server did not answer. Check the connection and try again. The first run of the day can take a few seconds longer." }; }
    running = false; if (live !== me) return;
    const rec = { t: Date.now(), a: action === "final" ? "final project" : q ? "q" + action : action, ok: !!r.ok };
    if (r.compile) rec.compile = 1; if (r.score !== undefined) { rec.score = r.score; work.best = Math.max(work.best || 0, r.score); work.report = r.text; } if (r.caught !== undefined) rec.caught = r.caught; if (r.program) rec.got = r.got; if (r.growth) { rec.got = r.right; rec.of = 8; } if (r.locked) { rec.a = ({ bytes: "number ", sorts: "sort " }[proj.task] || "machine ") + r.locked; rec.said = r.said ? `${r.said}. It was ${r.was}` : `${r.guess}. It was ${r.steps}`; }
    if (lab) { labResult(r); push(); }
    if (q && r.text) { const m = r.text.match(/points: (\d+) of (\d+)/); if (m && +action) { (work.quests ||= {})[action] = { got: +m[1], of: +m[2], t: Date.now() }; } }
    if (!r.error) { work.runs.push(rec); if (work.runs.length > 400) work.runs.shift(); }
    const opened = !!r.pass && !work.passes[r.test]; if (r.pass) work.passes[r.test] = r.pass; dirty = true;
    if (mate) { if (!r.error) mate.runs = [...(mate.runs || []), { ...rec, pair: 1 }].slice(-400); if (r.score !== undefined) { mate.best = Math.max(mate.best || 0, r.score); mate.report = r.text; } if (q && work.quests?.[action]) (mate.quests ||= {})[action] = work.quests[action]; if (r.partnerPass) (mate.passes ||= {})[r.test] ||= r.partnerPass; const { pass, partnerPass, ...rest } = r; ctx.backend.saveLive(pair.id, "result", { r: JSON.stringify({ ...rest, opened }), label, at: Date.now() }).catch(() => {}); }
    flush();
    if (opened) { work.opened = Date.now(); flush(); read(); tabs(); }
    if (proj && r.score >= 100 || r.program || r.locked || r.growth) read();
    bar(); out.innerHTML = result(r, opened); out.scrollTop = 0; out.classList.toggle("bad", !r.ok); jumps(out);
    $("#wkopen", out)?.addEventListener("click", () => { file = gateOf(r.test + ".java").opens[0]; tabs(); show(); bar(); ed.textarea.focus(); });
    if (opened) $("#wkread").scrollTop = 0;
  }
  // "Monster.java:12: error" and "Percolation.java, line 19" jump to that line.
  function jumps(el) { $$("[data-line]", el).forEach((b) => (b.onclick = () => { const f = names().find((x) => base(x) === b.dataset.file && !shut(x)); if (!f) return; if (f !== file) { file = f; tabs(); show(); bar(); } ed.mark(+b.dataset.line, "err"); ed.focusLine(+b.dataset.line); })); }
  const linked = (s) => esc(s).replace(/([A-Z]\w*\.java)(:|, line | line )(\d+)/g, '<button class="linkish" data-file="$1" data-line="$3">$1$2$3</button>');
  const off = (a, b) => { const p = Math.round(Math.abs(a / b - 1) * 100); return p < 1 ? "less than 1% off" : a > 5 * b ? "far too high" : a * 5 < b ? "far too low" : `${p}% too ${a > b ? "high" : "low"}`; };
  function result(r, opened) {
    if (r.py) return pyResult(r);
    if (r.error) return `<p><b>${esc(r.error)}</b></p>`;
    if (r.locked && !r.said) return `<p class="${r.ok ? "big-ok" : ""}"><b>${r.ok ? `Number ${r.locked} is right: ${num(r.steps)} bytes.` : `Not this time. It takes ${num(r.steps)} bytes, and you said ${num(r.guess)}.`}</b></p><p>${esc(r.was[0].toUpperCase() + r.was.slice(1))}.</p>${r.ok ? "" : `<p>Number ${esc(r.locked)} is a different one now. Try it.</p>`}`;
    if (r.locked && proj === sorts) return `<p class="${r.ok ? "big-ok" : ""}"><b>${r.ok ? `Sort ${r.locked} is done.` : r.growthOk ? "That is the right sort. The prediction is not close enough." : r.guessOk ? "The prediction is close enough. It is another sort." : "Not this time."}</b></p>
      <table class="two"><tr><th>It is</th><td>${esc(kindName(r.was))}</td></tr><tr><th>You said</th><td>${esc(kindName(r.said))}</td></tr><tr><th>Compares for 1,000,000 in order</th><td>${num(r.steps)}</td></tr><tr><th>You said</th><td>${num(r.guess)}, ${off(r.guess, r.steps)}</td></tr></table>
      ${r.ok ? "" : `<p>Sort ${esc(r.locked)} is a different one now. Press <b>Run main</b> to see it.</p>`}`;
    if (r.locked) return `<p class="${r.ok ? "big-ok" : ""}"><b>${r.ok ? `Machine ${r.locked} is done.` : r.growthOk ? "The growth is right. The prediction is not." : r.guessOk ? "The prediction is close enough. The growth is not right." : "Not this time."}</b></p>
      <table class="two"><tr><th>It grows like</th><td>${esc(r.was)}</td></tr><tr><th>You said</th><td>${esc(r.said)}</td></tr>${r.steps ? `<tr><th>Steps at 1,048,576</th><td>${num(r.steps)}</td></tr><tr><th>You said</th><td>${num(r.guess)}, ${off(r.guess, r.steps)}</td></tr>` : ""}</table>
      ${r.ok ? "" : `<p>You have a new machine ${esc(r.locked)}. Press <b>Run main</b> to see it.</p>`}`;
    if (r.growth) return `<p class="${r.ok ? "big-ok" : ""}"><b>${r.right} of 8 growths are right.</b></p>`;
    if (r.program) return `<p class="${r.ok ? "big-ok" : ""}"><b>${r.got} of ${r.of} tests pass.</b>${r.ok ? ({ mystery: " Now use it on your own machines.", sorts: " Now name your own sorts.", counts: " Now do the growths." }[proj.task] || "") : ""}${r.part !== undefined ? ` That is ${r.part} of 52 points.` : ""}</p>${r.note ? `<p>${esc(r.note)}</p>` : ""}<ul class="wk-list">${r.tests.map((t) => `<li class="${t.ok ? "ok" : "no"}"><b>${t.ok ? "PASS" : "FAIL"}</b> ${esc(t.name)}${t.why ? `<br><span class="small">${linked(t.why)}</span>` : ""}</li>`).join("")}</ul>`;
    if (r.compile) return `<p><b>It does not compile, so nothing ran.</b> Fix the first error first.</p><pre>${linked(r.compile)}</pre>`;
    const rows = (r.tests || []).map((t) => `<li class="${t.ok ? "ok" : "no"}"><b>${t.ok ? "PASS" : "FAIL"}</b> ${esc(t.name)}${t.why ? `<br><span class="small">${linked(t.why)}</span>` : ""}</li>`).join("");
    if (r.bugs) return `${opened || r.ok ? `<p class="big-ok"><b>Your tests are accepted.</b> They catch ${r.caught} of ${r.bugs.length} broken versions.</p>${opened ? `<button class="btn primary" id="wkopen">Open ${esc(gateOf(r.test + ".java").opens[0])}</button>` : ""}`
        : !r.fair ? `<p><b>A test fails on a correct ${esc(r.test.replace(/Test$/, ""))}, so the test is wrong.</b> Draw it and work out the answer again. No broken versions count until every test passes here.</p>`
        : `<p><b>Not yet.</b> Your tests catch ${r.caught} of ${r.bugs.length} broken versions. You need ${r.need}${r.tests.length < r.needTests ? `, and at least ${r.needTests} tests. You have ${r.tests.length}` : ""}.</p>`}
      <h3>Your tests on a correct ${esc(r.test.replace(/Test$/, ""))}</h3><ul class="wk-list">${rows || "<li>There are no tests yet.</li>"}</ul>
      ${r.fair ? `<h3>Broken versions, by what is broken</h3><ul class="wk-list two">${r.bugs.map((b) => `<li class="${b.caught ? "ok" : "no"}"><b>${b.caught ? "CAUGHT" : "MISSED"}</b> ${esc(b.area)}</li>`).join("")}</ul>` : ""}`;
    if (r.tests) return `<p><b>${r.ok ? "Every test you wrote passes." : "Some of your tests fail."}</b></p><ul class="wk-list">${rows}</ul>${r.text ? `<h3>Printed</h3><pre>${esc(r.text)}</pre>` : ""}`;
    if (r.score !== undefined) return `<p class="${r.ok ? "big-ok" : ""}"><b>Hidden tests: ${r.score.toFixed(2)} of 100.</b>${work.best > r.score ? ` Your best is ${work.best.toFixed(2)}.` : ""}</p><details class="wk-guide"><summary>How to read this report</summary>${md(proj.guide || reportGuide)}</details><pre>${linked(r.text)}</pre>`;
    // Quest 42 is traced by hand: a wrong or missing answer does not show the right one.
    if (q?.n === 42) r = { ...r, text: (r.text || "").replace(/gave null, expected "[^"]*"/g, "no answer yet").replace(/, expected "[^"]*"/g, ", and that is not it") };
    return `<pre>${linked(r.text || "It printed nothing.").replace(/^( *)(PASS)/gm, '$1<b class="t-ok">$2</b>').replace(/^( *)(FAIL)/gm, '$1<b class="t-no">$2</b>')}</pre>`;
  }
  let mainArgs = proj?.main.args || "", mainInput = proj?.main.inputs?.[0] || "";
  // ---- the navigator's side: the driver's code as it changes, and each result
  function banner(seen) {
    const el = $("#wkpair"); if (!el) return;
    const on = seen === undefined ? banner.on : (banner.on = Date.now() - seen < 75000);
    const at = on ? "" : " They do not have the editor open right now.";
    el.innerHTML = role === "wait" ? "<b>Your teacher is pairing you.</b> Your work is saved. One moment."
      : role === "driver" ? `<b>You are driving.</b> ${esc(other)} is navigating, and sees every key you type. Say what you are about to write.${at}`
      : `<b>You are navigating.</b> ${esc(other)} is driving. Read each line, say what comes next, and look out for mistakes.${at}${follow ? "" : ' <button class="btn small" id="wkfollow">Follow the driver</button>'}`;
    const f = $("#wkfollow"); if (f) f.onclick = () => { follow = true; if (theirs) take(theirs); banner(); };
  }
  let theirs = null;
  function take(d) {
    if (les && d.answers) { const now = d.answers + d.did; if (take.was !== now) { take.was = now; work.answers = JSON.parse(d.answers); work.did = JSON.parse(d.did); readLesson($("#wkread")); if (shutNow !== waiting()) show(); } }
    if (lab && d.answers) { const now = d.answers + d.did; if (take.lab !== now) { take.lab = now; work.answers = JSON.parse(d.answers); work.lab = JSON.parse(d.did); read(); } }
    theirs = d; const files = JSON.parse(d.files), before = names().join(); work.files = files; const moved = follow && d.file && d.file !== file && names().includes(d.file); if (moved) file = d.file;
    if (moved || names().join() !== before) { tabs(); if (moved) show(); }
    const v = text(file); if (ed.value !== v) { const box = $(".wk-ed"), y = box.scrollTop; ed.value = v; box.scrollTop = y; }
    if (file === d.file) { const line = v.slice(0, d.sel[0]).split("\n").length; ed.mark(line, "mate"); if (follow) $$(".ed .ln")[line - 1]?.scrollIntoView({ block: "nearest" }); } else ed.clearMarks();
  }
  function shown(d) {
    if (d.at <= ran) return; ran = d.at; const out = $("#wkout"); if (!d.r) { out.innerHTML = `<p class="muted">${esc(d.label)}...</p>`; return; }
    const r = JSON.parse(d.r); if (r.opened) { ctx.backend.loadWork(wid).then((w) => { work.passes = { ...work.passes, [r.test]: "on", ...w?.passes }; read(); tabs(); bar(); }); }
    if (r.score !== undefined) work.best = Math.max(work.best || 0, r.score); out.innerHTML = result(r, false); out.scrollTop = 0; out.classList.toggle("bad", !r.ok); jumps(out);
  }
  // The game, over the editor, on the code as it is now. It closes to the same place.
  function playNow() {
    if (closePlay || running) return; flush(); const files = gameFiles(work), el = document.createElement("div"); el.className = "wk-play"; $(".wk", view).append(el); $$(".wk-read, .wk-code", view).forEach((x) => (x.inert = true));
    const close = openGame(el, { level: q.game || q.n >= 36 && q.n <= 40 ? 4 : 1, send: (b) => askGame(ctx, files, b), stop: { label: "Back to the editor", go: () => closePlay() }, ended: (scores) => { work.scores = files["my/scores.txt"] = scores; if (mate) mate.scores = scores; dirty = true; },
      broken: (r) => { closePlay(); const out = $("#wkout"); out.innerHTML = result(r); out.scrollTop = 0; out.classList.add("bad"); jumps(out); } });
    closePlay = () => { closePlay = null; close(); el.remove(); $$(".wk-read, .wk-code", view).forEach((x) => (x.inert = false)); ed?.textarea.focus(); };
  }
  function bar() {
    const el = $("#wkbar"), d = running ? "disabled" : "", g = gateOf(file), gate = g && !isOpen(g) ? g : null;
    if (watching) { el.innerHTML = `<span class="small muted">${role === "wait" ? "" : `${esc(other)} runs the code. Results show below for both of you.`}</span>`; return; }
    if (les) {
      el.innerHTML = `<form class="wk-cmd"><span aria-hidden="true">$</span><input name="cmd" value="${esc(cmd ||= mainCmd(file))}" aria-label="Command" autocomplete="off" autocapitalize="off" spellcheck="false">${running ? '<button type="button" class="btn" id="wkstop">Stop</button>' : '<button class="btn primary">Run</button>'}</form>`;
      const f = $(".wk-cmd", el); f.cmd.oninput = () => { cmd = f.cmd.value; }; f.onsubmit = (e) => { e.preventDefault(); cmd = f.cmd.value; runCommand(null); };
      const st = $("#wkstop"); if (st) st.onclick = stopPython; return;
    }
    if (lab) {
      const m = proj === mystery || proj === sorts;
      if (proj === bytes) {
        el.innerHTML = `<button class="btn primary" id="b1" ${d}>Check my class</button><button class="btn" id="b2" ${d}>Run main</button>`;
        $("#b1").onclick = () => run("check", "Checking that it works, and how big it is"); $("#b2").onclick = () => run("main", "Running main"); return;
      }
      el.innerHTML = `<form id="wkmain" class="row"><button class="btn primary" ${d}>Run main</button><label class="small">${m ? proj.main.label : "n ="} ${m ? `<select name="args">${MACHINES.map((x) => `<option ${x === mainArgs ? "selected" : ""}>${x}</option>`).join("")}</select>` : `<input name="args" size="7" value="${esc(mainArgs)}" autocomplete="off">`}</label></form><button class="btn" id="b2" ${d}>${m ? "Check my program" : "Check my formulas"}</button>`;
      const f = $("#wkmain"); f.onsubmit = (e) => { e.preventDefault(); mainArgs = f.args.value; run("main", m ? `Running main on ${proj.main.label.toLowerCase()} ${mainArgs}` : `Running main with n = ${mainArgs}`, { args: mainArgs }); }; f.args.oninput = () => { mainArgs = f.args.value; };
      $("#b2").onclick = () => run("check", m ? (proj === sorts ? "Checking your arrays, then eight sorts" : "Running your program on seven new machines") : "Testing your formulas"); return;
    }
    el.innerHTML = q ? `${q.game ? "" : `<button class="btn primary" id="b1" ${d}>Check</button>`}<button class="btn${q.game ? " primary" : ""}" id="bplay" ${d}>Play</button>`
      : gate ? `<button class="btn primary" id="b1" ${d}>Check my tests</button>`
      : `<button class="btn primary" id="b1" ${d}>Run my tests</button>${allOpen() ? `<button class="btn" id="b2" ${d}>Submit</button>` : ""}${shut(proj.main.file) || proj.main.all && !allOpen() ? "" : `<form id="wkmain" class="row"><button class="btn ghost" ${d}>Run main</button>${proj.main.choices ? `<select name="args" aria-label="${esc(proj.main.label)}">${proj.main.choices.map((x) => `<option ${x === mainArgs ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>` : `<input name="args" size="${Math.max(4, proj.main.args.length + 1)}" value="${esc(mainArgs)}" aria-label="${esc(proj.main.label)}">`}${proj.main.inputs ? `<label class="small">reading <select name="input">${proj.main.inputs.map((x) => `<option ${x === mainInput ? "selected" : ""}>${esc(x)}</option>`).join("")}</select></label>` : ""}</form>`}`;
    if (q) $("#bplay").onclick = playNow; if (q?.game) return;
    $("#b1").onclick = () => (q?.final ? run("final", "Checking your project and playing the game with it") : q ? run(String(q.n), "Checking Quest " + q.n) : gate ? run("tests", "Checking your tests", { test: gate.test }) : run("run", "Running your tests"));
    const b2 = $("#b2"); if (b2) b2.onclick = () => run("submit", "Running the hidden tests. This can take half a minute");
    const m = $("#wkmain"); if (m) m.onsubmit = (e) => { e.preventDefault(); const v = new FormData(m); mainArgs = v.get("args"); mainInput = v.get("input") || ""; run("main", "Running main", { args: mainArgs, input: mainInput }); };
  }
  const me = { flush, blocked, stop() { closePlay?.(); me.pair(); if (les) stopPython(); if (awayAt) { work.away.push({ at: awayAt, s: Math.round((Date.now() - awayAt) / 1000) }); dirty = true; } clearInterval(tick); removeEventListener("blur", onBlur); removeEventListener("focus", onFocus); removeEventListener("pagehide", onUnload); document.removeEventListener("visibilitychange", onHide); document.removeEventListener("visibilitychange", onFocus); } };
  me.pair = () => { clearTimeout(pushing); stops.forEach((s) => s()); };
  live = me; read(); tabs(); show(); bar(); banner.on = false; banner();
  if (!ctx.isTeacher()) {
    // A new pair, a swap, or the end of a pair opens the editor again in the new role. Whoever was driving saves first; the
    // others wait a moment for that.
    const sig = (p) => (p ? `${p.id} ${p.status} ${p.driver}` : ""), mine = sig(pair); let turning = false;
    stops.push(watchPair(ctx.backend, sid, task, async (p) => {
      const now = !p || p.status === "done" ? "" : sig(p); if (now === mine || turning || live !== me) return; turning = true; const was = role, next = roleOf(p, sid);
      const el = $("#wkpair"); if (el && was !== "wait") el.innerHTML = next === "solo" ? "<b>The pair is ending.</b> You each have a copy of the code." : "<b>Switching.</b> One moment.";
      if (ed) ed.textarea.readOnly = true; await flush(); if (was === "navigator") await new Promise((r) => setTimeout(r, 2500));
      if (live !== me || location.hash !== "#work-" + id) return; await renderWork(view, id, ctx);
      ctx.toast(next === "driver" ? "You are driving now." : next === "navigator" ? "You are navigating now." : next === "solo" ? "The pair has ended. The code is saved in your account." : "Your teacher is pairing you.");
    }));
    if (role === "driver" || role === "navigator") {
      here(); const beat = setInterval(here, 30000); stops.push(() => clearInterval(beat));
      let seen = 0; stops.push(ctx.backend.watchLive(pair.id, partner(pair, sid), (d) => { seen = d.seen; banner(seen); if (mate && (d.away || []).length > (mate.away || []).length) { mate.away = d.away; dirty = true; } })); const look = setInterval(() => banner(seen), 20000); stops.push(() => clearInterval(look));
    }
    if (role === "navigator") { stops.push(ctx.backend.watchLive(pair.id, "code", (d) => { if (live === me) take(d); })); stops.push(ctx.backend.watchLive(pair.id, "result", (d) => { if (live === me) shown(d); })); }
    if (role === "driver") { const c = await ctx.backend.loadLive(pair.id, "code").catch(() => null); seq = c?.seq || 0; push(); }
  }
  if (les) $(".wk").classList.add("lesson");
  if (les?.isTest && !ctx.isTeacher()) { const look = setInterval(async () => { const t = await ctx.getTest().catch((e) => (e?.code === "permission-denied" ? null : { open: true })); if (t?.open || live !== me) return; clearInterval(look); await flush(); if (live !== me) return; ctx.toast("The test is closed. Your work is saved."); location.hash = "lesson-17"; }, 10000); stops.push(() => clearInterval(look)); }
  if (les && !watching) { prepare(les.data, ctx.pyodide()).then(() => { if (les.given) addFiles(les.given); }).catch((e) => { console.error(e); if (live === me) ctx.toast("Python did not load. Check the connection, then reload the page."); }); }
  $("#wkout").innerHTML = `<p class="muted">${fresh ? "Results show here." : "Your work is where you left it. Results show here."}</p>`;
  if (fresh && !watching) dirty = true;
  // Once someone has been in a pair, the log says who is typing at the start of each stretch.
  if (role === "driver" || (role === "solo" && work.pair)) events.push([Date.now(), "", "driver", sid, role === "driver" ? pair.names[sid] : ""]);
}

// ---------------------------------------------------------------- the teacher's side
const score = (w, task) => (!w ? "" : task === "python" ? listScore(w) : task === "crawler" ? Object.entries(w.quests || {}).map(([n, x]) => `Q${n} ${x.got}/${x.of}`).join(", ") : projectOf(task).lab ? (w.lab ? `${{ mystery: (l) => `Program ${l.got || 0} of 16. Machines ${Object.keys(l.done).sort().join(", ") || "none"}`, sorts: (l) => `Program ${l.got || 0} of 16. Sorts ${Object.keys(l.done).sort().join(", ") || "none"}`, counts: (l) => `Formulas ${l.got || 0} of 16. Growths ${l.right || 0} of 8`, bytes: (l) => `Objects ${Object.keys(l.done).length} of 6. Class ${l.part || 0} of 52` }[task](w.lab)}. Score ${w.best || 0}` : "Started") : w.best !== undefined ? `Submitted: best ${w.best.toFixed(1)}` : (() => { const p = projectOf(task), o = openGates(p, w), next = p.gates.find((g) => !o.includes(g)); return p.gates.length === 1 ? (o.length ? "Writing the project" : "Writing tests") : [...(next ? [`Writing tests for ${next.cls}`] : ["Everything is open"]), ...(next && o.length ? [`${o.map((g) => g.cls).join(", ")} open`] : [])].join(". "); })());
export async function renderWorkList(view, ctx) {
  const tasks = Object.entries(TASKS).filter(([, t]) => t.course === ctx.course().id); if (!tasks.length) { location.hash = "teacher"; return; }
  const task = picked(ctx.course().id), info = TASKS[task]; view.innerHTML = '<p class="muted">Loading the class...</p>';
  const list = (await ctx.backend.listStudents(ctx.course().id)).sort(ctx.byLastName), [work, pairs] = await Promise.all([ctx.backend.loadWorkMany(list.map((s) => ctx.backend.workId(s.id, task))), ctx.backend.listPairs(ctx.course().id).then((l) => l.filter((p) => p.task === task))]);
  const nameOf = (s) => s.name || s.login || s.email || s.id, inPair = (id) => pairs.find((p) => p.sids.includes(id)), free = list.filter((s) => !inPair(s.id)), opts = (none) => `<option value="">${none}</option>` + free.map((s) => `<option value="${esc(s.id)}">${esc(nameOf(s))}</option>`).join("");
  const rows = list.map((s) => ({ s, w: work[ctx.backend.workId(s.id, task)] }));
  view.innerHTML = `<section class="hero"><h1>Student work</h1><p class="muted">${esc(info.title)}. Open a student to play back how the code was written.</p>${tasks.length > 1 ? `<label>Project <select id="wktask">${tasks.map(([t, x]) => `<option value="${t}" ${t === task ? "selected" : ""}>${esc(x.title.replace("Project ", ""))}</option>`).join("")}</select></label>` : ""}</section>
    <section class="panel"><h2>Pairs</h2>
      ${pairs.length ? `<div class="tablewrap"><table class="ctable"><thead><tr><th>Driver, who types</th><th>Navigator, who watches</th><th></th></tr></thead><tbody>${pairs.map((p) => `<tr><td>${esc(p.names[p.driver])}</td><td>${esc(p.names[partner(p, p.driver)])}</td><td class="row"><button class="btn small" data-swap="${p.id}" ${p.status === "on" ? "" : "disabled"}>Swap</button><button class="btn small ghost" data-end="${p.id}">End</button></td></tr>`).join("")}</tbody></table></div>
      <div class="row"><button class="btn" id="swapall">Swap every pair</button><button class="btn ghost" id="endall">End every pair</button></div>` : '<p class="muted">No one is in a pair.</p>'}
      ${free.length > 1 ? `<form class="row" id="pairform"><label>Driver <select name="driver" required>${opts("Choose")}</select></label><label>Navigator <select name="navigator" required>${opts("Choose")}</select></label><label>Start from <select name="from"><option value="driver">the driver's code</option><option value="navigator">the navigator's code</option></select></label><button class="btn primary">Make the pair</button></form>` : ""}
      <p class="small muted" id="pairmsg" role="status">Both see the code as it is typed. Only the driver can type and run it. It saves to both accounts, and so do the results. If the other student had code of their own, a copy is kept on their page here.</p></section>
    <section class="panel"><div class="tablewrap"><table class="ctable"><thead><tr><th>Student</th><th>Where they are</th><th>Time writing</th><th>Times away</th><th>Pastes stopped</th><th>Last change</th></tr></thead><tbody>
    ${rows.map(({ s, w }) => `<tr><td><a href="#work-of-${encodeURIComponent(s.id)}">${esc(s.name || s.login || s.email)}</a></td><td>${w ? esc(score(w, task)) || "Started" : '<span class="muted">Not started</span>'}${inPair(s.id) ? `<br><span class="small muted">${inPair(s.id).driver === s.id ? "Driving" : "Navigating"} with ${esc(inPair(s.id).names[partner(inPair(s.id), s.id)])}</span>` : ""}</td><td>${w ? clock(w.ms || 0) : ""}</td><td>${w?.away?.length ? `${w.away.length} (${clock(w.away.reduce((t, a) => t + a.s, 0) * 1000)})` : ""}</td><td>${w?.blocked?.n || ""}</td><td>${w ? when(w.updated) : ""}</td></tr>`).join("")}
    </tbody></table></div>
    <div class="row"><button class="btn" id="wkzip">Download everyone's code</button></div>
    <p class="small muted">Times away and stopped pastes are reasons to look at the playback, not proof of anything. ${projectOf(task) && !projectOf(task).lab ? "The download is ready for <code>grade.sh --all</code>." : ""}</p></section>`;
  const again = () => { if (location.hash === "#work-list") renderWorkList(view, ctx); }, say = (m) => { const el = $("#pairmsg"); if (el) el.textContent = m; };
  const act = async (label, f) => { $$("#pairform button, [data-swap], [data-end], #swapall, #endall").forEach((b) => (b.disabled = true)); say(label); try { await f(); again(); } catch (e) { console.error(e); const m = "That did not work: " + (e.message || e); await renderWorkList(view, ctx); say(m); } };
  if ($("#wktask")) $("#wktask").onchange = (e) => { pick(ctx.course().id, e.target.value); renderWorkList(view, ctx); };
  $$("[data-swap]").forEach((b) => (b.onclick = () => act("Swapping...", () => swapPair(ctx.backend, pairs.find((p) => p.id === b.dataset.swap)))));
  $$("[data-end]").forEach((b) => (b.onclick = () => act("Ending the pair...", () => endPair(ctx.backend, pairs.find((p) => p.id === b.dataset.end)))));
  if ($("#swapall")) { $("#swapall").onclick = () => act("Swapping every pair...", async () => { for (const p of pairs) if (p.status === "on") await swapPair(ctx.backend, p); }); $("#endall").onclick = () => act("Ending every pair...", async () => { for (const p of pairs) await endPair(ctx.backend, p); }); }
  const pf = $("#pairform"); if (pf) pf.onsubmit = (e) => { e.preventDefault(); const d = new FormData(pf), driver = d.get("driver"), navigator = d.get("navigator"); if (driver === navigator) return say("Choose two different students."); const names = Object.fromEntries([driver, navigator].map((id) => [id, nameOf(list.find((s) => s.id === id))]));
    act("Making the pair. This takes a few seconds...", () => startPair({ backend: ctx.backend, course: ctx.course().id, task, driver, navigator, from: d.get("from") === "navigator" ? navigator : driver, names, starts: task === "crawler" ? starters : task === "python" ? {} : projectOf(task).starters, diff, grant: (sid) => askPass(ctx, task, sid) })); };
  $("#wkzip").onclick = () => { const files = {}; for (const { s, w } of rows) if (w) for (const [f, v] of Object.entries(w.files)) files[`${(s.name || s.id).replace(/[^\w.@ -]/g, "").trim().replace(/ /g, "_")}/${f}`] = v; download(`${task}.zip`, zip(files)); };
}
/** Asks the server for the passes that open a project, one for each gate. Only a teacher's sign-in gets one this way. */
async function askPass(ctx, task, sid) {
  const token = await ctx.backend.token(), r = await (await fetch(ctx.runner(), { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: JSON.stringify({ task, action: "grant", sid }) })).json();
  if (!r.passes) throw new Error(r.error || "The server did not answer."); return r.passes;
}
/** One student: the code now, and a slider that goes through every change. */
export async function renderWorkOf(view, sid, ctx) {
  const task = picked(ctx.course().id), proj = projectOf(task); if (!task) { location.hash = "teacher"; return; }
  const id = ctx.backend.workId(sid, task), [s, w, log] = await Promise.all([ctx.backend.findStudent({ email: sid }).then((x) => x || (sid.startsWith("gh-") ? ctx.backend.findStudent({ ghId: sid.slice(3) }) : null)), ctx.backend.loadWork(id), ctx.backend.loadLog(id)]);
  const name = s?.name || s?.login || sid;
  if (!w) { view.innerHTML = `<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${esc(name)}</h1><p>Nothing has been written yet for ${esc(TASKS[task].title)}.</p>${proj && !proj.lab ? '<button class="btn" id="wkgrant">Open all of the project without tests</button>' : ""}</section>`; grant(); return; }
  const ev = log.flatMap((p) => { try { return JSON.parse(p.ev); } catch (e) { return []; } }), start = log[0]?.start ? JSON.parse(log[0].start) : {};
  // Bursts: long stretches with hardly a pause or a deletion read like copying. The page shows the numbers and leaves the judgment to the teacher.
  // Between "pair" marks, the code came from whoever was driving. Only their own typing counts in the numbers here.
  let by = sid; const typed = [], own = []; for (const e of ev) { if (e[2] === "driver" && !e[1]) by = e[3]; if (!e[1]) continue; typed.push(e); if (by === sid && !e[5]) own.push(e); }
  const added = own.reduce((t, e) => t + e[4].length, 0), removed = own.reduce((t, e) => t + e[3], 0);
  view.innerHTML = `<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${esc(name)}</h1>
      ${proj ? `<p class="small muted">${esc(TASKS[task].title)}</p>` : ""}<p>${esc(score(w, task)) || "Started"} · ${clock(w.ms || 0)} writing · ${added} characters typed, ${removed} taken out · ${w.runs?.length || 0} run${w.runs?.length === 1 ? "" : "s"} · away ${w.away?.length || 0} time${w.away?.length === 1 ? "" : "s"} · ${w.blocked?.n || 0} paste${w.blocked?.n === 1 ? "" : "s"} stopped</p>
      ${task === "crawler" ? `<div class="row"><a class="btn small" href="#game-of-${encodeURIComponent(sid)}">Play the crawler on their classes</a></div>` : ""}${proj && openGates(proj, w).length < proj.gates.length ? '<button class="btn small" id="wkgrant">Open all of the project without tests</button>' : ""}</section>
    ${w.kept?.length ? `<section class="panel"><h2>Before the pair</h2><p>${esc(name)} had different code in ${w.kept[w.kept.length - 1].files ? Object.keys(w.kept[w.kept.length - 1].files).map((f) => `<code>${esc(base(f))}</code>`).join(", ") : ""} before a pair began on ${when(w.kept[w.kept.length - 1].at)}. It is kept here.</p><details><summary>Read it</summary>${Object.entries(w.kept[w.kept.length - 1].files).map(([f, v]) => `<h3>${esc(base(f))}</h3><pre class="wk-show">${hl(v, langOf(f))}</pre>`).join("")}</details><div class="row" style="margin-top:10px"><button class="btn small" id="wkrestore">Put it back</button><span class="small muted" id="wkrestoremsg"></span></div></section>` : ""}
    ${task === "python" ? `<section class="panel"><h2>Answers</h2><label>Assignment <select id="ansof">${lessons.filter((l) => l.exercises).map((l) => { const p = progress(w, l); return `<option value="${l.n}">A${String(l.n).padStart(2, "0")} · ${p.got} of ${p.of}</option>`; }).join("")}</select></label>${w.test ? `<p>Python Test: <b>${w.test.got} of ${w.test.of}</b> tests pass, last run ${when(w.test.t)}.</p>` : ""}<div id="answers"></div></section>` : ""}
    <section class="panel"><h2>Playback</h2><div class="row"><button class="btn primary" id="pbplay">Play</button><label class="small">Speed <select id="pbspeed"><option value="20">20 times</option><option value="60" selected>60 times</option><option value="300">300 times</option></select></label><span class="small" id="pbat"></span></div>
      <input type="range" id="pb" min="0" max="${ev.length}" value="${ev.length}" aria-label="Change number"><p class="small" id="pbnote" role="status"></p><div class="wk-tabs" id="pbtabs"></div><pre class="wk-show" id="pbcode"></pre></section>
    <section class="panel"><h2>Runs</h2><div class="tablewrap"><table class="ctable"><tbody>${(w.runs || []).slice(-60).reverse().map((r) => `<tr><td>${when(r.t)}</td><td>${esc(r.a)}</td><td>${r.compile ? "did not compile" : r.score !== undefined ? r.score + " of 100" : r.caught !== undefined ? `caught ${r.caught}` : r.said ? `${r.ok ? "right" : "wrong"}: said ${esc(r.said)}` : r.got !== undefined ? `${r.got} of ${r.of || 16}` : r.ok ? "passed" : "failed"}</td></tr>`).join("") || "<tr><td>None yet</td></tr>"}</tbody></table></div></section>
    ${w.report ? `<section class="panel"><h2>Last hidden test report</h2><pre class="wk-show">${esc(w.report)}</pre></section>` : ""}`;
  if (task === "python") { const sel = $("#ansof"), begun = lessons.filter((l) => l.exercises && progress(w, l).got); let was = 0; try { was = +sessionStorage.getItem("answers-of"); } catch (e) {} sel.value = String(was || begun[begun.length - 1]?.n || 1); const fill = () => { $("#answers").innerHTML = answersHTML(w, +sel.value); }; fill(); sel.onchange = () => { try { sessionStorage.setItem("answers-of", sel.value); } catch (e) {} fill(); }; }
  let files = {}, at = 0, shown = null, timer = null; const reset = () => { files = { ...start }; at = 0; };
  const seek = (n) => { if (n < at || !at) reset(); while (at < n) { const e = ev[at++]; if (e[1]) files[e[1]] = apply(files[e[1]] || "", e.slice(2)); } };
  const draw = (n, follow = true) => {
    seek(n); const e = ev[n - 1]; if (follow && e?.[1]) shown = e[1]; const f = shown || Object.keys(w.files)[0] || Object.keys(start)[0]; shown = f;
    const touched = [...new Set(typed.map((x) => x[1]))]; $("#pbtabs").innerHTML = touched.map((x) => `<button class="${x === f ? "on" : ""}" data-f="${esc(x)}">${esc(base(x))}</button>`).join(""); $$("[data-f]", $("#pbtabs")).forEach((b) => (b.onclick = () => { shown = b.dataset.f; draw(at, false); }));
    $("#pbcode").innerHTML = hl(n === ev.length && w.files[f] !== undefined ? w.files[f] : files[f] || "", langOf(f)); $("#pbat").textContent = e ? `${when(e[0])}, change ${n} of ${ev.length}` : "The start";
    const gap = n > 1 && e ? e[0] - ev[n - 2][0] : 0; $("#pbnote").textContent = !e ? "" : e[2] === "pair" ? (e[4] ? `A pair with ${e[4]} starts here.` : "") : e[2] === "driver" ? (e[4] ? `${e[4]} is typing from here.` : `${name} is typing alone from here.`) : e[2] === "away" ? `Left the page for ${clock(e[3] * 1000)}.` : !e[1] ? `Tried to ${e[2] === "paste" ? "paste" : e[2] === "drop" ? "drop in" : "add"} ${e[3] || "some"} characters from outside. It was stopped.` : e[5] ? (e[5] === 2 ? "Their own code from before the pair, put back." : "Copied in from the other student's code when the pair began.") : gap > 60000 ? `After a pause of ${clock(gap)}.` : e[4].length > 30 ? `Moved ${e[4].length} characters from inside the workspace.` : "";
  };
  $("#pb").oninput = (e) => { clearTimeout(timer); timer = null; $("#pbplay").textContent = "Play"; draw(+e.target.value); };
  $("#pbplay").onclick = () => { if (timer) { clearTimeout(timer); timer = null; $("#pbplay").textContent = "Play"; return; } $("#pbplay").textContent = "Pause"; let n = +$("#pb").value; if (n >= ev.length) n = 0; const next = () => { if (n >= ev.length || !$("#pb")) { timer = null; if ($("#pbplay")) $("#pbplay").textContent = "Play"; return; } n++; $("#pb").value = n; draw(n); const gap = n < ev.length ? Math.min(ev[n][0] - ev[n - 1][0], 60000) : 0; timer = setTimeout(next, Math.max(8, gap / +$("#pbspeed").value)); }; next(); };
  draw(ev.length); grant();
  const rb = $("#wkrestore"); if (rb) rb.onclick = async () => {
    const msg = $("#wkrestoremsg"); if ((await ctx.backend.listPairs(ctx.course().id)).some((p) => p.sids.includes(sid) && p.task === task)) { msg.textContent = "End the pair first."; return; }
    if (rb.dataset.armed !== "1") { rb.dataset.armed = "1"; rb.textContent = "Replace the pair's code with it?"; return; }
    try {
      const { id: _, ...now } = await ctx.backend.loadWork(id), k = now.kept[now.kept.length - 1], t = Date.now(), list = Object.entries(k.files).map(([f, v]) => [t, f, ...diff(now.files[f] ?? start[f] ?? "", v), 2]);
      await ctx.backend.addLog(id, { at: t, ev: JSON.stringify(list) }); await ctx.backend.saveWork(id, { ...now, files: { ...now.files, ...k.files }, kept: now.kept.slice(0, -1), updated: t }); renderWorkOf(view, sid, ctx);
    } catch (e) { msg.textContent = "That did not work: " + (e.message || e); }
  };
  const ends = Object.entries(w.files).filter(([f, v]) => { seek(ev.length); return files[f] !== v; }).map(([f]) => base(f));
  if (ends.length) $("#pbnote").textContent = `The playback does not end at the saved code in ${ends.join(", ")}. A piece of the log is missing, or the file was changed some other way.`;
  function grant() { const b = $("#wkgrant"); if (b) b.onclick = async () => { try { const passes = await askPass(ctx, task, sid); const { id: _, ...rest } = w || {}; await ctx.backend.saveWork(id, { sid, task, files: {}, runs: [], away: [], blocked: { n: 0 }, ms: 0, n: 0, started: Date.now(), ...rest, passes, opened: Date.now(), granted: true }); renderWorkOf(view, sid, ctx); } catch (e) { ctx.toast("That did not work: " + (e.message || e)); } }; }
}

// ---------------------------------------------------------------- a plain .zip, nothing compressed
export function zip(files) {
  const enc = new TextEncoder(), parts = [], dir = []; let at = 0; const T = zip.t ||= Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = (b) => { let c = ~0; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; }, le = (...v) => { const b = new Uint8Array(v.reduce((t, [, n]) => t + n, 0)); let i = 0; for (const [x, n] of v) for (let k = 0; k < n; k++) b[i++] = (x / 2 ** (8 * k)) & 255; return b; };
  for (const [name, text] of Object.entries(files)) { const n = enc.encode(name), d = enc.encode(text), c = crc(d), common = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x21, 2], [c, 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]]; const h = le([0x04034b50, 4], ...common); parts.push(h, n, d); dir.push(le([0x02014b50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [at, 4]), n); at += h.length + n.length + d.length; }
  const size = dir.reduce((t, x) => t + x.length, 0), k = Object.keys(files).length; return new Blob([...parts, ...dir, le([0x06054b50, 4], [0, 2], [0, 2], [k, 2], [k, 2], [size, 4], [at, 4], [0, 2])], { type: "application/zip" });
}
export function download(name, blob) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
