// The editor, in Chromium, with the real server: start algs-grader's server/local.sh (port 8080), serve this folder on 8765,
// then PLAYWRIGHT_FROM=... node tools/e2e-editor.mjs [folder for pictures] [algs-grader folder]
import { createRequire } from "node:module"; import { readFileSync as rd, mkdirSync } from "node:fs";
const { chromium } = createRequire((process.env.PLAYWRIGHT_FROM || process.cwd() + "/node_modules") + "/")("playwright");
const out = process.argv[2] || "/tmp/shots", G = process.argv[3] || "../algs-grader", B = "http://localhost:8765/index.html?demo&runner=8080"; mkdirSync(out, { recursive: true });
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log("  FAIL: " + m); } };
const b = await chromium.launch({ args: ["--disable-dev-shm-usage"] }), ctx = await b.newContext({ viewport: { width: 1360, height: 820 } }); await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: "http://localhost:8765" });
const p = await ctx.newPage(); p.on("pageerror", (e) => ok(false, "page error: " + e.message));
const ta = ".ed-ta", val = () => p.$eval(ta, (e) => e.value), outText = () => p.textContent("#wkout"), done = () => p.waitForFunction(() => !/\.\.\.$/.test(document.querySelector("#wkout").textContent.trim()), null, { timeout: 60000 });
const go = async (h, s) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForSelector(s); };
const signIn = async (who) => { if (await p.$("#signout")) await p.click("#signout"); await p.waitForSelector(`[data-as=${who}]`); await p.click(`[data-as=${who}]`); await p.waitForSelector("#signout"); };
// Typing by hand, the way a student would, into an editor that indents for them.
const type = async (text) => { await p.click(ta); await p.keyboard.press("ControlOrMeta+A"); await p.keyboard.press("Delete"); for (const line of text.split("\n")) { if (line.trim()) await p.keyboard.type(line.trim(), { delay: 0 }); await p.keyboard.press("Enter"); } };
await p.goto(B); await signIn("student");
await go("quest-18", "h1:has-text('Quest 18')"); ok(await p.$("a[href='#work-q18']"), "the quest page opens the editor"); ok(!(await p.$("#qprint")), "no print button for a student");
ok(await p.evaluate(() => getComputedStyle(document.querySelector("article p")).userSelect) === "none", "the quest's words cannot be selected");
await p.click("a[href='#work-q18']"); await p.waitForSelector(ta); ok((await val()).includes("NOT STARTED YET"), "starts from the template");
await p.waitForTimeout(400); await p.screenshot({ path: out + "/e1-quest.png" });
await p.click("#b1"); await done(); ok(/not started/.test(await outText()), "check, before starting");
// pasting
await p.evaluate(() => navigator.clipboard.writeText("public class FromAChatbot { }")); await p.click(ta); await p.keyboard.press("ControlOrMeta+V"); ok(!(await val()).includes("Chatbot"), "a paste is stopped");
await p.evaluate(() => { const t = document.querySelector(".ed-ta"); t.dispatchEvent(new InputEvent("beforeinput", { inputType: "insertText", data: "return everything;", bubbles: true, cancelable: true })) && 0; t.value += "// put here by a script"; t.dispatchEvent(new Event("input", { bubbles: true })); }); ok(!(await val()).includes("by a script"), "text put in by a script is taken out");
await p.evaluate(() => { document.querySelector(".ed-ta").value += "// quietly"; }); await p.waitForTimeout(2300); ok(!(await val()).includes("quietly"), "so is text put in quietly");
const M = rd(G + "/server/tests/Monster.java", "utf8"); await type(M); ok((await val()).includes("return health;"), "typing works");
// moving code inside the editor
await p.keyboard.press("ControlOrMeta+Home"); await p.keyboard.press("Shift+End"); await p.keyboard.press("ControlOrMeta+C"); ok(await p.evaluate(() => navigator.clipboard.readText()) === "public class FromAChatbot { }", "copying puts nothing on the clipboard");
await p.keyboard.press("ControlOrMeta+End"); await p.keyboard.press("ControlOrMeta+V"); ok((await val()).trim().endsWith("package mine;"), "code can be moved around inside"); await p.keyboard.press("ControlOrMeta+Z"); if ((await val()).trim().endsWith("package mine;")) { for (let i = 0; i < 13; i++) await p.keyboard.press("Backspace"); }
await p.click("#b1"); await done(); ok(/7 of 7/.test(await outText()), "quest 18 passes: " + (await outText()).slice(0, 300)); await p.screenshot({ path: out + "/e2-quest-done.png" });
// an error jumps to its line
await p.click(ta); await p.keyboard.press("ControlOrMeta+End"); await p.keyboard.type("x"); await p.click("#b1"); await done(); ok(/does not compile/.test(await outText()), "a compile error"); await p.click(".linkish"); ok(await p.$(".ln.err"), "an error jumps to its line"); await p.click(ta); await p.keyboard.press("ControlOrMeta+End"); await p.keyboard.press("Backspace");
// leaving
await p.evaluate(() => { document.hasFocus = () => false; window.dispatchEvent(new Event("blur")); }); await p.waitForTimeout(3600); await p.evaluate(() => { delete document.hasFocus; window.dispatchEvent(new Event("focus")); }); ok(await p.isVisible("#wkaway"), "coming back shows how long"); await p.screenshot({ path: out + "/e3-away.png" }); await p.click("#wkback"); ok(!(await p.isVisible("#wkaway")), "continue");
await p.waitForTimeout(300); const before = await val(); await go("home", ".choices-home, .hero"); ok(!(await p.evaluate(() => document.body.classList.contains("working"))), "leaving the editor");
await p.reload(); await p.waitForSelector("#signout"); await go("work-q19", ta); ok(await val() === before, "the work is still there, and carries to the next quest");
// tests first
await go("work-percolation", ta); ok(await p.isDisabled("[data-f='Percolation.java']"), "Percolation.java is shut"); ok((await p.textContent("#wkbar")).trim() === "Check my tests", "only the tests can be checked"); await p.click("#b1"); await done(); ok(/Not yet/.test(await outText()) && /MISSED/.test(await outText()), "one weak test is not enough"); await p.screenshot({ path: out + "/e4-tests.png" });
await type(rd(G + "/server/tests/PercolationTest.java", "utf8")); await p.click("#b1"); await done(); ok(/accepted/.test(await outText()), "good tests are accepted: " + (await outText()).slice(0, 300)); await p.screenshot({ path: out + "/e5-accepted.png" });
await p.click("#wkopen"); ok(!(await p.isDisabled("[data-f='Percolation.java']")) && (await val()).includes("WeightedQuickUnionUF"), "the project opens");
await type(rd(G + "/server/tests/Percolation.java", "utf8")); await p.click("#b1"); await done(); ok(/Every test you wrote passes/.test(await outText()), "own tests: " + (await outText()).slice(0, 300));
await p.click("[data-f='PercolationStats.java']"); await type(rd(G + "/server/tests/PercolationStats.java", "utf8")); await p.click("#wkmain button"); await done(); ok(/mean/.test(await outText()), "main: " + (await outText()).slice(0, 200));
await p.click("#b2"); await done(); ok(/100.00 of 100/.test(await outText()), "hidden tests: " + (await outText()).slice(0, 200)); await p.screenshot({ path: out + "/e6-submitted.png" });
// Project 7: two sets of tests, each opens its own part
const src = (f) => rd(G + "/server/tests/" + f, "utf8"), tab = (f) => `[data-f='${f}']`, open7 = async (f) => { await p.click(tab(f)); await p.waitForTimeout(60); };
await go("work-queues", ta); ok(await p.isDisabled(tab("Deque.java")) && await p.isDisabled(tab("RandomizedQueue.java")) && await p.isDisabled(tab("Permutation.java")) && !(await p.isDisabled(tab("RandomizedQueueTest.java"))), "only the two test files are open"); await p.screenshot({ path: out + "/q1.png" });
await p.click("#b1"); await done(); ok(/Not yet/.test(await outText()) && /correct Deque/.test(await outText()), "one weak Deque test is not enough");
await type(src("DequeTest.java")); await p.click("#b1"); await done(); ok(/accepted/.test(await outText()) && await p.textContent("#wkopen") === "Open Deque.java", "Deque tests: " + (await outText()).slice(0, 300)); await p.screenshot({ path: out + "/q2.png" });
ok(!(await p.isDisabled(tab("Deque.java"))) && await p.isDisabled(tab("RandomizedQueue.java")), "only Deque opened"); await p.click("#wkopen"); ok((await p.textContent("#wkbar")).trim() === "Run my tests", "no Submit and no main yet: " + await p.textContent("#wkbar"));
await type(src("Deque.java")); await p.click("#b1"); await done(); ok(/Every test you wrote passes/.test(await outText()), "Deque: " + (await outText()).slice(0, 300));
await open7("RandomizedQueueTest.java"); ok((await p.textContent("#wkbar")).trim() === "Check my tests", "the button follows the file"); await type(src("RandomizedQueueTest.java")); await p.click("#b1"); await done(); ok(/16 of 16/.test(await outText()), "RandomizedQueue tests: " + (await outText()).slice(0, 300)); await p.click("#wkopen");
await type(src("RandomizedQueue.java")); await open7("Permutation.java"); await type(src("Permutation.java")); await p.selectOption("#wkmain select", "tinyTale.txt"); await p.fill("#wkmain input", "2"); await p.click("#wkmain button"); await done(); ok(/^\s*\w+\s+\w+\s*$/.test(await outText()), "main reads a file: " + (await outText()).slice(0, 200)); ok(await p.inputValue("#wkmain select") === "tinyTale.txt", "main remembers what was typed");
await p.click("#b1"); await done(); ok(/Every test you wrote passes/.test(await outText()) && /RandomizedQueue: /.test(await outText()), "both sets of tests run"); await p.click("#b2"); await done(); ok(/100.00 of 100/.test(await outText()), "hidden tests: " + (await outText()).slice(0, 200)); await p.screenshot({ path: out + "/q3.png" });
await go("home", ".hero, .choices-home"); await p.waitForTimeout(300);
// the teacher
await signIn("teacher"); await go("work-list", "table"); ok(/Student work/.test(await p.textContent("main")), "the class list"); const listed = await p.textContent("main"); await p.screenshot({ path: out + "/e7-list.png" });
ok(/best 100/.test(listed), "Percolation in the list"); await p.selectOption("#wktask", "queues"); await p.waitForTimeout(500); ok(/Deques/.test(await p.textContent("#wktask option:checked")) && /best 100/.test(await p.textContent("main")), "the other project in the list"); await p.click("tr:has-text('Demo Student') a"); await p.waitForSelector("#pb"); ok(/Project 7/.test(await p.textContent("main")) && !/does not end at/.test(await p.textContent("#pbnote")), "its playback"); await go("work-list", "#wktask");
await p.evaluate(() => { const s = document.querySelector("#coursepick"); s.value = "csa"; s.dispatchEvent(new Event("change", { bubbles: true })); }); await p.waitForTimeout(300); await go("work-list", "table"); const row = await p.textContent("tr:has-text('Demo Student')"); ok(/Q18 7\/7/.test(row), "quest points: " + row);
await p.click("tr:has-text('Demo Student') a"); await p.waitForSelector("#pb"); ok(!/does not end at/.test(await p.textContent("#pbnote")), "the playback ends at the saved code: " + await p.textContent("#pbnote")); const max = +(await p.getAttribute("#pb", "max")); ok(max > 300, "every change is kept: " + max);
await p.$eval("#pb", (e) => { e.value = Math.floor(e.max / 2); e.dispatchEvent(new Event("input")); }); const half = await p.textContent("#pbcode"); ok(half.length > 50 && half.length < before.length, "half way"); await p.screenshot({ path: out + "/e8-playback.png", fullPage: true });
await go("quest-18", "#qprint"); ok(await p.evaluate(() => getComputedStyle(document.querySelector("article p")).userSelect) !== "none", "a teacher can copy");
const [dl] = await Promise.all([p.waitForEvent("download"), (async () => { await go("work-list", "#wkzip"); await p.click("#wkzip"); })()]); await dl.saveAs(out + "/work.zip");
await b.close(); console.log(`${n - bad} of ${n} checks pass`); process.exit(bad ? 1 : 0);
