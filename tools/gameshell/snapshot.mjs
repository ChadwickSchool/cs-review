// Starts the machine that build.sh made, has it make a new game and open it, and keeps a picture of it with the welcome on
// the screen, so the page opens in seconds. Writes machine.bin
// (Zstandard), and machine.js with what is on the screen and the sizes.
//   node tools/gameshell/snapshot.mjs <work folder> shell course/gameshell/machine.js
import { writeFileSync } from "node:fs";
import { zstdCompressSync, constants } from "node:zlib";
import { createHash } from "node:crypto";
import { machine } from "./machine.mjs";
const [, , work, out, js] = process.argv, t = Date.now(), at = () => ((Date.now() - t) / 1000).toFixed(1) + " s", wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const COLS = 96, ROWS = 30;
const m = await machine({ work, onBoot: process.env.LOUD ? (c) => process.stdout.write(c) : undefined });
m.emulator.run(); await m.heard("READY"); console.log("started", at());
m.size(COLS, ROWS); m.tell("make"); await m.heard("MADE", 900000); console.log("the world is made", at());
m.tell("open"); while (!/Press Enter to continue\.$/.test(m.screen)) { await m.shows(/Press Enter to continue\.$|to quit\.\]/, 120000); if (/to quit\.\]/.test(m.screen)) { m.screen = m.screen.replace(/\r?[^\n]*to quit\.\][^\n]*$/, ""); m.type(" "); } }
await wait(4000); console.log("the welcome is on the screen", at());
await m.emulator.stop(); const state = new Uint8Array(await m.emulator.save_state()), packed = zstdCompressSync(state, { params: { [constants.ZSTD_c_compressionLevel]: 19 }, pledgedSrcSize: state.length });
writeFileSync(out + "/machine.bin", packed);
const v = createHash("sha256").update(packed).digest("hex").slice(0, 10);
writeFileSync(js, `// Written by tools/gameshell/snapshot.mjs with shell/machine.bin. Commit the two together.\nexport const machine = ${JSON.stringify({ v, cols: COLS, rows: ROWS, packed: packed.length, made: new Date().toISOString().slice(0, 10), screen: m.screen })};\n`);
console.log(`machine.bin: ${(state.length / 1e6).toFixed(1)} MB, ${(packed.length / 1e6).toFixed(1)} MB packed`);
process.exit(0);
