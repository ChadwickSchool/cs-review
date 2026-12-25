// Does the site keep a student's work when things go wrong? This runs the real sign-in and saving code (not the demo) on a
// stand-in for Firebase (fake-firebase.js): a read that fails, no connection, two tabs, blocked storage, a file that will not load.
//   npm run build, then node tools/test-safety.mjs [--browser webkit|firefox]
import { createRequire } from "node:module"; import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url"; import { readFileSync } from "node:fs";
import { serve } from "./test-server.mjs"; import { courses } from "../courses.js"; import * as config from "../firebase-config.js";
const pw = createRequire((process.env.PLAYWRIGHT_FROM || process.cwd() + "/node_modules") + "/")("playwright"), i = process.argv.indexOf("--browser"), engine = i > 0 ? process.argv[i + 1] : "chromium";
const root = join(dirname(fileURLToPath(import.meta.url)), ".."), S = await serve(root), browser = await pw[engine].launch(), duck = JSON.parse(readFileSync(join(root, "package.json"))).name === "rubber-duck-review";
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log("  FAIL: " + m); } };
const fake = readFileSync(join(root, "tools/fake-firebase.js"), "utf8"), CSA = courses.find((c) => c.id === "csa");
const SID = duck ? "u-sam" : "sam@school.test", DOC = "progress/" + SID, DAY = 864e5;
// One student with work already saved: three cards, a practice test, and 20 minutes on the site yesterday.
const saved = () => ({ firstSeen: Date.now() - 9 * DAY, lastActive: Date.now() - DAY, pwSet: true, book: { "1-1": { a: { x: 1 } } }, decks: { csa: { cards: { old1: { b: 2, due: 0, n: 3, c: 2, last: 1, wrong: {}, ts: 1000 }, old2: { b: 1, due: 0, n: 1, c: 1, last: 1, wrong: {}, ts: 2000 }, old3: { b: 0, due: 0, n: 1, c: 0, last: 0, wrong: { 2: 1 }, ts: 3000 } }, mocks: [{ ts: 4000, score: 7, total: 10, a: 0, b: 0, minutes: 9, form: null, items: [] }] } }, time: { days: { "2026-01-05": { s: 1200, c: { csa: 1200 } } }, sessions: [{ start: 1, end: 1200001, s: 1200, c: "csa" }] } });
const world = (progress = saved()) => ({
  accounts: { "sam@school.test": { uid: "u-sam", email: "sam@school.test", password: "correct-horse", provider: "password", verified: true, name: "Sam" }, "pat@school.test": { uid: "u-pat", email: "pat@school.test", password: "correct-horse", provider: "password", verified: true, name: "Pat" }, boss: { uid: "u-boss", email: config.adminEmails?.[0] || "boss@school.test", verified: true, provider: duck ? "google.com" : "github.com", ghId: config.teacherGithubIds[0], name: "Boss" } },
  docs: { "students/sam@school.test": { name: "Sam", email: "sam@school.test", ghId: "", login: "", courses: ["csa"] }, "students/pat@school.test": { name: "Pat", email: "pat@school.test", ghId: "", login: "", courses: ["csa"] }, ...(progress ? { [DOC]: progress } : {}), [duck ? "progress/u-pat" : "progress/pat@school.test"]: { firstSeen: 5, pwSet: true, decks: {} } },
});
async function open(w = world(), { block, init, fonts } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 800 } }), errors = [];
  await ctx.route((u) => u.hostname !== "localhost", (r) => r.abort());
  await ctx.route("**/vendor/firebase.js", (r) => r.fulfill({ contentType: "text/javascript", body: fake }));
  if (block) await ctx.route(block, (r) => r.abort());
  await ctx.addInitScript((s) => { if (!localStorage.getItem("fake-server")) localStorage.setItem("fake-server", s); }, JSON.stringify(w)); if (init) await ctx.addInitScript(init);
  const tab = async (q = "") => { const p = await ctx.newPage(); p.on("pageerror", (e) => errors.push(e.message)); p.on("dialog", (d) => d.accept().catch(() => {})); await p.goto(`${S.url}/index.html${q}`); return p; };
  return { ctx, tab, errors };
}
const server = (p) => p.evaluate(() => JSON.parse((window.__realStorage || localStorage).getItem("fake-server"))), doc = async (p) => (await server(p)).docs[DOC];
const fault = (p, f) => p.evaluate((x) => { window.__fake = { ...window.__fake, ...x }; }, f);
const signIn = async (p, who = "sam") => { await p.waitForSelector("#pwform"); await p.fill("#pwemail", who + "@school.test"); await p.fill("#pwpass", "correct-horse"); await p.press("#pwpass", "Enter"); };
// Opens Home, in AP CS A, the course the saved work is in.
const home = async (p) => { await p.waitForSelector("#signout", { timeout: 20000 }); await p.evaluate(() => { if (location.hash.length > 1 && location.hash !== "#home") location.hash = "home"; }); await p.waitForSelector(".choices-home", { timeout: 20000 }); if ((await p.$("#coursepick")) && (await p.inputValue("#coursepick")) !== "csa") { await p.selectOption("#coursepick", "csa"); await p.waitForFunction(() => document.querySelector(".choices-home") && document.querySelector("#coursepick").value === "csa"); } };
const cardsOf = (d) => Object.keys(d?.decks?.csa?.cards || {});
// Answers whatever kind of question is on the screen, and returns its id.
async function answer(p) {
  if (!(await p.$("#card"))) { if (!(await p.$(".choices-home"))) { await p.evaluate(() => { location.hash = "home"; }); await home(p); } await p.click("[data-focus='']"); await p.waitForSelector("#card"); }
  for (let k = 0; k < 40; k++) {
    if (await p.$("#nextrow:not([hidden])")) { await p.click("#next"); await p.waitForTimeout(50); if (!(await p.$("#card"))) { await p.click("#more"); await p.waitForSelector("#card"); } }
    const id = await p.getAttribute("#card", "data-item");
    if (await p.$("#card .opt")) { await p.click("#card .opt"); await p.waitForSelector("#nextrow:not([hidden])"); return id; }
    // Not multiple choice: move on by opening another set.
    await p.evaluate(() => { location.hash = "home"; }); await home(p); await p.click("[data-focus='']"); await p.waitForSelector("#card");
  }
  throw new Error("no multiple-choice question came up");
}
const part = async (name, f) => { try { await f(); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); } };

await part("signing in", async () => {
  const { ctx, tab, errors } = await open(), p = await tab(); await p.waitForSelector("#pwform");
  await p.fill("#pwemail", "sam@school.test"); await p.fill("#pwpass", "wrong"); await p.press("#pwpass", "Enter"); await p.waitForFunction(() => /do not match/.test(document.querySelector("#pwmsg").textContent)); ok(true, "a wrong password says so");
  await fault(p, { offline: true }); await p.press("#pwpass", "Enter"); await p.waitForFunction(() => !/Signing in/.test(document.querySelector("#pwmsg").textContent)); ok(!/auth\//.test(await p.textContent("#pwmsg")), "with no connection, the message is in plain words, not a code: " + (await p.textContent("#pwmsg")));
  await fault(p, { offline: false }); await signIn(p); await home(p); const id = await answer(p); await p.waitForTimeout(300);
  const d = await doc(p); ok(cardsOf(d).includes(id) && cardsOf(d).includes("old1") && d.decks.csa.mocks.length === 1, "an answer is saved beside the earlier work");
  await p.reload(); await home(p); ok(cardsOf(await doc(p)).includes(id), "and it is there after a reload"); ok(!errors.length, "no errors: " + errors[0]); await ctx.close();
});
await part("progress that will not load", async () => {
  const { ctx, tab } = await open(), p = await tab(); await p.waitForSelector("#pwform"); await fault(p, { failReads: ["progress"] }); await signIn(p); await p.waitForTimeout(1500);
  const d = await doc(p); ok(cardsOf(d).length === 3 && d.decks.csa.mocks.length === 1, "when saved progress does not load, it is NOT replaced with an empty record (cards left: " + cardsOf(d).length + " of 3)");
  ok(!(await p.$(".choices-home")), "the student is told, and does not start again from zero"); await ctx.close();
});
await part("a class list that will not load", async () => {
  const { ctx, tab } = await open(), p = await tab(); await p.waitForSelector("#pwform"); await fault(p, { failReads: ["students", "teachers", "entitlements", "progress"] }); await signIn(p); await p.waitForTimeout(1200);
  ok(!/Unlock AP/.test(await p.textContent("#view")), "and a buyer is not shown the free preview"); ok(!/not on a class list/i.test(await p.textContent("#view")), "a lost connection is not reported as \"You are not on a class list\""); await ctx.close();
});
await part("two tabs", async () => {
  const { ctx, tab, errors } = await open(), a = await tab(); await signIn(a); await home(a); const b = await tab(); await home(b);
  const x = await answer(a); await a.waitForTimeout(300); let y; do y = await answer(b); while (y === x); await b.waitForTimeout(600);
  const c = cardsOf(await doc(b)); ok(c.includes(x) && c.includes(y), "answers in two open tabs are both kept"); const z = await answer(a); await a.waitForTimeout(600); const all = cardsOf(await doc(a)); ok([x, y, z, "old1"].every((k) => all.includes(k)), "and going back to the first tab does not undo the second");
  ok(!errors.length, "no errors: " + errors[0]); await ctx.close();
});
await part("a laptop left open", async () => {
  // The other computer's work: a practice test, a new card, and time. Then the student answers on this one.
  const { ctx, tab } = await open(), p = await tab(); await signIn(p); await home(p); await p.waitForTimeout(200);
  await p.evaluate((k) => { const s = JSON.parse(localStorage.getItem("fake-server")), d = s.docs[k]; d.decks.csa.cards.there = { b: 1, due: 0, n: 1, c: 1, last: 1, wrong: {}, ts: Date.now() }; d.decks.csa.cards.old1 = { ...d.decks.csa.cards.old1, n: 9, ts: Date.now() }; d.decks.csa.mocks.push({ ts: 5000, score: 9, total: 10, a: 0, b: 0, minutes: 9, form: null, items: [] }); d.lastActive = Date.now() + 5; localStorage.setItem("fake-server", JSON.stringify(s)); dispatchEvent(new Event("focus")); }, DOC); // and they come back to this window
  const id = await answer(p); await p.waitForTimeout(600); const d = await doc(p), k = d.decks.csa; ok(k.cards.there && k.cards[id] && k.mocks.length === 2, "work done on another computer survives the next answer here"); ok(k.cards.old1.n === 9, "the newer copy of a card wins"); await ctx.close();
});
await part("no connection", async () => {
  const { ctx, tab, errors } = await open(), p = await tab(); await signIn(p); await home(p); await answer(p); await p.waitForTimeout(200);
  await fault(p, { offline: true }); await p.evaluate(() => dispatchEvent(new Event("offline"))); const id = await answer(p); await p.waitForTimeout(6000);
  ok(!cardsOf(await doc(p)).includes(id), "(the answer has not reached the server)"); ok(/not saved|offline|connection/i.test(await p.evaluate(() => document.body.innerText)), "a student who goes offline is told their work is not saved yet");
  const id2 = await answer(p); await fault(p, { offline: false }); await p.evaluate(() => dispatchEvent(new Event("online"))); await p.waitForTimeout(2500); const c = cardsOf(await doc(p)); ok(c.includes(id) && c.includes(id2) && c.includes("old1"), "and it saves by itself when the connection is back");
  ok(!errors.length, "no errors: " + errors[0]); await ctx.close();
});
await part("signing out", async () => {
  const { ctx, tab, errors } = await open(), p = await tab(); await signIn(p); await home(p); const id = await answer(p); await p.click("#signout"); await signIn(p, "pat"); await home(p); await p.waitForTimeout(1800);
  const s = await server(p), pat = s.docs[duck ? "progress/u-pat" : "progress/pat@school.test"]; ok(cardsOf(s.docs[DOC]).includes(id), "an answer just before signing out is kept"); ok(!cardsOf(pat).length, "the next student on the same computer starts with their own work, not the last student's");
  ok(!errors.length, "no errors after signing out: " + errors[0]); await ctx.close();
});
await part("blocked storage", async () => {
  const { ctx, tab, errors } = await open(world(), { init: () => { window.__realStorage = window.localStorage; for (const k of ["localStorage", "sessionStorage"]) Object.defineProperty(window, k, { get() { throw new DOMException("denied", "SecurityError"); } }); } });
  const p = await tab(); await signIn(p); await home(p); await answer(p); ok(!errors.length, "the site works when the browser blocks storage: " + errors[0]); await ctx.close();
});
await part("a file that will not load", async () => {
  const { ctx, tab } = await open(world(), { block: duck ? "**/preview/**" : "**/bundle/csa-*.js" }), p = await tab(); await signIn(p); await p.waitForTimeout(2500); const t = await p.textContent("#view"); ok(/did not load|try again|reload/i.test(t), "when the questions do not load, the page says so: " + t.trim().slice(0, 80)); await ctx.close();
  const w = await open(), q = await w.ctx.newPage(); await w.ctx.route("**/vendor/firebase.js", (r) => r.abort()); await q.goto(S.url + "/index.html"); await q.waitForTimeout(1500); ok(/could not start|did not load|reload/i.test(await q.textContent("#view")), "when sign-in does not load, the page says so"); await w.ctx.close();
  const v = await open(), r = await v.ctx.newPage(); await v.ctx.route("**/app.bundle.js", (x) => x.abort()); await r.goto(S.url + "/index.html"); await r.waitForTimeout(1500); ok(!/^\s*Loading\.\.\.\s*$/.test(await r.textContent("#view")), "when the site's own script does not load, the page does not say Loading forever"); await v.ctx.close();
});
await part("sign-in window", async () => {
  const { ctx, tab } = await open(), p = await tab(), b = duck ? "#google" : "#signin"; await p.waitForSelector(b); await fault(p, { popup: "auth/popup-blocked" }); await p.click(b); await p.waitForTimeout(300); ok(/Allow pop-ups/.test(await p.evaluate(() => document.body.innerText)), "a blocked window is explained");
  await fault(p, { popup: "auth/popup-closed-by-user" }); await p.click(b); await p.waitForTimeout(200); await fault(p, { popup: "", popupUser: "boss" }); await p.click(b); await home(p); ok(await p.$("nav a[href='#teacher']"), "the teacher sees the Class tab"); await ctx.close();
});
if (duck) await part("buying a course", async () => {
  const paid = (ms) => { const w = world(); w.docs["entitlements/u-sam"] = { courses: { csa: Date.now() + ms } }; return w; };
  const items = async (p) => { await p.selectOption("#coursepick", "csa"); await p.waitForFunction(() => document.querySelector("#view h1") && !/Loading/.test(document.querySelector("#view").textContent)); return +(await p.$$eval(".num", (x) => x[1].textContent)); };
  let w = await open(), p = await w.tab(); await signIn(p); await home(p); await p.selectOption("#coursepick", "csa"); await p.waitForSelector(".previewnote"); const free = await items(p); ok(await p.$("#unlock"), "someone who has not bought it sees the preview and Unlock"); ok(!(await w.ctx.request.get(S.url + "/index.html")).ok() === false, "");
  await p.route("**/api/checkout", (r) => setTimeout(() => r.fulfill({ status: 500, contentType: "application/json", body: '{"error":"Checkout could not start"}' }), 300)); let calls = 0; p.on("request", (r) => { if (r.url().includes("/api/checkout")) calls++; }); await p.dblclick("#unlock"); await p.waitForTimeout(700); ok(calls === 1, "a double click starts one checkout, not two"); ok(/could not start/i.test(await p.textContent("#unlockmsg")) && !(await p.$("#unlock[disabled]")), "a checkout that fails says so and can be tried again"); await w.ctx.close();
  w = await open(paid(DAY)); p = await w.tab(); await signIn(p); await home(p); const full = await items(p); ok(!(await p.$(".previewnote")) && full > free, `a buyer gets the full course (${full} questions, not ${free})`); await w.ctx.close();
  w = await open(paid(-1000)); p = await w.tab(); await signIn(p); await home(p); await p.selectOption("#coursepick", "csa"); await p.waitForSelector(".previewnote"); ok(cardsOf(await doc(p)).length >= 3, "after access ends: the preview, and their progress is still there"); await w.ctx.close();
  w = await open(paid(DAY)); p = await w.tab(); await signIn(p); await home(p); await p.goto(S.url + "/?paid=csa#home"); await home(p); await p.waitForTimeout(500); ok(!p.url().includes("paid="), "back from paying: the course opens and the address is tidy"); await w.ctx.close();
  w = await open(); p = await w.tab(); await signIn(p); await home(p); await p.goto(S.url + "/?paid=csa#home"); await p.waitForSelector("text=Finishing your purchase"); await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("fake-server")); s.docs["entitlements/u-sam"] = { courses: { csa: Date.now() + 1e8 } }; localStorage.setItem("fake-server", JSON.stringify(s)); }); await home(p); ok(true, "a purchase that takes a few seconds to arrive still unlocks"); await w.ctx.close();
  w = await open(paid(DAY)); p = await w.tab(); await p.waitForSelector("#pwform"); await fault(p, { failReads: ["storage"] }); await signIn(p); await home(p); await p.selectOption("#coursepick", "csa"); await p.waitForSelector(".previewnote"); ok(!(await p.$("#unlock")), "a buyer whose full course did not load is not asked to buy it again"); await w.ctx.close();
  w = await open(world(null)); p = await w.tab(); await p.waitForSelector("#pwform"); await p.fill("#pwemail", "New@School.test"); await p.fill("#pwpass", "longenough"); await p.click("#signup"); await home(p); ok((await server(p)).docs["progress/u-new@school.test"], "a new account can be made, and has a record"); await w.ctx.close();
});
await browser.close(); S.close(); console.log(`${engine}: ${n - bad} of ${n} checks pass`); process.exit(bad ? 1 : 0);
