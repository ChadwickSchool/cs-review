// The Projects tab (Post AP I): one page for each project. The words are in course/dsa-projects.js.
import { projects, projectDates, OWNER } from "./course/dsa-projects.js";
import { md } from "./md.js";
import { esc } from "./editor.js";
import { PROJECT_WORK, LAB_WORK } from "./workspace.js";
import { datesPanel } from "./dates-ui.js";
import { DSA_TESTS, LAB_DUE, PROJECT_DUE, dayOf } from "./course/schedule.js";
import { reportGuide } from "./course/report-guide.js";
export { projects };
const inline = (s) => md(s).replace(/^<p>([\s\S]*)<\/p>$/, "$1");
const F = "```";
const list = (tag, items) => `<${tag}>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</${tag}>`;
/** "Due Wed 2/10", or both dates for a project in two parts. */
const dueOf = (p) => (p.parts ? p.parts.map((x, k) => `Part ${k + 1} due ${dayOf(PROJECT_DUE[x.key])}`).join(", ") : PROJECT_DUE[p.n] ? "Due " + dayOf(PROJECT_DUE[p.n]) : "Optional");
const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${text}</a>`;

export function renderProjectList(view, api) {
  view.innerHTML = `<section class="hero"><h1>Projects</h1>
      <p class="muted">The course is built on these projects. Each one uses the data structures from the ones before it. The ones with a due date are written here, in the site's editor, so there is nothing to install. The others are optional. They need <a href="#setup">VS Code</a>, except when they are labs.</p></section>
    ${datesPanel([...projectDates(PROJECT_DUE).map((x) => ({ date: x.date, name: `Project ${x.n}, ${x.title}`, href: "#project-" + x.n })), ...LAB_WORK.map((x) => ({ date: LAB_DUE[x.n], name: `Lab ${x.n}, ${x.title}`, href: "#work-" + x.task })), ...DSA_TESTS.map((x) => ({ ...x, test: true }))])}
    ${[["Analysis of algorithms", "Do Labs 1 to 4 after Part 1 of Project 4, and Lab 5 after Part 2. Each page teaches what it needs, with figures to step through.", LAB_WORK.filter((p) => !p.unit)], ["Elementary sorts", "Do these after Project 7 and before Project 8. Each page teaches what it needs, with figures to step through.", LAB_WORK.filter((p) => p.unit === "sorts")], ["Mergesort", "Do these after the labs on elementary sorts and before Project 8. Lab 13 has the idea that Project 8 needs.", LAB_WORK.filter((p) => p.unit === "merge")], ["Quicksort", "Lab 15 comes first, because the other three build on it. Those come after Project 9.", LAB_WORK.filter((p) => p.unit === "quick")], ["Priority queues", "Do Labs 19, 20, and 22 after Project 8. Lab 22 has the idea that Project 9 needs. Lab 21 comes after Project 9.", LAB_WORK.filter((p) => p.unit === "heaps")], ["Symbol tables and search trees", "Do Labs 23, 25, and 26 after Project 9 and before Project 10. Lab 24 comes last. Lab 25 builds on Project 4. Lab 26 has the idea that Project 10 needs.", LAB_WORK.filter((p) => p.unit === "tables")]].map(([t, when, l]) => `<section class="panel"><h2>Labs: ${t.toLowerCase()}</h2><p class="muted">${when}</p><ol class="questlist">${l.map((p) => `<li><a href="#work-${p.task}"><span class="qdate">Due ${dayOf(LAB_DUE[p.n])}</span><span class="qname">Lab ${p.n} · ${esc(p.title)}<br><span class="small muted">${esc(p.topic)}</span></span></a></li>`).join("")}</ol></section>`).join("")}
    <section class="panel"><ol class="questlist">${projects.map((p) => { const s = api.stats("p" + p.n); return `<li><a href="#project-${p.n}"><span class="qdate">${dueOf(p)}</span><span class="qname">Project ${p.n} · ${esc(p.title)}<br><span class="small muted">${esc(p.topic)}</span></span><span class="qmeta">${s.seen} of ${s.total} reviewed</span></a></li>`; }).join("")}</ol></section>`;
}

export function renderProject(view, n, api) {
  const i = projects.findIndex((p) => p.n === n);
  if (i < 0) { location.hash = "projects"; return; }
  const p = projects[i], prev = projects[i - 1], next = projects[i + 1];
  const work = PROJECT_WORK[p.n];
  const repo = `https://github.com/${OWNER}/${p.repo}`, copy = p.accept || `https://github.com/new?template_owner=${OWNER}&template_name=${p.repo}&name=${p.repo.replace("-student", "")}&visibility=private`;
  const nav = `<nav class="questnav noprint"><a href="#projects">All projects</a><span>${prev ? `<a href="#project-${prev.n}">← ${esc(prev.title)}</a>` : ""}${next ? `<a href="#project-${next.n}">${esc(next.title)} →</a>` : ""}</span></nav>`;
  view.innerHTML = `<article class="quest">${nav}
    <section class="panel"><p class="small muted">${esc(p.topic)} · ${dueOf(p)}</p>
      <h1>Project ${p.n} · ${esc(p.title)}</h1><p>${inline(p.intro)}</p>
      <div class="row noprint">${p.parts ? p.parts.map((x, k) => `<a class="btn primary" href="#work-${PROJECT_WORK[x.key].task}">Open Part ${k + 1}</a>`).join("") : work ? `<a class="btn primary" href="#work-${work.task}">Open the editor</a>` : `<a class="btn primary" href="${esc(copy)}" target="_blank" rel="noopener">Get the project</a>`}<button class="btn" id="preview">Review for this project</button>${api.isTeacher() ? '<button class="btn ghost small" id="pprint">Print</button>' : ""}</div>
      <p class="small">${work && !p.spec ? "You write it here, in the site's editor." : work ? "The idea for this project is from Robert Sedgewick and Kevin Wayne at Princeton." : p.spec ? `Read the full assignment first: ${link(p.spec, "specification")} and ${link(p.faq, "questions and tips")}. It is by Robert Sedgewick, Kevin Wayne, and others at Princeton. The page here is a guide to it, not a replacement. The specification ends with the library classes you may use.` : `The full assignment is in the project's ${link(repo + "#readme", "README")}.`}</p></section>
    <section class="panel"><h2>What you write</h2>${list("ul", p.files)}<h2>What it uses</h2>${list("ul", p.know)}</section>
    ${work ? '<section class="panel"><h2>Tests first</h2><p>' + (p.parts ? "Each class" : "The project") + ' opens after you write tests that catch most of the broken versions. The editor has the full assignment beside your code.</p></section><section class="panel"><h2>The hidden tests</h2><p>Press <b>Submit</b> in the editor when your own tests pass. You get a score and a report, and you can submit as often as you like.</p><details><summary>How to read the report</summary>' + md(reportGuide) + "</details></section>" : `<section class="panel"><h2>Open it in VS Code</h2><p class="small">New to VS Code? <a href="#setup">Set it up first</a>.</p>${list("ol", [
      p.accept ? "Press **Get the project** and accept the assignment." : "Press **Get the project**. Pick your account as the owner, check that it says **Private**, then press **Create repository**.",
      "In VS Code, open the Command Palette (Mac: Cmd+Shift+P. Windows: Ctrl+Shift+P), type **Git: Clone**, and pick your new repository. Press **Open**, then **Yes, I trust the authors**.",
      "Wait for **Java: Ready** at the bottom of the window.",
      "In the terminal: `git switch -c development`"])}
      <h3>Run the tests</h3><p>Click the flask icon on the left edge, then the play button. To see one line for each test, use the terminal (Windows: Git Bash):</p>
      ${md(`${F}\nbash scripts/test.sh\nbash scripts/test.sh ${p.test}\n${F}`)}
      <p class="small">Most tests fail before you start, and that is right. <code>....</code> is a test that is yours to write.</p></section>`}
    <section class="panel"><h2>A path through it</h2>${list("ol", p.steps)}<h2>How to know it is done</h2>${list("ul", [...p.goals, "Every test passes, with the ones you wrote."])}</section>
    <section class="panel"><h2>Hints</h2><p class="small muted">Open one. Try again. Open the next only if you are still stuck.</p><div class="hints">${p.hints.map((h, k) => `<details${k ? " hidden" : ""}><summary>Hint ${k + 1}</summary><div>${md(h)}</div></details>`).join("")}</div></section>
    ${nav}</article>`;
  const all = [...view.querySelectorAll(".hints details")];
  all.forEach((d, k) => d.addEventListener("toggle", () => { if (d.open && all[k + 1]) all[k + 1].hidden = false; }));
  view.querySelector("#preview").onclick = () => api.review("p" + p.n);
  const pr = view.querySelector("#pprint"); if (pr) pr.onclick = () => window.print();
}
