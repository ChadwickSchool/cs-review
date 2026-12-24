// End-to-end run of the demo site in Chromium. Build first (npm run build), then serve the repo on :8765 (python3 -m http.server 8765).
// Usage: node tools/e2e.mjs [folder for screenshots]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
let chromium; try { ({ chromium } = createRequire(import.meta.url)("playwright")); } catch (e) { ({ chromium } = createRequire(process.env.PLAYWRIGHT_FROM + "/")("playwright")); }
const out = process.argv[2] || "tools/.shots"; mkdirSync(out, { recursive: true });
const BASE = "http://localhost:8765/index.html?demo";
let fails = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.log("  FAIL:", m); } };
const browser = await chromium.launch();
async function open(time, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, ...opts });
  await ctx.clock.install({ time: new Date(time) });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => ok(false, "pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) ok(false, "console: " + m.text()); });
  await page.goto(BASE); await page.waitForSelector("#pwform");
  return page;
}
const go = async (page, hash, sel) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForSelector(sel); };
const text = (page) => page.textContent("#view");
const wide = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

{ // Signed out: the sign-in page, and Setup without an account
  const p = await open("2027-01-06T08:00:00");
  ok((await text(p)).includes("Chadwick School"), "school name on the sign-in page");
  ok(!/sierra|scsstudent|goblazers|Classroom 50/i.test(await p.content()), "nothing of the other school on the sign-in page");
  await p.screenshot({ path: `${out}/01-signin.png` });
  await p.click("a[href='#setup']"); await p.waitForSelector(".setupstep");
  ok(await p.$$eval(".setupstep", (x) => x.length) === 8, "eight setup steps");
  ok(await p.$$eval(".setupstep a[href^='https://github.com/new?template_owner=ChadwickSchool']", (x) => x.length) === 1, "the template link");
  await p.screenshot({ path: `${out}/02-setup.png`, fullPage: true });
  const s = await open("2027-01-06T08:00:00"); await s.click("[data-as=stranger]"); await s.waitForSelector("a[href='#setup']"); await s.click("a[href='#setup']"); await s.waitForSelector(".setupstep");
}
{ // A GitHub student on Thu 1/7
  const p = await open("2027-01-07T08:00:00");
  await p.click("[data-as=student]"); await p.waitForSelector(".choices-home");
  ok((await text(p)).includes("The Unit 3 Test is Tue, 1/12, in 5 days."), "the countdown names the Unit 3 Test");
  ok(!(await p.$("[data-focus=unit4]")), "Unit 4 review is closed before 1/13");
  ok(await p.$("[data-focus=unit3]"), "Unit 3 review is open");
  await p.screenshot({ path: `${out}/03-home.png`, fullPage: true });
  await go(p, "quests", ".questlist");
  ok(await p.$$eval(".questlist li", (x) => x.length) === 24, "24 quests");
  ok((await p.textContent(".questlist li.next")).includes("Quest 18"), "Quest 18 is next");
  await p.screenshot({ path: `${out}/04-quests.png` });
  await go(p, "quest-18", "h1:has-text('Quest 18')"); ok((await text(p)).includes("Open the Monster.java tab"), "Quest 18 is written for the editor");
  await p.screenshot({ path: `${out}/05-quest18.png` });
  await go(p, "quest-23", "h1:has-text('Quest 23')"); ok(!(await text(p)).includes("null"), "a quest with no date");
  await go(p, "home", ".choices-home"); await p.click("[data-focus=unit3]"); await p.waitForSelector("#card");
  await p.screenshot({ path: `${out}/06-review.png` });
  await go(p, "mock", ".formrow"); const t = await text(p);
  ok(t.indexOf("Unit 3 Test: Class Creation") < t.indexOf("Arrays Quiz"), "the Unit 3 forms come first");
  ok(!/midterm|warm-up/i.test(t), "no midterm or warm-up names");
  await p.screenshot({ path: `${out}/07-tests.png`, fullPage: true });
  await p.click("[data-form=u3a]"); await p.waitForSelector("textarea, input[type=radio], .choice, button"); await p.screenshot({ path: `${out}/08-test.png` });
  await p.reload(); await p.waitForSelector("#coursepick"); await p.selectOption("#coursepick", "dsa"); await p.waitForFunction(() => document.querySelector("#view").textContent.includes("Data Structures and Algorithms"));
  ok(!(await p.$("nav a[href='#mock']")) && !(await p.$("nav a[href='#quests']")), "Post AP I has no quests or tests");
  await go(p, "projects", ".questlist"); ok(await p.$$eval(".questlist li", (x) => x.length) === 34, "twelve projects and twenty-two labs");
  await p.screenshot({ path: `${out}/12-projects.png`, fullPage: true });
  for (let k = 4; k <= 15; k++) { await go(p, "project-" + k, `h1:has-text('Project ${k} ')`); ok(!/undefined|NaN/.test((await p.textContent("h1")) + (await p.textContent(".hints"))), "project " + k); ok(await p.$$eval("a.primary[href^='https://github.com/new?template_owner=']", (x) => x.length) === (k >= 6 && k <= 10 ? 0 : 1), "copy link " + k); }
  await go(p, "project-6", "h1:has-text('Percolation')"); await p.screenshot({ path: `${out}/13-project.png`, fullPage: true });
  await p.click("#preview"); await p.waitForSelector("#card"); ok((await text(p)).includes("Project 6. Percolation"), "review for one project");
  await go(p, "setup", ".setupstep"); await go(p, "home", ".choices-home"); ok((await text(p)).includes("Seam Carver"), "skills are the projects");
  await p.screenshot({ path: `${out}/09-dsa.png`, fullPage: true });
}
{ // After the test, Unit 4 opens
  const p = await open("2027-01-14T08:00:00"); await p.click("[data-as=student]"); await p.waitForSelector(".choices-home");
  ok(await p.$("[data-focus=unit4]"), "Unit 4 review is open on 1/14");
}
{ // An email student chooses a password first
  const p = await open("2027-01-07T08:00:00");
  await p.fill("#pwemail", "demo.email@example.org"); await p.fill("#pwpass", "godolphins"); await p.click("#pwform button[type=submit]");
  await p.waitForSelector("#firstpw"); await p.fill("#pwnew", "godolphins"); await p.fill("#pwnew2", "godolphins"); await p.click("#firstpw button[type=submit]");
  ok((await p.textContent(".pwmsg")).includes("other than"), "the first password is refused as a new one");
  await p.fill("#pwnew", "kelp forest 9"); await p.fill("#pwnew2", "kelp forest 9"); await p.click("#firstpw button[type=submit]"); await p.waitForSelector(".choices-home");
}
{ // The teacher
  const p = await open("2027-01-07T08:00:00"); await p.click("[data-as=teacher]"); await p.waitForSelector(".choices-home");
  await go(p, "teacher", "#rosterin"); await p.waitForSelector("#assesspanel h2");
  await p.fill("#rosterin", "Pat Reef, pat.reef@example.org\nLee Tide, lee.tide@example.org, leetide-gh, 4242"); await p.click("#addroster"); await p.waitForFunction(() => document.querySelector("#view").textContent.includes("Pat Reef") || [...document.querySelectorAll("[data-name]")].some((x) => x.value === "Pat Reef"));
  ok((await p.content()).includes("godolphins"), "the first password shows for an email student");
  await p.screenshot({ path: `${out}/10-class.png`, fullPage: true });
  await go(p, "questions", "h1"); await go(p, "quest-18", "#vidform");
}
for (const h of ["home", "setup", "quests", "quest-18", "mock", "projects", "project-7"]) { // A phone
  const p = await open("2027-01-07T08:00:00", { viewport: { width: 390, height: 800 } }); await p.click("[data-as=student]"); await p.waitForSelector(".choices-home");
  await go(p, h, h === "home" ? ".choices-home" : "h1, h2"); ok(await wide(p) <= 0, `${h} fits a phone (${await wide(p)} px over)`);
  if (h === "setup") await p.screenshot({ path: `${out}/11-phone-setup.png` });
}
console.log(`${n - fails} of ${n} checks pass`);
await browser.close(); process.exit(fails ? 1 : 0);
