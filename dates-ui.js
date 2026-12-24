// The Due dates panel, on the Quests page and the Projects page: the next few dates, and all of them behind one click.
import { dayOf } from "./course/schedule.js";
import { esc } from "./editor.js";
export const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const cap = (s) => s[0].toUpperCase() + s.slice(1);

/** items: { date, name, note, href, test }. The same day: work first, then the test. */
export function datesPanel(items) {
  const t = isoToday(), all = [...items].sort((a, b) => a.date.localeCompare(b.date) || !!a.test - !!b.test), next = all.filter((x) => x.date >= t);
  const row = (x) => `<li class="${x.test ? "test" : ""}${x.date < t ? " past" : ""}"><span class="qdate">${dayOf(x.date)}</span><span>${x.href ? `<a href="${x.href}">${esc(x.name)}</a>` : `<b>${esc(cap(x.name))}</b>`}${x.note ? ` <span class="small muted">${esc(x.note)}</span>` : ""}</span></li>`;
  return `<section class="panel" id="duedates"><h2>Due dates</h2>${next.length ? `<ul class="duelist">${next.slice(0, 5).map(row).join("")}</ul>` : '<p class="muted">Nothing more is due.</p>'}
    <details><summary>All dates</summary><ul class="duelist">${all.map(row).join("")}</ul></details></section>`;
}
