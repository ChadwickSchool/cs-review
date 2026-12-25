// Copied from rubber-duck-review/tutor-ui.js. Change it there and copy it again.
// The study helper on a missed question, and the admin's Helper page (reported answers and this month's cost).
import { hl, esc } from "./editor.js";
import { PER_QUESTION, PER_DAY, MONTH_DOLLARS, KEEP_DAYS, MAX_CHARS, TUTOR_OPEN, OFF_LIMIT, PAUSE_MINUTES } from "./helper-settings.js";
const inline = (s) => esc(s).replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
const block = (p) => { const l = p.split("\n"), li = /^\s*([-*]|\d+[.)]) /; if (l.length > 1 || li.test(l[0])) { const k = l.findIndex((x) => li.test(x)); if (k > -1 && l.slice(k).every((x) => li.test(x))) { const tag = /^\s*\d/.test(l[k]) ? "ol" : "ul"; return `${k ? `<p>${l.slice(0, k).map(inline).join("<br>")}</p>` : ""}<${tag}>${l.slice(k).map((x) => `<li>${inline(x.replace(li, ""))}</li>`).join("")}</${tag}>`; } } return `<p>${l.map(inline).join("<br>")}</p>`; };
export const replyHTML = (s) => String(s).trim().split(/(```[\s\S]*?```)/).map((x) => (x.startsWith("```") ? `<pre class="code"><code>${hl(x.replace(/^```\w*\n?|\n?```$/g, ""))}</code></pre>` : x.trim() ? x.trim().split(/\n{2,}/).map(block).join("") : "")).join("");
// School sites: a pause after too many off-topic messages. The server keeps it. This is only so that the page can say so.
let pausedUntil = 0; const clock = (t) => new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const pauseNote = () => `The study helper is paused until ${clock(pausedUntil)}, because ${OFF_LIMIT} messages were off topic. The written explanation is still here.`;
const START = ["Why is my answer wrong?", "Explain it another way", "Walk me through it"];

// host: the question's card. first: { course, item, choice } or { course, item, typed }. ask(body): backend.askTutor.
export function mountTutor(host, first, ask) {
  const box = document.createElement("section"); box.className = "helper"; box.innerHTML = `<button class="btn" type="button">Ask about this question</button>`; host.append(box);
  box.firstChild.addEventListener("click", () => {
    if (pausedUntil > Date.now()) { let p = box.querySelector("p"); if (!p) { p = document.createElement("p"); p.setAttribute("role", "status"); box.append(p); } p.textContent = pauseNote(); return; }
    let chat = null, busy = false; const id = "help-" + first.item;
    box.innerHTML = `<h3>Study helper</h3><p class="small muted">This is an AI, not a person, and it can be wrong. Do not type your name or anything private.</p><div class="help-log" role="log" aria-live="polite" tabindex="-1"></div>
      <div class="row help-start">${START.map((t) => `<button class="btn small" type="button">${t}</button>`).join("")}</div>
      <form><label class="small muted" for="${id}">Your question</label><textarea id="${id}" rows="2" maxlength="${MAX_CHARS}"></textarea><div class="row"><button class="btn primary" type="submit">Send</button><span class="small muted" data-left>${PER_QUESTION} messages for this question</span></div></form><p class="help-err" role="alert"></p>`;
    const q = (s) => box.querySelector(s), log = q(".help-log"), ta = q("textarea"), err = q(".help-err"), form = q("form");
    // Takes the message box away, says why, and keeps the keyboard in the helper.
    const close = (note) => { const had = form.contains(document.activeElement); form.remove(); if (note) { const p = document.createElement("p"); p.className = "small muted"; p.setAttribute("role", "status"); err.before(p); p.textContent = note; } if (had) log.focus({ preventScroll: true }); };
    const send = async (message, typed) => {
      if (busy || !message) return; busy = true; err.textContent = "";
      const you = document.createElement("div"); you.className = "help-you"; you.textContent = message; const wait = document.createElement("p"); wait.className = "muted"; wait.textContent = "Thinking...";
      log.append(you, wait); if (document.activeElement !== ta) log.focus({ preventScroll: true }); q(".help-start").hidden = true; form.querySelector("button").disabled = true; if (typed) ta.value = "";
      try {
        const r = await ask(chat ? { chat, message } : { ...first, message }), a = document.createElement("div"); a.className = "help-a" + (r.care ? " care" : ""); a.innerHTML = replyHTML(r.reply); wait.replaceWith(a);
        if (r.care) { close(); return; }
        chat = r.chat; q("[data-left]").textContent = r.left === 1 ? "1 message left" : `${r.left} messages left`;
        const rep = document.createElement("button"); rep.type = "button"; rep.className = "help-rep"; rep.textContent = "Report this answer"; a.append(rep);
        rep.addEventListener("click", async () => { rep.disabled = true; try { await ask({ chat, report: r.k }); rep.textContent = "Reported. Thank you."; } catch (e) { rep.disabled = false; rep.textContent = "That did not send. Report this answer"; } });
        if (r.pausedUntil) { pausedUntil = r.pausedUntil; err.textContent = pauseNote(); close(); }
        else if (r.off) err.textContent = `That was off topic (${r.off} of ${OFF_LIMIT} today). After ${OFF_LIMIT}, the helper pauses for ${PAUSE_MINUTES} minutes.`;
        if (!r.left && !r.pausedUntil) close("That was the last message for this question. The written explanation is still here.");
      } catch (e) { you.remove(); wait.remove(); if (e.pausedUntil) { pausedUntil = e.pausedUntil; err.textContent = pauseNote(); close(); return; } err.textContent = e.message; if (typed && !ta.value) ta.value = message; if (!log.children.length) q(".help-start").hidden = false; }
      finally { busy = false; const b = form.querySelector("button"); if (b) b.disabled = false; }
    };
    box.querySelectorAll(".help-start button").forEach((b) => b.addEventListener("click", () => send(b.textContent)));
    form.addEventListener("submit", (e) => { e.preventDefault(); send(ta.value.trim(), true); });
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(ta.value.trim(), true); } });
    ta.focus({ preventScroll: true });
  });
}

// find(course, item) -> the question's text, or "" when that deck is not loaded.
export async function renderHelper(view, api, find) {
  view.className = "wide"; view.innerHTML = `<p class="muted">Loading...</p>`;
  let d; try { d = await api.listTutor(); } catch (e) { view.innerHTML = `<section class="panel"><h1>Study helper</h1><p>It did not load. ${esc(e.message || "")}</p></section>`; return; }
  const when = (t) => new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const one = (c) => `<details class="panel"><summary>${esc(c.course.toUpperCase())} · <code>${esc(c.item)}</code> · ${when(c.at)}${c.reported ? ` · <b>Reported</b>` : ""}</summary><p class="muted">${esc(find(c.course, c.item))}</p>${c.turns.map((t, k) => (t.who === "student" ? `<div class="help-you">${t.off ? "<b>Off topic:</b> " : ""}${esc(t.text)}</div>` : `<div class="help-a${c.reports?.[k] ? " care" : ""}">${c.reports?.[k] ? "<b>Reported</b>" : ""}${replyHTML(t.text)}</div>`)).join("")}</details>`;
  const list = (xs, none) => (xs.length ? xs.sort((a, b) => b.at - a.at).map(one).join("") : `<p class="muted">${none}</p>`);
  view.innerHTML = `<section class="hero"><h1>Study helper</h1><p class="muted">${TUTOR_OPEN ? "Open to students in this site's computer science courses." : "Only you can use it right now."} Limits: ${PER_QUESTION} messages for a question, ${PER_DAY} a day, $${MONTH_DOLLARS} a month.</p></section>
  <section class="help-tiles"><div class="panel"><span class="small muted">Messages this month</span><b>${d.messages.toLocaleString("en-US")}</b></div><div class="panel"><span class="small muted">Cost this month</span><b>$${(d.micros / 1e6).toFixed(2)}</b></div><div class="panel"><span class="small muted">Reported conversations</span><b>${d.reported.length}</b></div></section>
  <h2>Reported answers</h2>${list(d.reported, "None.")}<h2>The last two days</h2>${list(d.recent, "No conversations.")}<p class="small muted">Conversations are deleted after ${KEEP_DAYS} days.</p>`;
}
