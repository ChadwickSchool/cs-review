// Opens every kind of page in the demo, as a student and as the teacher, at the sizes of real devices, and reports what breaks:
// errors, sideways scrolling, "undefined" on the page, boxes an iPhone zooms in on, buttons too small to tap, and so on.
//   npm run build, then node tools/test-devices.mjs                 Chromium, every device
//   node tools/test-devices.mjs --browser webkit                    Safari's engine. Also firefox.
//   node tools/test-devices.mjs --device iPhone,iPad --each 5       some devices, and up to 5 pages of each kind
// The first time: npm install, then npx playwright install chromium firefox webkit. It starts its own web server.
import { createRequire } from "node:module"; import { mkdirSync } from "node:fs"; import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
import { auditPage, devices } from "./device-audit.mjs"; import { walk, settle } from "./site-pages.mjs"; import { serve } from "./test-server.mjs";
const pw = createRequire((process.env.PLAYWRIGHT_FROM || process.cwd() + "/node_modules") + "/")("playwright");
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const root = join(dirname(fileURLToPath(import.meta.url)), ".."), engine = arg("browser", "chromium"), each = +arg("each", 2), out = arg("out", join(root, "tools/.shots/devices"));
const pick = arg("device", "") ? arg("device").split(",") : Object.keys(devices), only = arg("course", ""), roles = arg("role", "student,teacher").split(",");
mkdirSync(out, { recursive: true });
const { courses } = await import(join(root, "courses.js")), S = await serve(root), found = new Map(); let pages = 0;
const note = (dev, where, kind, what) => { const k = kind + " | " + what; if (!found.has(k)) found.set(k, { kind, what, devs: new Set(), where: new Set() }); found.get(k).devs.add(dev); found.get(k).where.add(where); };
const browser = await pw[engine].launch();
// Sections of one course share a deck, so one section stands for the rest.
const list = courses.filter((c, i) => (only ? only.split(",").includes(c.id) : courses.findIndex((x) => x.decks[0].id === c.decks[0].id && !!x.passwords === !!c.passwords) === i));
for (const dev of pick) {
  const d = devices[dev]; if (!d) throw new Error("No device called " + dev);
  for (const role of roles) for (const c of list) {
    const ctx = await browser.newContext({ viewport: d.viewport, deviceScaleFactor: d.scale, hasTouch: !!d.touch, ...(engine === "firefox" ? {} : { isMobile: !!d.touch }), colorScheme: d.dark ? "dark" : "light" });
    await ctx.route((u) => u.hostname !== "localhost", (r) => r.abort());
    const p = await ctx.newPage(); let at = "start"; const here = () => `${c.id} ${role} #${at}`;
    p.on("pageerror", (e) => note(dev, here(), "error", e.message)); p.on("dialog", (x) => x.dismiss());
    p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|dynamically imported module: https|ERR_|NetworkError|CORS|access control/i.test(m.text())) note(dev, here(), "console", m.text()); });
    p.on("response", (r) => { if (r.status() >= 400 && r.url().includes("localhost")) note(dev, here(), "missing file", new URL(r.url()).pathname); });
    try {
      await p.goto(`${S.url}/index.html?demo&course=${c.id}`); await p.click(`[data-as=${role}]`, { timeout: 60000 }); await p.waitForSelector("#signout"); await p.evaluate(settle);
      pages += await walk({ each, run: (js) => p.evaluate(js), skip: /^(play|work-of-.*-play)$/, async visit(h) { at = h; let bad = 0; for (const x of await p.evaluate(auditPage, { touch: d.touch })) { note(dev, here(), x.kind, x.what); if (/sideways|empty|broken/.test(x.kind)) bad = 1; } if (bad || arg("shots")) await p.screenshot({ path: join(out, `${engine} ${dev} ${c.id} ${role} ${h.replace(/[^\w.-]/g, "_").slice(0, 60)}.png`), timeout: 8000 }).catch(() => {}); } });
    } catch (e) { note(dev, here(), "stopped", e.message.split("\n")[0]); }
    await ctx.close();
  }
  console.error(`${engine}, ${dev}: done, ${pages} pages so far`);
}
await browser.close(); S.close();
const rows = [...found.values()].sort((a, b) => a.kind.localeCompare(b.kind) || b.where.size - a.where.size);
for (const r of rows) console.log(`${r.kind}: ${r.what}\n    ${r.devs.size === pick.length ? "every device" : [...r.devs].join(", ")} · ${r.where.size} page${r.where.size > 1 ? "s" : ""}, such as ${[...r.where][0]}`);
console.log(`\n${pages} pages opened in ${engine}. ${rows.length ? rows.length + " kinds of problem." : "No problems."}`);
process.exit(rows.length ? 1 : 0);
