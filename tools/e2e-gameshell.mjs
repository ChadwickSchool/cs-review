// Plays GameShell in a browser and tests that it saves. Build the site and serve it first:
//   npm run build && python3 -m http.server 8765
//   node tools/e2e-gameshell.mjs                          opens the game, saves, reloads, starts over, and looks at Work
//   node tools/e2e-gameshell.mjs <walkthrough file> [first] [last]   plays the missions too, as a student types them
// The walkthrough has every answer, so it is not in this repository. Needs Playwright.
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const need = createRequire(import.meta.url); let pw; try { pw = need("playwright"); } catch (e) { pw = need(process.env.PLAYWRIGHT || "playwright-core"); }
const [, , file, first = "1", last = "44"] = process.argv, base = process.env.BASE || "http://localhost:8765/", shots = process.env.SHOTS;
const { steps, student } = file ? await import(pathToFileURL(resolve(file))) : {};
const browser = await pw.chromium.launch(), page = await (await browser.newContext({ viewport: { width: 1366, height: 768 } })).newPage(), errors = []; let bad = 0;
page.on("pageerror", (e) => errors.push(String(e))); page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
const ok = (name, yes, more = "") => { console.log(`${yes ? "ok " : "BAD"} ${name}${more ? "  " + more : ""}`); if (!yes) bad++; }, shot = (n) => shots && page.screenshot({ path: `${shots}/${n}.png` });
// The words on the screen up to the cursor, with long lines put back together.
const term = () => page.evaluate(() => { const t = window.__gs?.term; if (!t) return ""; const b = t.buffer.active, at = b.type === "alternate" ? b.length - 1 : b.baseY + b.cursorY, out = []; for (let i = 0; i <= at; i++) { const x = b.getLine(i); if (!x) break; const l = i === at && b.type !== "alternate" ? x.translateToString(false, 0, b.cursorX) : b.getLine(i + 1)?.isWrapped ? x.translateToString(false) : x.translateToString(true); if (x.isWrapped && out.length) out[out.length - 1] += l; else out.push(l); } return out.join("\n"); });
const work = () => page.evaluate(() => Object.entries(JSON.parse(localStorage.getItem("cs-review-demo-work") || "{}").work || {}).find(([k]) => k.endsWith("__gameshell"))?.[1] || null);
const see = async (re, ms = 90000) => { const end = Date.now() + ms; for (;;) { const t = await term(); if (re.test(t)) return t; if (Date.now() > end) throw new Error(`Never saw ${re}:\n${t.slice(-1200)}`); await page.waitForTimeout(150); } };
const open = async () => { const t = Date.now(); await page.waitForSelector("#gsload", { state: "attached" }); await page.waitForSelector("#gsload", { state: "hidden", timeout: 120000 }); return ((Date.now() - t) / 1000).toFixed(1) + " s"; };
const type = async (s) => { await page.locator("#gsterm textarea").focus(); for (const part of s.split(/([\r\t\x03\x0f\x18])/)) { const k = { "\r": "Enter", "\t": "Tab", "\x03": "Control+c", "\x0f": "Control+o", "\x18": "Control+x" }[part]; if (k) await page.keyboard.press(k); else if (part) await page.keyboard.type(part, { delay: 4 }); } };
const as = async (who) => { await page.goto(base + "?demo&course=shell#home"); await page.evaluate(() => { location.hash = "home"; }); if (await page.locator("#signout").count()) await page.click("#signout"); await page.waitForTimeout(300); await page.locator(who === "teacher" ? "[data-as=teacher]" : "[data-as=student]").first().click(); await page.waitForSelector("#signout"); };

await as("student"); ok("the course is on the site", await page.locator("a[href='#missions']").count() > 0); await shot("home");
await page.goto(base + "?demo&course=shell#missions"); await page.waitForSelector(".gs-list"); ok("the Missions page lists 44", await page.locator(".gs-list li").count() === 44); await shot("missions");
await page.click("text=Start the game"); ok("a new game opens", true, await open()); await see(/Press Enter to continue/); await shot("welcome");
await type("\r"); await see(/\[mission 1\] \$ $/); await type("echo hello there\r"); await see(/\nhello there/); ok("typing works", true);
await page.evaluate(() => { const d = new DataTransfer(); d.setData("text/plain", "cd Castle; gsh check"); document.querySelector("#gsterm textarea").dispatchEvent(new ClipboardEvent("paste", { clipboardData: d, bubbles: true, cancelable: true })); }); await page.waitForTimeout(500);
ok("pasting from outside is stopped", !(await term()).includes("cd Castle; gsh"));
if (file) {
  const s = student({ type, text: term, clear: async () => { await page.evaluate(() => window.__gs.term.clear()); await page.evaluate(() => { const t = window.__gs.term; t.write("\x1b[2J\x1b[H"); }); }, eyes: async () => page.locator("#gseyes").isVisible() }, console.log);
  for (let i = +first; i <= +last; i++) {
    const t = Date.now(); let r = "", why = ""; try { r = await steps[i - 1][1](s); } catch (e) { why = e.message; }
    await page.waitForTimeout(700); const w = await work(); const good = !!w?.done?.[i] && w.now === i + 1;
    ok(`mission ${i}, ${steps[i - 1][0]}`, good, `${((Date.now() - t) / 1000).toFixed(1)} s, saved ${Math.round((w?.save?.length || 0) / 1024)} KB`); if (!good) { console.log(why, r.slice(-1500)); await shot("failed"); break; }
    if ([1, 18, 22, 44].includes(i)) await shot("mission-" + i);
    if (i % 11 === 0 && i < +last) { await page.reload(); const o = await open(); await see(new RegExp(`\\[mission ${i + 1}\\] \\$`)); ok(`  reload: back at mission ${i + 1}`, true, o); }
  }
}
export { page, browser, ok, open, type, see, term, work, as, shot, errors, base };
if (!bad && !file) {
  await type("cd Castle/Main_tower/First_floor/Second_floor/Top_of_the_tower\r"); await type("gsh check\r"); await see(/\[mission 2\] \$ $/); await page.waitForTimeout(800);
  let w = await work(); ok("finishing a mission saves", w?.now === 2 && !!w.done[1], `${Math.round(w.save.length / 1024)} KB`); ok("the page says so", /Saved at/.test(await page.textContent("#gssaved")));
  await page.reload(); const o = await open(); await see(/\[mission 2\] \$/); ok("after a reload the game is where it was", true, o); await type("stty size\r"); const size = await page.evaluate(() => window.__gs.term.rows + " " + window.__gs.term.cols); await see(new RegExp("\\n" + size + "\\n")); ok("the shell knows the size of the window", true, size); await type("man ls\r"); await see(/Manual page ls/); await page.waitForTimeout(1500); ok("a manual page stays open", /Manual page ls/.test(await term())); await type("q"); await see(/\] \$ $/); await type("ls\r"); await see(/\$ ls\s+\S/); await shot("resumed");
  // Another tab saves a newer game: this one must not write over it.
  await page.evaluate(() => { const k = "cs-review-demo-work", x = JSON.parse(localStorage.getItem(k)), id = Object.keys(x.work).find((i) => i.endsWith("__gameshell")); x.work[id].rev += 5; localStorage.setItem(k, JSON.stringify(x)); });
  await type("gsh check\r"); await page.waitForSelector("text=This game is open somewhere else", { timeout: 60000 }); ok("a newer game from another tab is not written over", true);
  await page.click("#gsreload"); await open(); await see(/\[mission 2\] \$/);
  await page.click("#gsover"); await page.click("#gsover"); await page.waitForTimeout(500); await open(); await see(/Press Enter to continue/); w = await work(); ok("Start over goes back to mission 1 and keeps the old game", w.now === 1 && w.before?.now === 2);
  await as("teacher"); await page.goto(base + "?demo&course=shell#work-list"); await page.waitForSelector("table"); ok("the teacher sees the class", /Demo Student/.test(await page.textContent("table"))); await shot("work");
  await page.click("a:has-text('Demo Student')"); await page.waitForSelector("#gsback"); await page.click("#gsback"); await page.click("#gsback"); await page.waitForFunction(() => /on 2\./.test(document.body.textContent)); ok("the teacher can put the old game back", (await work()).now === 2); await shot("work-of");
}
const real = errors.filter((e) => !/favicon|fonts\.g|ERR_|Failed to load resource/.test(e)); ok("no errors in the page", !real.length, real.slice(0, 3).join(" | "));
console.log(bad ? `${bad} failed` : "all passed"); await browser.close(); process.exit(bad ? 1 : 0);
