// The study helper on missed questions (helper-ui.js). The AI runs behind a server, in rubber-duck-review/functions/schools.js,
// which holds the key and enforces every limit. These numbers are what the page shows, so keep the two the same.
export const TUTOR_OPEN = true; // false: students do not see the button
export const HELPER_COURSES = ["csa", "dsa"]; // the same list as in schools.js
export const PER_QUESTION = 5, PER_DAY = 30, MONTH_DOLLARS = 20, KEEP_DAYS = 30, MAX_CHARS = 500;
export const OFF_LIMIT = 3, PAUSE_MINUTES = 15; // off-topic messages in a day, then a pause
const URL_ = "https://therubberduckreview.com/api/school-helper";
// idToken: the page's Firebase sign-in. The server checks it, and that the student is on the course's roster.
export async function askHelper(idToken, body) {
  let r; try { r = await fetch(URL_, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + (await idToken()) }, body: JSON.stringify(body) }); } catch (e) { throw new Error("The study helper could not be reached. Try again."); }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.error || "The study helper did not answer. Try again in a minute."), { pausedUntil: j.pausedUntil }); return j;
}
// The demo: no AI. A message with the word "essay" counts as off topic, to show the pause.
const demo = { chats: {}, off: 0, until: 0 };
export async function demoHelper(b) {
  await new Promise((r) => setTimeout(r, 300)); if (b.list) return { messages: 4, micros: 1700, reported: [], recent: Object.values(demo.chats) }; if (b.report !== undefined) return { reported: true };
  if (demo.until > Date.now()) throw Object.assign(new Error("Paused"), { pausedUntil: demo.until });
  const id = b.chat || String(Math.random()), c = (demo.chats[id] ||= { course: b.course, item: b.item, at: Date.now(), turns: [] }), off = /essay/i.test(b.message) ? ++demo.off : 0;
  if (off >= OFF_LIMIT) { demo.off = 0; demo.until = Date.now() + PAUSE_MINUTES * 6e4; }
  const reply = off ? "I can only help with this question." : "This is a sample reply. The demo has no AI behind it.\n\n1. Read the loop header.\n2. Trace `i` one pass at a time.\n\nWhat is `i` on the last pass?";
  c.turns.push({ who: "student", text: b.message, ...(off ? { off: true } : {}) }, { who: "helper", text: reply });
  return { chat: id, reply, k: c.turns.length - 1, left: PER_QUESTION - c.turns.length / 2, ...(off ? { off } : {}), ...(off >= OFF_LIMIT ? { pausedUntil: demo.until } : {}) };
}
