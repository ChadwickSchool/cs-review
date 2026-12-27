// GameShell: the Missions page, the game (#play), and the teacher's Work pages for the course.
//   work/{student}__gameshell  { sid, task, save, done, now, ms, rev, started, updated, before? }
//     save: the saved game, a .tgz in base64 (about 40 KB)
//     done: { <mission>: { t, tries, skip? } }   now: the mission they are on
//     before: { save, done, now, at }   the game they had when they pressed Start over
import { missions, missionOf, CLASSES, TOTAL, MINUTES, classOf, classDays } from "./course/gameshell/missions.js";
import { md } from "./md.js";
import { esc } from "./editor.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inline = (s) => md(s).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
export const TASK = "gameshell", MOST = 450000;
const doneIn = (w) => missions.filter((m) => w?.done?.[m.n]).length;
const clock = (ms) => { const m = Math.round((ms || 0) / 60000), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : `${m} min`; };
const when = (t) => (t ? new Date(t).toLocaleString("en-US", { weekday: "short", month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" }) : "");
const blank = (sid) => ({ sid, task: TASK, files: {}, save: "", done: {}, now: 1, ms: 0, rev: 0, started: Date.now() });

/** GameShell's own log, one line for each thing that happened ("5 CHECK_OK 1798040000"), as what is done and where they are. */
export function readLog(text) {
  const done = {}, tries = {}; let now = 1;
  for (const l of text.split("\n")) {
    const [a, what, t] = l.trim().split(" "), n = +a; if (!n) continue;
    if (what === "CHECK_OOPS") tries[n] = (tries[n] || 0) + 1;
    if (what === "START") now = n;
    if (what === "CHECK_OK") { now = n + 1; if (!done[n] || done[n].skip) done[n] = { t: +t * 1000, tries: (tries[n] || 0) + 1 }; }
    if (what === "SKIP" && !done[n]) done[n] = { t: +t * 1000, tries: tries[n] || 0, skip: 1 };
  }
  return { done, now, tries };
}
const b64 = (u) => { let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

// ---------------------------------------------------------------- the Missions page
export async function renderMissions(view, ctx) {
  const w = await ctx.backend.loadWork(ctx.backend.workId(ctx.sid(), TASK)).catch(() => null), days = classDays(), here = Math.min(w?.now || 1, TOTAL), all = doneIn(w);
  view.innerHTML = `<section class="hero"><h1>Missions</h1>
      <p class="muted">You are in a castle, and you move by typing commands. They are real commands, on a real Linux computer that runs in this page.</p></section>
    <section class="panel"><div class="row"><a class="btn primary big" href="#play">${w?.save ? "Continue the game" : "Start the game"}</a><span>${all === TOTAL ? "<b>All 44 missions are done.</b>" : w ? `<b>${all} of ${TOTAL}</b> missions done. Next: ${esc(missionOf(here).title)}.` : `${TOTAL} missions`}</span></div>
      <div class="gs-meter" role="img" aria-label="${all} of ${TOTAL} missions done"><i style="width:${(all / TOTAL) * 100}%"></i></div>
      <p class="small muted">The game saves to your account each time you finish a mission. You can go on from any computer. When you come back, you are at the starting place, <code>~</code>.</p></section>
    ${CLASSES.map((c, i) => { const list = missions.filter((m) => m.n >= c.from && m.n <= c.to); return `<section class="panel"><h2>${days ? `${esc(days[i].day)} · ` : `Class ${i + 1} · `}${esc(c.title)}</h2><ol class="questlist gs-list">${list.map((m) => { const d = w?.done?.[m.n]; return `<li class="${w && m.n === here && !d ? "next" : ""}"><div><span class="tick ${d ? "on" : ""}" role="img" aria-label="${d ? "Done" : "Not done"}">${d ? "✓" : ""}</span><span><b>${m.n}. ${esc(m.title)}</b><br><span class="small">${inline(m.do)}</span></span><span class="qmeta">${m.new.map(([k]) => `<code>${esc(k)}</code>`).join(" ")}</span></div></li>`; }).join("")}</ol></section>`; }).join("")}
    <section class="panel small muted"><p>Finished early? Go on to the next class. Behind? Keep your own pace. The game is <a href="https://github.com/phyver/GameShell" target="_blank" rel="noopener">GameShell</a>, by Pierre Hyvernat and Rodolphe Lepigre at the Université Savoie Mont Blanc. <a href="shell/SOURCES.md" target="_blank" rel="noopener">What is in it</a>.</p></section>`;
}

// ---------------------------------------------------------------- the game
let live = null;
export async function leaveGame() { if (!live) return; const l = live; live = null; document.body.classList.remove("working"); await l.stop(); }

export async function renderPlay(view, ctx) {
  await leaveGame();
  const sid = ctx.sid(), id = ctx.backend.workId(sid, TASK); let w;
  view.innerHTML = '<p class="muted">Opening your game...</p>';
  try { w = await ctx.backend.loadWork(id); } catch (e) { view.innerHTML = '<section class="panel"><h1>Your game did not load</h1><p>Check the connection, then reload the page. Nothing was lost.</p></section>'; return; }
  if (location.hash !== "#play") return;
  w = { ...blank(sid), ...w }; delete w.id;
  document.body.classList.add("working");
  view.innerHTML = `<div class="wk gs">
    <section class="wk-read" id="gsread" aria-label="This mission"></section>
    <section class="gs-game" aria-label="The game">
      <div class="gs-bar"><span id="gssaved" role="status"></span><span class="gs-keys" aria-label="Keys">${[["Tab", "\t"], ["Control-c", "\x03"], ["Control-o", "\x0f"], ["Control-x", "\x18"]].map(([t, k]) => `<button class="btn small" data-key="${k.charCodeAt(0)}">${t}</button>`).join("")}</span><button class="btn small ghost" id="gsover">Start over</button></div>
      <div class="gs-term" id="gsterm"></div>
      <div class="gs-eyes" id="gseyes" hidden role="img" aria-label="Two eyes that follow the mouse"><svg viewBox="0 0 200 130">${[52, 148].map((x) => `<ellipse cx="${x}" cy="65" rx="42" ry="58" fill="#fff" stroke="#111" stroke-width="8"/><circle class="pupil" data-x="${x}" cx="${x}" cy="65" r="11" fill="#111"/>`).join("")}</svg></div>
      <div class="gs-load" id="gsload"><div><h2>Opening the castle</h2><div class="gs-meter"><i id="gsmeter" style="width:0"></i></div><p id="gsloadtext" role="status">Loading the computer...</p></div></div>
    </section></div>`;
  const me = { on: true }; live = me;
  let vm = null, term = null, saving = null, again = null, unsaved = false, typed = 0, blocked = false, beat = 0;
  const say = (t, bad) => { const el = $("#gssaved"); if (el && live === me) { el.textContent = t; el.classList.toggle("t-no", !!bad); } };
  const wait = (t) => { const el = $("#gsloadtext"); if (el) el.textContent = t; };
  const fail = (h, p, more = "") => { const el = $("#gsload"); if (!el || live !== me) return; el.hidden = false; el.innerHTML = `<div><h2>${h}</h2><p>${p}</p><div class="row">${more}<button class="btn primary" id="gsreload">Reload</button></div></div>`; $("#gsreload").onclick = () => location.reload(); };

  function read() {
    const el = $("#gsread"); if (!el) return; const m = missionOf(w.now), n = doneIn(w);
    el.innerHTML = `<p class="small"><a href="#missions">All missions</a> · ${n} of ${TOTAL} done</p>
      ${m ? `<p class="small muted">Class ${classOf(m.n)} · Mission ${m.n}</p><h1>${esc(m.title)}</h1><p>${inline(m.do)}</p>
      <h2>Commands for this mission</h2><dl class="gs-new">${m.new.map(([k, t]) => `<dt><code>${esc(k)}</code></dt><dd>${esc(t)}</dd>`).join("")}</dl>
      <h2>Hints</h2>${m.hints.map((h, k) => `<details${k ? " hidden" : ""}><summary>Hint ${k + 1}</summary><div>${md(h)}</div></details>`).join("")}` : `<h1>You finished the game</h1><p>All ${TOTAL} missions are done. To play one again, type <code>gsh goto</code> and its number.</p>`}
      <h2>In every mission</h2><dl class="gs-new"><dt><code>gsh goal</code></dt><dd>read the goal again</dd><dt><code>gsh check</code></dt><dd>see if you did it</dd><dt><code>gsh reset</code></dt><dd>start this mission again</dd><dt><code>man COMMAND</code></dt><dd>read about a command. q leaves</dd><dt><code>↑</code></dt><dd>bring back the last command</dd></dl>`;
    $$("details", el).forEach((d, k, all) => d.addEventListener("toggle", () => { if (d.open && all[k + 1]) all[k + 1].hidden = false; })); el.scrollTop = 0;
  }
  // ---- saving. The game says when: at the end of each gsh check, between missions.
  async function keep() {
    if (blocked) return; const s = await vm.saved(), log = readLog(s.log), was = w.now, save = b64(s.files);
    if (save.length > MOST) { say("Not saved: there are too many big files in your castle. Delete some, then check again.", true); return; }
    Object.assign(w, { save, now: log.now, tries: log.tries[log.now] || 0 }); for (const [n, d] of Object.entries(log.done)) if (!w.done[n] || (w.done[n].skip && !d.skip)) w.done[n] = d;
    unsaved = true; if (was !== w.now) read(); return push();
  }
  async function push() {
    clearTimeout(again); if (saving) { await saving; if (!unsaved) return; } say("Saving...");
    saving = (async () => {
      try {
        const there = await ctx.backend.loadWork(id);
        if (there && (there.rev || 0) > w.rev) { blocked = true; unsaved = false; fail("This game is open somewhere else", "Another tab or computer has saved a newer game. Reload to go on from there."); return; }
        const next = { ...w, rev: w.rev + 1, updated: Date.now() }; await ctx.backend.saveWork(id, next); w = next; unsaved = false; say("Saved at " + new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
      } catch (e) { console.error(e); say("Not saved yet. Trying again...", true); again = setTimeout(push, 8000); }
    })(); await saving; saving = null;
  }
  // ---- the eyes for the xeyes mission. The program asks for them each second, and they close when it stops asking.
  const eyes = $("#gseyes"), look = (e) => { if (eyes.hidden) return; const b = $("svg", eyes).getBoundingClientRect(), k = 200 / b.width; $$(".pupil", eyes).forEach((p) => { const x = +p.dataset.x, dx = (e.clientX - b.left) * k - x, dy = (e.clientY - b.top) * k - 65, a = Math.atan2(dy, dx), r = Math.min(1, Math.hypot(dx, dy) / 60); p.setAttribute("cx", x + Math.cos(a) * 25 * r); p.setAttribute("cy", 65 + Math.sin(a) * 40 * r); }); };
  const blink = setInterval(() => { if (!eyes.hidden && Date.now() - beat > 2600) eyes.hidden = true; }, 300);
  const fit = () => {
    const box = $("#gsterm"); if (!term || !box || !box.clientWidth) return;
    const W = box.clientWidth - 20, H = box.clientHeight - 12; let px = 16; const cell = (p) => [p * 0.6012, Math.ceil(p * 1.2)];
    while (px > 9 && W / cell(px)[0] < 84) px--; term.options.fontSize = px;
    const real = $(".xterm-screen", box), rw = real && term.cols ? real.clientWidth / term.cols : 0, rh = real && term.rows ? real.clientHeight / term.rows : 0;
    const cols = Math.max(80, Math.floor(W / (rw || cell(px)[0]))), rows = Math.max(16, Math.floor(H / (rh || cell(px)[1])));
    if (cols !== term.cols || rows !== term.rows) term.resize(cols, rows);
  };
  const bye = (e) => { if (unsaved) { e.preventDefault(); e.returnValue = ""; } }, back = () => { if (!document.hidden && vm && me.started) vm.clock(); };
  const sizes = new ResizeObserver(() => fit());
  me.stop = async () => { me.on = false; clearInterval(blink); sizes.disconnect(); removeEventListener("mousemove", look); removeEventListener("beforeunload", bye); document.removeEventListener("visibilitychange", back); if (saving) await saving; if (unsaved) await push(); clearTimeout(again); if (vm) await vm.stop(); term?.dispose(); };

  read();
  try {
    if (!$("#xtermcss")) { const l = document.createElement("link"); l.id = "xtermcss"; l.rel = "stylesheet"; l.href = "shell/xterm.css"; await new Promise((r) => { l.onload = l.onerror = r; document.head.append(l); }); }
    const [{ Terminal }, { openMachine, machine }] = await Promise.all([import("./vendor/xterm.js"), import("./shell-run.js"), document.fonts?.load('16px "JetBrains Mono"').catch(() => {})]);
    if (live !== me) return;
    term = new Terminal({ cols: machine.cols, rows: machine.rows, fontFamily: '"JetBrains Mono", Menlo, Consolas, monospace', fontSize: 15, cursorBlink: true, scrollback: 4000, screenReaderMode: false, theme: { background: "#0d1218", foreground: "#e6ebf2", cursor: "#f0a443", selectionBackground: "#3d5a80" } });
    term.open($("#gsterm")); me.term = term; if (ctx.backend.mode === "demo") window.__gs = me; // for tools/e2e-gameshell.mjs
    term.parser.registerOscHandler(777, (d) => { if (d === "saved") keep().catch((e) => { console.error(e); say("Not saved. Run gsh check again.", true); }); if (d === "eyes;1") { beat = Date.now(); eyes.hidden = false; } if (d === "eyes;0") { beat = 0; eyes.hidden = true; } return true; });
    vm = await openMachine({ onText: (b) => term.write(b.slice()), onLoad: (k) => { const el = $("#gsmeter"); if (el) el.style.width = k * 100 + "%"; if (k === 1) wait("Starting it..."); } });
    if (live !== me) { await vm.stop(); return; }
    me.vm = vm; term.onResize(({ cols, rows }) => vm.size(cols, rows));
    if (w.save) { wait("Opening your saved game. This can take a few seconds..."); fit(); await vm.start(unb64(w.save), term.cols, term.rows); await new Promise((r) => { const off = term.onWriteParsed(() => { const b = term.buffer.active; for (let i = 0; i < b.length; i++) if (/\[mission \d+\]|Press Enter/.test(b.getLine(i)?.translateToString() || "")) { off.dispose(); r(); return; } }); setTimeout(r, 90000); }); vm.size(term.cols, term.rows); }
    else { await new Promise((r) => term.write(machine.screen, r)); await vm.start(null, term.cols, term.rows); fit(); vm.size(term.cols, term.rows); }
    if (live !== me) return;
    me.started = true; sizes.observe($("#gsterm")); $("#gsload").hidden = true; say(w.save ? `Last saved ${when(w.updated)}` : "The game saves when you finish a mission."); term.focus();
  } catch (e) { console.error(e); fail("The game did not open", "Check the connection, then reload the page. Your saved game is safe."); return; }

  // Text gets in by typing. A name can be copied from the game and pasted back into it. Nothing comes in from outside.
  let clip = "";
  term.onData((d) => { vm.type(d); const t = Date.now(); if (typed && t - typed < 60000) w.ms += t - typed; typed = t; });
  term.onSelectionChange(() => { const s = term.getSelection(); if (s) clip = s; });
  $("#gsterm").addEventListener("paste", (e) => { const t = e.clipboardData?.getData("text/plain") || ""; if (ctx.isTeacher() || (t && clip.includes(t.trim()))) return; e.preventDefault(); e.stopPropagation(); ctx.toast("Pasting from outside is turned off. Type the command. You can still copy and paste inside the game."); }, true);
  $$("[data-key]").forEach((b) => { b.onmousedown = (e) => e.preventDefault(); b.onclick = () => { vm.type(String.fromCharCode(+b.dataset.key)); term.focus(); }; });
  addEventListener("mousemove", look); addEventListener("beforeunload", bye); document.addEventListener("visibilitychange", back);
  const over = $("#gsover"); over.onclick = async () => {
    if (over.dataset.armed !== "1") { over.dataset.armed = "1"; over.textContent = "Go back to mission 1?"; setTimeout(() => { if (over.isConnected) { over.dataset.armed = ""; over.textContent = "Start over"; } }, 5000); return; }
    if (saving) await saving; if (!w.save) return renderPlay(view, ctx);
    w = { ...blank(sid), rev: w.rev, ms: w.ms, started: w.started, before: { save: w.save, done: w.done, now: w.now, at: Date.now() } }; unsaved = true; await push(); if (!unsaved) renderPlay(view, ctx);
  };
}

// ---------------------------------------------------------------- the teacher's side
const stateOf = (w) => (!w ? '<span class="muted">Not started</span>' : w.now > TOTAL ? "Finished" : `${w.now}. ${esc(missionOf(w.now).title)}`);
export async function renderShellWork(view, ctx) {
  view.innerHTML = '<p class="muted">Loading the class...</p>';
  const list = (await ctx.backend.listStudents(ctx.course().id)).sort(ctx.byLastName), work = await ctx.backend.loadWorkMany(list.map((s) => ctx.backend.workId(s.id, TASK)));
  const rows = list.map((s) => ({ s, w: work[ctx.backend.workId(s.id, TASK)] }));
  view.innerHTML = `<section class="hero"><h1>Student work</h1><p class="muted">Where each student is in the game.</p></section>
    <section class="panel"><div class="tablewrap"><table class="ctable"><thead><tr><th>Student</th><th>Missions done</th><th>On now</th><th>Checks that failed on it</th><th>Time playing</th><th>Last saved</th></tr></thead><tbody>
    ${rows.map(({ s, w }) => `<tr><td><a href="#work-of-${encodeURIComponent(s.id)}">${esc(s.name || s.login || s.email)}</a></td><td>${w ? `${doneIn(w)} of ${TOTAL}` : ""}</td><td>${stateOf(w)}</td><td>${w?.tries || ""}</td><td>${w ? clock(w.ms) : ""}</td><td>${w ? when(w.updated) : ""}</td></tr>`).join("")}
    </tbody></table></div><p class="small muted">A game saves at each <code>gsh check</code>. A student who is stuck can skip a mission: on their computer, type <code>gsh skip</code> and the teacher password.</p></section>`;
}
export async function renderShellWorkOf(view, sid, ctx) {
  const id = ctx.backend.workId(sid, TASK), [s, w] = await Promise.all([ctx.backend.findStudent({ email: sid }).then((x) => x || (sid.startsWith("gh-") ? ctx.backend.findStudent({ ghId: sid.slice(3) }) : null)), ctx.backend.loadWork(id)]), name = s?.name || s?.login || sid;
  view.innerHTML = `<section class="panel"><p class="small"><a href="#work-list">All students</a></p><h1>${esc(name)}</h1>
      ${w ? `<p>${doneIn(w)} of ${TOTAL} missions done · on ${stateOf(w)} · ${clock(w.ms)} playing · last saved ${when(w.updated)}</p>` : "<p>This student has not started the game.</p>"}
      ${w?.before ? `<p>Started over on ${when(w.before.at)}, from mission ${w.before.now}. The old game is kept.</p><div class="row"><button class="btn small" id="gsback">Put the old game back</button><span class="small muted" id="gsbackmsg" role="status"></span></div>` : ""}</section>
    ${w ? `<section class="panel"><h2>Missions</h2><div class="tablewrap"><table class="ctable"><thead><tr><th>Mission</th><th>Done</th><th>Checks it took</th></tr></thead><tbody>${missions.map((m) => { const d = w.done?.[m.n]; return `<tr><td>${m.n}. ${esc(m.title)}</td><td>${d ? when(d.t) : m.n === w.now ? "On it now" : ""}</td><td>${d ? (d.skip ? "Skipped" : d.tries) : m.n === w.now ? w.tries || "" : ""}</td></tr>`; }).join("")}</tbody></table></div></section>` : ""}`;
  const b = $("#gsback"); if (b) b.onclick = async () => {
    if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Replace the game they have now?"; return; }
    try { const { id: _, ...now } = await ctx.backend.loadWork(id), old = now.before; await ctx.backend.saveWork(id, { ...now, save: old.save, done: old.done, now: old.now, tries: 0, rev: (now.rev || 0) + 1, updated: Date.now(), before: { save: now.save, done: now.done, now: now.now, at: Date.now() } }); renderShellWorkOf(view, sid, ctx); } catch (e) { $("#gsbackmsg").textContent = "That did not work: " + (e.message || e); }
  };
}
