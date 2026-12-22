// The editor for the quests (AP CSA) and the projects (Post AP I). A student writes Java here, and a server compiles and runs it
// (algs-grader/server, its address in site.js). What makes it more than a text box:
//   * Text gets in by typing. Code can be moved around inside the workspace, and nothing can be pasted or dropped in from
//     outside, or copied out. See makeEditor's guard in editor.js.
//   * Every change is kept with its time (work/{id}/log), so a teacher can play back how the code was written.
//   * Leaving the page covers the editor until the student comes back. The time away is kept.
//   * A project's own files stay shut until the student's tests are accepted. The server decides that, and gives a pass it checks later.
// None of this can see a phone or a second computer. The playback is what shows code that was copied out by hand.
import { esc, makeEditor, hl } from "./editor.js";
import { md } from "./md.js";
import { quests } from "./course/csa-quests/index.js";
import { starters } from "./course/csa-quests/starters.js";
import { percolation } from "./course/percolation-work.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inline = (s) => md(s).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
const TASKS = { crawler: { course: "csa", title: "Quests" }, percolation: { course: "dsa", title: "Project 6. Percolation" } };
export const PROJECT_WORK = { 6: percolation };
// Quests 41 and 42 need the game's log and a debugger, so for now they stay in VS Code.
export const inEditor = (q) => q.n <= 40;
const clock = (ms) => { const s = Math.round(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : m ? `${m} min${m < 5 && s % 60 ? ` ${s % 60} s` : ""}` : `${s} s`; };
const when = (t) => (t ? new Date(t).toLocaleString("en-US", { weekday: "short", month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" }) : "");
const base = (f) => f.split("/").pop();

// ---------------------------------------------------------------- the quest's words, for someone working in the editor
// The quests were written for VS Code and the terminal. These rules turn each step into what to do here.
export function steps(q) {
  const names = q.file.match(/[\w/]+\.(java|txt)/g) || [];
  const out = [];
  for (let s of q.steps) {
    s = s.replace(/\n[\s\S]*$/, "").replace(/`(?:src\/mine|my)\/(\w+\.(?:java|txt))`/g, "`$1`");
    const keep = s.split(/(?<=[.:])\s+(?=[A-Z`*])/).filter((x) => !/\bgit\b|push|\bcommit|pull request|On GitHub|\*\*Create\*\*|Setup page|play\.sh|^Play\b|Then play|^Then:|special d|Every monster on the level is|They promise the same as the given|Start the branch|walk next to/i.test(x));
    s = keep.join(" ").trim();
    s = s.replace(/^Open `(\w+\.\w+)`(?=[ .,])/, "Open the `$1` tab").replace(/Run `bash scripts\/check\.sh (Quest\d+)`( before you change anything else)?/g, (_, n, b) => (n === "Quest" + q.n ? "Press **Check**" : "Press **Check every quest**") + (b || ""))
      .replace(/run `bash scripts\/check\.sh (Quest\d+)` too/g, "press **Check every quest**").replace(/, then `Quest\d+`(?: (?:to|and) `Quest\d+`)?/g, ", then **Check every quest**")
      .replace(/ in the debugger/g, " on paper").replace(/ Then check it on paper\./, "").replace(/`given\/API\.md`/g, "the crawler's `API.md`");
    if (q.n === 26 && s.startsWith("Make `YourClass.java`")) s = "Press **+ your class**, above the editor, and give your class a name.";
    if (s && !/^\W*$/.test(s)) out.push(s);
  }
  if (!out.some((s) => s.includes("**Check**"))) out.push("Press **Check**.");
  return out;
}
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

/** id: "q18" for a quest, "percolation" for the project. */
export async function renderWork(view, id, ctx) {
  await leave();
  const q = /^q\d+$/.test(id) ? quests.find((x) => x.n === +id.slice(1)) : null, proj = q ? null : Object.values(PROJECT_WORK).find((p) => p.task === id);
  if ((!q && !proj) || (q && !inEditor(q))) { location.hash = "home"; return; }
  const task = q ? "crawler" : proj.task, sid = ctx.sid(), wid = ctx.backend.workId(sid, task), start = q ? starters : proj.starters;
  view.innerHTML = '<p class="muted">Opening your work...</p>';
  let work;
  try { work = await ctx.backend.loadWork(wid); } catch (e) { view.innerHTML = '<section class="panel"><h1>Your work did not load</h1><p>Check the connection, then reload the page. Nothing was lost.</p></section>'; return; }
  const fresh = !work;
  work = { sid, task, files: {}, pass: "", runs: [], away: [], blocked: { n: 0, last: 0 }, ms: 0, n: 0, started: Date.now(), ...work }; delete work.id;
  const text = (f) => work.files[f] ?? start[f] ?? "";
  const names = () => (q ? [...questFiles(q), ...(q.n === 26 ? Object.keys(work.files).filter((f) => start[f] === undefined) : [])] : Object.keys(start));
  const shut = (f) => !!proj && !work.pass && f !== proj.tests;
  let file = names()[0], ed = null, events = [], dirty = false, last = Date.now(), typing = 0, toldAway = 0, awayAt = 0, running = false;

  document.body.classList.add("working");
  view.innerHTML = `<div class="wk">
    <section class="wk-read" aria-label="Instructions" id="wkread"></section>
    <section class="wk-code" aria-label="Your code">
      <div class="wk-tabs" role="tablist" id="wktabs"></div>
      <div class="wk-ed"><div id="wked"></div></div>
      <div class="wk-bar" id="wkbar"></div>
      <div class="wk-out" id="wkout" role="status" tabindex="0" aria-label="Results"></div>
      <div class="wk-away" id="wkaway" hidden><div><h2>You left this page</h2><p id="wkawaytext"></p><button class="btn primary big" id="wkback">Continue</button></div></div>
    </section></div>`;

  // ---- what to read
  function read() {
    const el = $("#wkread");
    if (q) el.innerHTML = `<p class="small"><a href="#quests">All quests</a> · <a href="#quest-${q.n}">Quest page</a></p><h1>Quest ${q.n} · ${esc(q.title)}</h1><p>${inline(q.intro)}</p>
      <h2>What you write</h2>${md(q.write)}<h2>Steps</h2><ol class="qsteps">${steps(q).map((s) => `<li>${md(s)}</li>`).join("")}</ol>
      ${q.yours ? `<h2>Yours · ${esc(q.yours.title)}</h2>${md(q.yours.body)}` : ""}
      <h2>Hints</h2>${q.start.map((h, k) => `<details${k ? " hidden" : ""}><summary>Hint ${k + 1}</summary><div>${md(h)}</div></details>`).join("")}
      <h2>Challenge · ${esc(q.challenge.title)}</h2><p class="small muted">Extra. Not graded.</p>${md(q.challenge.body)}`;
    else el.innerHTML = `<p class="small"><a href="#projects">All projects</a> · <a href="#project-${proj.n}">Project page</a></p><h1>Project ${proj.n} · ${esc(proj.title)}</h1>
      <ol class="wk-stages"><li class="${work.pass ? "done" : "now"}">Write tests</li><li class="${work.pass ? (work.best >= 100 ? "done" : "now") : ""}">Write the project</li><li class="${work.best >= 100 ? "done" : ""}">Pass the hidden tests</li></ol>
      ${md(work.pass ? proj.building : proj.testing)}<h2>Percolation</h2>${md(proj.read)}`;
    $$("details", el).forEach((d, k, all) => d.addEventListener("toggle", () => { if (d.open && all[k + 1]) all[k + 1].hidden = false; }));
  }
  function tabs() {
    $("#wktabs").innerHTML = names().map((f) => `<button role="tab" aria-selected="${f === file}" class="${f === file ? "on" : ""}" data-f="${esc(f)}" ${shut(f) ? "disabled" : ""} title="${shut(f) ? "Opens when your tests are accepted" : esc(f)}">${shut(f) ? "🔒 " : ""}${esc(base(f))}</button>`).join("") + (q?.n === 26 ? '<button id="wknew">+ your class</button>' : "") + '<span class="wk-saved small" id="wksaved"></span>';
    $$("[data-f]", $("#wktabs")).forEach((b) => (b.onclick = () => { file = b.dataset.f; tabs(); show(); ed.textarea.focus(); }));
    const add = $("#wknew"); if (add) add.onclick = () => { const n = prompt("Name your class, with a capital letter first:"); if (n === null) return; const c = n.trim().replace(/\.java$/, ""); if (!/^[A-Z][A-Za-z0-9]{0,30}$/.test(c)) return ctx.toast("Use letters and numbers, starting with a capital letter."); const f = `src/mine/${c}.java`; if (names().includes(f)) return ctx.toast("You already have that file."); change(f, `package mine;\n\npublic class ${c} {\n\n}\n`); file = f; tabs(); show(); };
  }
  const guard = { clip: "", blocked: (kind, n) => blocked(kind, n) };
  function show() {
    const host = $("#wked"); host.innerHTML = ""; host.className = "";
    ed = makeEditor(host, { code: text(file), label: base(file), minLines: 18, guard, onChange: (v) => change(file, v) });
  }
  function change(f, v) {
    const was = text(f); if (was === v) return; const now = Date.now();
    events.push([now, f, ...diff(was, v)]); work.files[f] = v; dirty = true; if (now - typing < 60000) work.ms += now - typing; typing = now;
    const s = $("#wksaved"); if (s) s.textContent = "Saving...";
  }
  function blocked(kind, n) {
    if (kind === "copy") return; const now = Date.now(); events.push([now, "", kind, n, ""]); work.blocked = { n: (work.blocked.n || 0) + 1, last: now }; dirty = true;
    ctx.toast(kind === "paste" || kind === "drop" ? "Pasting from outside is turned off. Type your code. You can still move code around inside the editor." : "That text did not come from the keyboard, so it was not added.");
  }

  // ---- saving: the files, then the log of changes
  let saving = null;
  async function flush() {
    if (saving) await saving; if (!dirty && !events.length) return;
    saving = (async () => {
      const ev = events; events = []; dirty = false; work.updated = Date.now();
      try {
        if (ev.length) { await ctx.backend.addLog(wid, work.n, { at: Date.now(), ev: JSON.stringify(ev), ...(work.n === 0 ? { start: JSON.stringify(start) } : {}) }); work.n++; }
        await ctx.backend.saveWork(wid, work); const s = $("#wksaved"); if (s && live === me) s.textContent = "Saved";
      } catch (e) { console.error(e); events = ev.concat(events); dirty = true; const s = $("#wksaved"); if (s && live === me) s.textContent = "Not saved. Check the connection."; }
    })(); await saving; saving = null;
  }

  // ---- leaving the page
  const gone = () => { if (!awayAt && !document.hasFocus()) awayAt = Date.now(); };
  const onBlur = () => setTimeout(() => { if (live === me) gone(); }, 250);
  const onHide = () => { if (document.visibilityState === "hidden") { if (!awayAt) awayAt = Date.now(); flush(); } };
  const onFocus = () => {
    if (!awayAt || live !== me) return; const ms = Date.now() - awayAt; if (ms < 3000) { awayAt = 0; return; }
    $("#wkawaytext").textContent = `You were away for ${clock(ms)}. That is kept with your work. The assignment and the results stay on this page, so you can finish without leaving it.`; $("#wkaway").hidden = false; $("#wkback").focus();
  };
  const back = () => { const ms = Date.now() - awayAt; work.away.push({ at: awayAt, s: Math.round(ms / 1000) }); if (work.away.length > 300) work.away.shift(); events.push([awayAt, "", "away", Math.round(ms / 1000), ""]); awayAt = 0; dirty = true; $("#wkaway").hidden = true; ed.textarea.focus(); };
  if (!ctx.isTeacher()) { addEventListener("blur", onBlur); addEventListener("focus", onFocus); document.addEventListener("visibilitychange", onHide); document.addEventListener("visibilitychange", onFocus); }
  $("#wkback").onclick = back;
  const tick = setInterval(() => { ed?.checkOutside(); if (dirty && Date.now() - last > 15000) { last = Date.now(); flush(); } }, 2000);
  const onUnload = () => { flush(); };
  addEventListener("pagehide", onUnload);

  // ---- running
  async function call(action, extra = {}) {
    const url = ctx.runner(); if (!url) return { error: "Running code is not turned on yet. Your work is saved." };
    const files = Object.fromEntries(q ? Object.entries(work.files).filter(([f, v]) => v !== start[f]) : names().filter((f) => !shut(f)).map((f) => [f, text(f)]));
    const token = await ctx.backend.token();
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: JSON.stringify({ task, action, sid, pass: work.pass, files, ...extra }) });
    return r.json();
  }
  async function run(action, label, extra) {
    if (running) return; running = true; bar(); flush(); const out = $("#wkout"); out.innerHTML = `<p class="muted">${esc(label)}...</p>`;
    let r; try { r = await call(action, extra); } catch (e) { r = { error: "The server did not answer. Check the connection and try again. The first run of the day can take a few seconds longer." }; }
    running = false; if (live !== me) return;
    const rec = { t: Date.now(), a: q ? "q" + action : action, ok: !!r.ok };
    if (r.compile) rec.compile = 1; if (r.score !== undefined) { rec.score = r.score; work.best = Math.max(work.best || 0, r.score); work.report = r.text; } if (r.caught !== undefined) rec.caught = r.caught;
    if (q && r.text) { const m = r.text.match(/points: (\d+) of (\d+)/); if (m && +action) { (work.quests ||= {})[action] = { got: +m[1], of: +m[2], t: Date.now() }; } }
    if (!r.error) { work.runs.push(rec); if (work.runs.length > 400) work.runs.shift(); }
    const opened = r.pass && !work.pass; if (r.pass) work.pass = r.pass; dirty = true; flush();
    if (opened) { work.opened = Date.now(); flush(); read(); tabs(); }
    bar(); out.innerHTML = result(r, opened); out.scrollTop = 0; out.classList.toggle("bad", !r.ok); jumps(out);
    $("#wkopen", out)?.addEventListener("click", () => { file = "Percolation.java"; tabs(); show(); ed.textarea.focus(); });
    if (opened) $("#wkread").scrollTop = 0;
  }
  // "Monster.java:12: error" and "Percolation.java, line 19" jump to that line.
  function jumps(el) { $$("[data-line]", el).forEach((b) => (b.onclick = () => { const f = names().find((x) => base(x) === b.dataset.file && !shut(x)); if (!f) return; if (f !== file) { file = f; tabs(); show(); } ed.mark(+b.dataset.line, "err"); ed.focusLine(+b.dataset.line); })); }
  const linked = (s) => esc(s).replace(/([A-Z]\w*\.java)(:|, line | line )(\d+)/g, '<button class="linkish" data-file="$1" data-line="$3">$1$2$3</button>');
  function result(r, opened) {
    if (r.error) return `<p><b>${esc(r.error)}</b></p>`;
    if (r.compile) return `<p><b>It does not compile, so nothing ran.</b> Fix the first error first.</p><pre>${linked(r.compile)}</pre>`;
    const rows = (r.tests || []).map((t) => `<li class="${t.ok ? "ok" : "no"}"><b>${t.ok ? "PASS" : "FAIL"}</b> ${esc(t.name)}${t.why ? `<br><span class="small">${linked(t.why)}</span>` : ""}</li>`).join("");
    if (r.bugs) return `${opened || r.ok ? `<p class="big-ok"><b>Your tests are accepted.</b> They catch ${r.caught} of ${r.bugs.length} broken versions.</p>${opened ? '<button class="btn primary" id="wkopen">Open Percolation.java</button>' : ""}`
        : !r.fair ? "<p><b>A test fails on a correct Percolation, so the test is wrong.</b> Draw its grid and work out the answer again. No broken versions count until every test passes here.</p>"
        : `<p><b>Not yet.</b> Your tests catch ${r.caught} of ${r.bugs.length} broken versions. You need ${r.need}${r.tests.length < r.needTests ? `, and at least ${r.needTests} tests. You have ${r.tests.length}` : ""}.</p>`}
      <h3>Your tests on a correct Percolation</h3><ul class="wk-list">${rows || "<li>There are no tests yet.</li>"}</ul>
      ${r.fair ? `<h3>Broken versions, by what is broken</h3><ul class="wk-list two">${r.bugs.map((b) => `<li class="${b.caught ? "ok" : "no"}"><b>${b.caught ? "CAUGHT" : "MISSED"}</b> ${esc(b.area)}</li>`).join("")}</ul>` : ""}`;
    if (r.tests) return `<p><b>${r.ok ? "Every test you wrote passes." : "Some of your tests fail."}</b></p><ul class="wk-list">${rows}</ul>${r.text ? `<h3>Printed</h3><pre>${esc(r.text)}</pre>` : ""}`;
    if (r.score !== undefined) return `<p class="${r.ok ? "big-ok" : ""}"><b>Hidden tests: ${r.score.toFixed(2)} of 100.</b>${work.best > r.score ? ` Your best is ${work.best.toFixed(2)}.` : ""}</p><pre>${linked(r.text)}</pre>`;
    return `<pre>${linked(r.text || "It printed nothing.").replace(/^( *)(PASS)/gm, '$1<b class="t-ok">$2</b>').replace(/^( *)(FAIL)/gm, '$1<b class="t-no">$2</b>')}</pre>`;
  }
  function bar() {
    const el = $("#wkbar"), d = running ? "disabled" : "";
    el.innerHTML = q ? `<button class="btn primary" id="b1" ${d}>Check</button><button class="btn" id="b2" ${d}>Check every quest</button>`
      : !work.pass ? `<button class="btn primary" id="b1" ${d}>Check my tests</button>`
      : `<button class="btn primary" id="b1" ${d}>Run my tests</button><button class="btn" id="b2" ${d}>Submit</button><form id="wkmain" class="row"><button class="btn ghost" ${d}>Run main</button><input name="args" size="8" value="200 100" aria-label="n and trials"></form>`;
    $("#b1").onclick = () => (q ? run(String(q.n), "Checking Quest " + q.n) : work.pass ? run("run", "Running your tests") : run("tests", "Checking your tests"));
    const b2 = $("#b2"); if (b2) b2.onclick = () => (q ? run("0", "Checking every quest") : run("submit", "Running the hidden tests. This takes about 15 seconds"));
    const m = $("#wkmain"); if (m) m.onsubmit = (e) => { e.preventDefault(); run("main", "Running main", { args: new FormData(m).get("args") }); };
  }
  const me = { flush, blocked, stop() { if (awayAt) { work.away.push({ at: awayAt, s: Math.round((Date.now() - awayAt) / 1000) }); dirty = true; } clearInterval(tick); removeEventListener("blur", onBlur); removeEventListener("focus", onFocus); removeEventListener("pagehide", onUnload); document.removeEventListener("visibilitychange", onHide); document.removeEventListener("visibilitychange", onFocus); } };
  live = me; read(); tabs(); show(); bar();
  $("#wkout").innerHTML = `<p class="muted">${fresh ? "Results show here." : "Your work is where you left it. Results show here."}</p>`;
  if (fresh) dirty = true;
}

// ---------------------------------------------------------------- the teacher's side
const score = (w, task) => (!w ? "" : task === "crawler" ? Object.entries(w.quests || {}).map(([n, x]) => `Q${n} ${x.got}/${x.of}`).join(", ") : w.best !== undefined ? `Submitted: best ${w.best.toFixed(1)}` : w.pass ? "Writing the project" : "Writing tests");
export async function renderWorkList(view, ctx) {
  const tasks = Object.entries(TASKS).filter(([, t]) => t.course === ctx.course().id); if (!tasks.length) { location.hash = "teacher"; return; }
  const [task, info] = tasks[0]; view.innerHTML = '<p class="muted">Loading the class...</p>';
  const list = (await ctx.backend.listStudents(ctx.course().id)).sort(ctx.byLastName), work = await ctx.backend.loadWorkMany(list.map((s) => ctx.backend.workId(s.id, task)));
  const rows = list.map((s) => ({ s, w: work[ctx.backend.workId(s.id, task)] }));
  view.innerHTML = `<section class="hero"><h1>Student work</h1><p class="muted">${esc(info.title)}. Open a student to play back how the code was written.</p></section>
    <section class="panel"><div class="tablewrap"><table class="ctable"><thead><tr><th>Student</th><th>Where they are</th><th>Time writing</th><th>Times away</th><th>Pastes stopped</th><th>Last change</th></tr></thead><tbody>
    ${rows.map(({ s, w }) => `<tr><td><a href="#work-of-${encodeURIComponent(s.id)}">${esc(s.name || s.login || s.email)}</a></td><td>${w ? esc(score(w, task)) || "Started" : '<span class="muted">Not started</span>'}</td><td>${w ? clock(w.ms || 0) : ""}</td><td>${w?.away?.length ? `${w.away.length} (${clock(w.away.reduce((t, a) => t + a.s, 0) * 1000)})` : ""}</td><td>${w?.blocked?.n || ""}</td><td>${w ? when(w.updated) : ""}</td></tr>`).join("")}
    </tbody></table></div>
    <div class="row"><button class="btn" id="wkzip">Download everyone's code</button></div>
    <p class="small muted">Times away and stopped pastes are reasons to look at the playback, not proof of anything. ${task === "percolation" ? "The download is ready for <code>grade.sh --all</code>." : ""}</p></section>`;
  $("#wkzip").onclick = () => { const files = {}; for (const { s, w } of rows) if (w) for (const [f, v] of Object.entries(w.files)) files[`${(s.name || s.id).replace(/[^\w.@ -]/g, "").trim().replace(/ /g, "_")}/${f}`] = v; download(`${task}.zip`, zip(files)); };
}
/** One student: the code now, and a slider that goes through every change. */
export async function renderWorkOf(view, sid, ctx) {
  const task = Object.entries(TASKS).find(([, t]) => t.course === ctx.course().id)?.[0]; if (!task) { location.hash = "teacher"; return; }
  const id = ctx.backend.workId(sid, task), [s, w, log] = await Promise.all([ctx.backend.findStudent({ email: sid }).then((x) => x || (sid.startsWith("gh-") ? ctx.backend.findStudent({ ghId: sid.slice(3) }) : null)), ctx.backend.loadWork(id), ctx.backend.loadLog(id)]);
  const name = s?.name || s?.login || sid;
  if (!w) { view.innerHTML = `<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${esc(name)}</h1><p>Nothing has been written yet.</p>${task === "percolation" ? '<button class="btn" id="wkgrant">Open the project without tests</button>' : ""}</section>`; grant(); return; }
  const ev = log.flatMap((p) => { try { return JSON.parse(p.ev); } catch (e) { return []; } }), start = log[0]?.start ? JSON.parse(log[0].start) : {};
  // Bursts: long stretches with hardly a pause or a deletion read like copying. The page shows the numbers and leaves the judgment to the teacher.
  const typed = ev.filter((e) => e[1]), added = typed.reduce((t, e) => t + e[4].length, 0), removed = typed.reduce((t, e) => t + e[3], 0);
  view.innerHTML = `<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${esc(name)}</h1>
      <p>${esc(score(w, task)) || "Started"} · ${clock(w.ms || 0)} writing · ${added} characters typed, ${removed} taken out · ${w.runs?.length || 0} runs · away ${w.away?.length || 0} time${w.away?.length === 1 ? "" : "s"} · ${w.blocked?.n || 0} paste${w.blocked?.n === 1 ? "" : "s"} stopped</p>
      ${task === "percolation" && !w.pass ? '<button class="btn small" id="wkgrant">Open the project without tests</button>' : ""}</section>
    <section class="panel"><h2>Playback</h2><div class="row"><button class="btn primary" id="pbplay">Play</button><label class="small">Speed <select id="pbspeed"><option value="20">20 times</option><option value="60" selected>60 times</option><option value="300">300 times</option></select></label><span class="small" id="pbat"></span></div>
      <input type="range" id="pb" min="0" max="${ev.length}" value="${ev.length}" aria-label="Change number"><p class="small" id="pbnote" role="status"></p><div class="wk-tabs" id="pbtabs"></div><pre class="wk-show" id="pbcode"></pre></section>
    <section class="panel"><h2>Runs</h2><div class="tablewrap"><table class="ctable"><tbody>${(w.runs || []).slice(-60).reverse().map((r) => `<tr><td>${when(r.t)}</td><td>${esc(r.a)}</td><td>${r.compile ? "did not compile" : r.score !== undefined ? r.score + " of 100" : r.caught !== undefined ? `caught ${r.caught}` : r.ok ? "passed" : "failed"}</td></tr>`).join("") || "<tr><td>None yet</td></tr>"}</tbody></table></div></section>
    ${w.report ? `<section class="panel"><h2>Last hidden test report</h2><pre class="wk-show">${esc(w.report)}</pre></section>` : ""}`;
  let files = {}, at = 0, shown = null, timer = null; const reset = () => { files = { ...start }; at = 0; };
  const seek = (n) => { if (n < at || !at) reset(); while (at < n) { const e = ev[at++]; if (e[1]) files[e[1]] = apply(files[e[1]] || "", e.slice(2)); } };
  const draw = (n, follow = true) => {
    seek(n); const e = ev[n - 1]; if (follow && e?.[1]) shown = e[1]; const f = shown || Object.keys(w.files)[0] || Object.keys(start)[0]; shown = f;
    const touched = [...new Set(typed.map((x) => x[1]))]; $("#pbtabs").innerHTML = touched.map((x) => `<button class="${x === f ? "on" : ""}" data-f="${esc(x)}">${esc(base(x))}</button>`).join(""); $$("[data-f]", $("#pbtabs")).forEach((b) => (b.onclick = () => { shown = b.dataset.f; draw(at, false); }));
    $("#pbcode").innerHTML = hl(n === ev.length && w.files[f] !== undefined ? w.files[f] : files[f] || ""); $("#pbat").textContent = e ? `${when(e[0])}, change ${n} of ${ev.length}` : "The start";
    const gap = n > 1 && e ? e[0] - ev[n - 2][0] : 0; $("#pbnote").textContent = !e ? "" : e[2] === "away" ? `Left the page for ${clock(e[3] * 1000)}.` : !e[1] ? `Tried to ${e[2] === "paste" ? "paste" : e[2] === "drop" ? "drop in" : "add"} ${e[3] || "some"} characters from outside. It was stopped.` : gap > 60000 ? `After a pause of ${clock(gap)}.` : e[4].length > 30 ? `Moved ${e[4].length} characters from inside the workspace.` : "";
  };
  $("#pb").oninput = (e) => { clearTimeout(timer); timer = null; $("#pbplay").textContent = "Play"; draw(+e.target.value); };
  $("#pbplay").onclick = () => { if (timer) { clearTimeout(timer); timer = null; $("#pbplay").textContent = "Play"; return; } $("#pbplay").textContent = "Pause"; let n = +$("#pb").value; if (n >= ev.length) n = 0; const next = () => { if (n >= ev.length || !$("#pb")) { timer = null; if ($("#pbplay")) $("#pbplay").textContent = "Play"; return; } n++; $("#pb").value = n; draw(n); const gap = n < ev.length ? Math.min(ev[n][0] - ev[n - 1][0], 60000) : 0; timer = setTimeout(next, Math.max(8, gap / +$("#pbspeed").value)); }; next(); };
  draw(ev.length); grant();
  const ends = Object.entries(w.files).filter(([f, v]) => { seek(ev.length); return files[f] !== v; }).map(([f]) => base(f));
  if (ends.length) $("#pbnote").textContent = `The playback does not end at the saved code in ${ends.join(", ")}. A piece of the log is missing, or the file was changed some other way.`;
  function grant() { const b = $("#wkgrant"); if (b) b.onclick = async () => { try { const token = await ctx.backend.token(), r = await (await fetch(ctx.runner(), { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: JSON.stringify({ task, action: "grant", sid }) })).json(); if (!r.pass) throw new Error(r.error); await ctx.backend.saveWork(id, { sid, task, files: {}, runs: [], away: [], blocked: { n: 0 }, ms: 0, n: 0, started: Date.now(), ...w, id: undefined, ...{ pass: r.pass, opened: Date.now(), granted: true } }); renderWorkOf(view, sid, ctx); } catch (e) { ctx.toast("That did not work: " + (e.message || e)); } }; }
}

// ---------------------------------------------------------------- a plain .zip, nothing compressed
export function zip(files) {
  const enc = new TextEncoder(), parts = [], dir = []; let at = 0; const T = zip.t ||= Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = (b) => { let c = ~0; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; }, le = (...v) => { const b = new Uint8Array(v.reduce((t, [, n]) => t + n, 0)); let i = 0; for (const [x, n] of v) for (let k = 0; k < n; k++) b[i++] = (x / 2 ** (8 * k)) & 255; return b; };
  for (const [name, text] of Object.entries(files)) { const n = enc.encode(name), d = enc.encode(text), c = crc(d), common = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x21, 2], [c, 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]]; const h = le([0x04034b50, 4], ...common); parts.push(h, n, d); dir.push(le([0x02014b50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [at, 4]), n); at += h.length + n.length + d.length; }
  const size = dir.reduce((t, x) => t + x.length, 0), k = Object.keys(files).length; return new Blob([...parts, ...dir, le([0x06054b50, 4], [0, 2], [0, 2], [k, 2], [k, 2], [size, 4], [at, 4], [0, 2])], { type: "application/zip" });
}
function download(name, blob) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
