// The Quests tab (AP CSA, spring): the crawler quests, which students write in the site's editor. Each quest page has
// a slot for the walkthrough video, the steps, the rows the checker runs, hints that open one at a time, Yours, the
// challenge, and the log questions. A teacher pastes a YouTube link into the slot (stored in Firestore, videos/<id>).
// The words come from the crawler project (course/csa-quests/index.js is generated: see the comment at its top).
import { quests } from "./course/csa-quests/index.js";
import { md } from "./md.js";
import { SETUP } from "./course/setup.js";
import { site } from "./site.js";
import { esc } from "./editor.js";
import { steps, yoursText } from "./workspace.js";
import { datesPanel, isoToday as today } from "./dates-ui.js";
import { CSA_TESTS, dayOf } from "./course/schedule.js";
import { FINAL } from "./course/csa-final.js";

export { quests };
const $ = (sel, root = document) => root.querySelector(sel);
const inline = (s) => md(s).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
const videoKey = (courseId, n) => `${courseId}-q${n}`;
const SECTIONS = [
  { id: "3", title: "Unit 3 · Your own classes" },
  { id: "4A", title: "Unit 4A · Arrays, ArrayList, searching and sorting" },
  { id: "4B", title: "Unit 4B · 2D arrays, files, data, recursion" },
];

// A YouTube link in any of its usual shapes, or the 11-character id alone. null when it is not one.
export function youtubeId(text) {
  const s = String(text || "").trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);
  return m ? m[1] : null;
}

/** The list: every quest by date, the next one marked. */
export async function renderQuestList(view, api) {
  const videos = await api.videos();
  const t = today(), next = quests.filter((q) => q.due && q.due >= t).sort((a, b) => a.due.localeCompare(b.due) || a.n - b.n)[0];
  view.innerHTML = `<section class="hero">
      <h1>Quests</h1>
      <p class="muted">The crawler quests, one page each: the walkthrough video, the steps, the rows the checker runs, Yours, and the challenge. You write them here, in the site's editor. There is nothing to install.</p>
      <div class="row"><a class="btn primary" href="#game">Play the crawler</a><a class="btn" href="#work-game">Make the game yours</a></div>
    </section>
    ${datesPanel([...quests.filter((q) => q.due).map((q) => ({ date: q.due, name: `Quest ${q.n}, ${q.title}`, href: "#quest-" + q.n })), { date: FINAL.dates.plan, name: "Final project, the plan", href: "#work-final" }, { date: FINAL.dates.runs, name: "Final project, a version that runs", href: "#work-final" }, ...CSA_TESTS.map((x) => ({ ...x, test: true }))])}
    ${SECTIONS.map((sec) => { const list = quests.filter((q) => q.section === sec.id); return list.length ? `<section class="panel">
      <h2>${esc(sec.title)}</h2>
      <ol class="questlist">${list.map((q) => `<li class="${q === next ? "next" : q.due && q.due < t ? "past" : ""}">
          <a href="#quest-${q.n}"><span class="qdate">${q.due ? "Due " + esc(q.dueDay) : "Optional"}</span><span class="qname">Quest ${q.n} · ${esc(q.title)}</span><span class="qmeta">${q.points} points${videos[videoKey(api.courseId, q.n)] ? ' · <span class="badge">video</span>' : ""}${q === next ? ' · <span class="badge now">next</span>' : ""}</span></a>
        </li>`).join("")}</ol>
    </section>` : ""; }).join("")}
    <section class="panel"><h2>Final project · ${esc(FINAL.title)}</h2>
      <p>Design a new part for the crawler, write its classes, and put it in the game. The plan is due ${dayOf(FINAL.dates.plan)}, and a version that runs is due ${dayOf(FINAL.dates.runs)}. Show it on ${dayOf(FINAL.dates.show)} in grade 11, or ${dayOf(FINAL.dates.show2)} in grades 9 and 10.</p>
      <p><a class="btn" href="#work-final">Open the final project</a></p></section>
    <section class="panel small muted"><p>Your files carry over from one quest to the next. The numbers skip 24, so nothing is missing.</p></section>`;
}

const rowsTable = (rows, start, pts, label = "points") => `<div class="tablewrap"><table class="ctable rows"><thead><tr><th>row</th><th>what the checker runs</th><th>${label}</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${start + i}</td><td>${esc(r)}</td><td>${pts}</td></tr>`).join("")}</tbody></table></div>`;

const hints = (list, name) => `<div class="hints" data-hints>${list.map((h, i) => `<details${i ? " hidden" : ""}><summary>${name} ${i + 1}</summary><div>${md(h)}</div></details>`).join("")}</div>`;

function videoHTML(id, q) {
  if (id) return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="Walkthrough video: Quest ${q.n}, ${esc(q.title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  return `<div class="video soon" role="note"><span class="play" aria-hidden="true">▶</span><div><b>Walkthrough video coming</b><p class="small muted">The steps below have everything the video will show.</p></div></div>`;
}

/** One quest. */
export async function renderQuest(view, n, api) {
  const i = quests.findIndex((q) => q.n === n);
  if (i < 0) { location.hash = "quests"; return; }
  const q = quests[i], prev = quests[i - 1], next = quests[i + 1];
  const videos = await api.videos(), key = videoKey(api.courseId, q.n), vid = videos[key]?.yt || null;
  const main = q.rows.length, yp = q.yoursPoints;
  view.innerHTML = `<article class="quest">
    <nav class="questnav noprint"><a href="#quests">All quests</a><span>${prev ? `<a href="#quest-${prev.n}">← Quest ${prev.n}</a>` : ""}${next ? `<a href="#quest-${next.n}">Quest ${next.n} →</a>` : ""}</span></nav>
    <section class="panel">
      <p class="small muted">Unit ${q.section || q.unit} · ${esc(q.meeting)} · CED ${esc(q.ced)}</p>
      <h1>Quest ${q.n} · ${esc(q.title)}</h1>
      <p><b>${q.due ? `Started in class ${esc(q.day)}. Due ${esc(q.dueDay)}. ` : "Optional. "}About ${esc(q.minutes)} minutes. ${q.points} points${yp ? `, ${yp} in Yours` : ""}.</b><br>File: ${q.file.split(" and ").map((f) => f.split(", ").map((g) => `<code>${esc(g)}</code>`).join(", ")).join(" and ")}</p>
      <div class="noprint" id="qvideo">${videoHTML(vid, q)}</div>
      ${api.isTeacher() ? `<form class="row small noprint" id="vidform"><label>YouTube link <input name="yt" size="40" value="${vid ? `https://youtu.be/${esc(vid)}` : ""}" placeholder="https://youtu.be/..."></label><button class="btn small">Save</button>${vid ? '<button type="button" class="btn small ghost" id="vidrm">Remove</button>' : ""}<span id="vidmsg" class="muted" role="status"></span></form>` : ""}
      <p>${inline(q.intro)}</p>
      <div class="row noprint"><a class="btn primary" href="#work-q${q.n}">Open the editor</a><a class="btn" href="#game">Play the crawler</a>${api.isTeacher() ? '<button class="btn ghost small" id="qprint">Print this quest</button>' : ""}</div>
    </section>
    <section class="panel"><h2>What you write</h2>${md(q.write)}</section>
    <section class="panel"><h2>Steps</h2><ol class="qsteps">${steps(q).map((s) => `<li>${md(s)}</li>`).join("")}</ol></section>
    <section class="panel"><h2>The rows the checker runs</h2>
      <p class="small muted">One point a row. <b>Check</b>, in the editor, runs them all and shows each FAIL with the call it made, what came back, and what should have.</p>
      ${rowsTable(q.rows, 1, 1)}
      <h3>Getting started</h3><p class="small muted">Open one hint. Try again. Open the next only if you are still stuck.</p>${hints(q.start, "Hint")}
    </section>
    ${q.yours ? `<section class="panel"><h2>Yours · ${esc(q.yours.title)}</h2>${md(yoursText(q))}${rowsTable(q.yours.rows, main + 1, 1)}</section>` : ""}
    <section class="panel"><h2>Challenge · ${esc(q.challenge.title)}</h2>
      <p><b>Extra. Not graded. The checker marks it <code>extra</code>.</b> File: <code>${esc(q.challenge.file)}</code></p>
      ${md(q.challenge.body)}${rowsTable(q.challenge.rows, 1, "extra", "")}
      <h3>Hints</h3>${hints(q.challenge.hints, "Hint")}
    </section>
    <section class="panel"><h2>For the log</h2><ol>${q.log.map((l) => `<li>${inline(l)}</li>`).join("")}</ol></section>
    <nav class="questnav noprint"><a href="#quests">All quests</a><span>${prev ? `<a href="#quest-${prev.n}">← Quest ${prev.n}</a>` : ""}${next ? `<a href="#quest-${next.n}">Quest ${next.n} →</a>` : ""}</span></nav>
  </article>`;

  // Hints open one at a time: opening one shows the button for the next.
  view.querySelectorAll("[data-hints]").forEach((box) => box.querySelectorAll("details").forEach((d, k, all) => d.addEventListener("toggle", () => { if (d.open && all[k + 1]) all[k + 1].hidden = false; })));
  const pr = $("#qprint", view); if (pr) pr.onclick = () => {
    const shut = [...view.querySelectorAll("details")].map((d) => [d, d.open, d.hidden]);
    shut.forEach(([d]) => { d.hidden = false; d.open = true; });
    window.addEventListener("afterprint", () => shut.forEach(([d, open, hidden]) => { d.open = open; d.hidden = hidden; }), { once: true });
    window.print();
  };
  const form = $("#vidform", view);
  if (form) {
    const msg = $("#vidmsg", view);
    form.onsubmit = async (e) => {
      e.preventDefault();
      const id = youtubeId(new FormData(form).get("yt"));
      if (!id) { msg.textContent = "That is not a YouTube link."; return; }
      msg.textContent = "Saving...";
      try { await api.saveVideo(key, id); renderQuest(view, n, api); } catch (err) { msg.textContent = "Could not save: " + (err.message || err); }
    };
    const rm = $("#vidrm", view);
    if (rm) rm.onclick = async () => {
      if (rm.dataset.armed !== "1") { rm.dataset.armed = "1"; rm.textContent = "Remove the video?"; return; }
      try { await api.removeVideo(key); renderQuest(view, n, api); } catch (err) { msg.textContent = "Could not remove: " + (err.message || err); }
    };
  }
}

/** The walkthrough video of an assignment, and a teacher's form for its link. */
export async function videoSlot(el, n, api, title, again) {
  const videos = await api.videos(), key = videoKey(api.courseId, n), vid = videos[key]?.yt || null; if (!el) return;
  el.innerHTML = `${vid ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}" title="Walkthrough video: ${esc(title)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>` : ""}
    ${api.isTeacher() ? `<form class="row small"><label>YouTube link <input name="yt" size="32" value="${vid ? `https://youtu.be/${esc(vid)}` : ""}" placeholder="https://youtu.be/..."></label><button class="btn small">Save</button><span class="muted" role="status"></span></form>` : ""}`;
  const form = $("form", el); if (!form) return;
  form.onsubmit = async (e) => {
    e.preventDefault(); const msg = $("[role=status]", form), text = String(new FormData(form).get("yt")).trim(), id = youtubeId(text);
    if (text && !id) { msg.textContent = "That is not a YouTube link."; return; }
    try { if (id) await api.saveVideo(key, id); else if (vid) await api.removeVideo(key); again(); } catch (err) { msg.textContent = "Could not save: " + (err.message || err); }
  };
}

// ------------------------------------------------------------------ setup day
// Open without signing in: a student has to be able to read it before their account exists.
export function renderSetup(view) {
  const step = (st, n) => `<section class="panel setupstep"><h2>${n}. ${esc(st.title)}</h2>
    ${st.both ? md(st.both) : ""}
    ${st.mac ? `<div class="osrow"><div><h3>Mac</h3>${md(st.mac)}</div><div><h3>Windows</h3>${md(st.win)}</div></div>` : ""}
    ${st.after ? md(st.after) : ""}
    <p class="check"><b>You should see:</b> ${inline(st.see)}</p></section>`;
  let n = 0;
  view.innerHTML = `<article class="quest">
    <nav class="questnav noprint"><a href="#home">Home</a><button class="btn ghost small" id="setupprint">Print</button></nav>
    <section class="hero"><span class="eyebrow">${esc(site.school)}</span><h1>Setting up VS Code</h1><p>${inline(SETUP.intro)}</p></section>
    ${SETUP.parts.map((part) => `<h2 class="setuppart">${esc(part.title)}</h2><p class="small muted">${inline(part.note)}</p>${part.steps.map((st) => step(st, ++n)).join("")}`).join("")}
    <section class="panel"><h2>If something breaks</h2>${md(SETUP.trouble)}</section>
    <section class="panel"><h2>After this</h2>${md(SETUP.daily)}</section>
  </article>`;
  $("#setupprint", view).onclick = () => window.print();
}
