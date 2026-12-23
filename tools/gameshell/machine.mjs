// The little Linux computer, run by Node, for snapshot.mjs and verify.mjs. The page has the same settings in shell-run.js.
import { readFileSync } from "node:fs";
import { V86 } from "v86";
import { createRequire } from "node:module";
import path from "node:path";
export const MB = 1024 * 1024;
const wasm = path.join(path.dirname(createRequire(import.meta.url).resolve("v86")), "v86.wasm");
const buf = (f) => { const b = readFileSync(f); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
export async function machine({ work, state, onBoot = () => {} }) {
  const emulator = new V86({
    wasm_path: wasm, memory_size: 128 * MB, vga_memory_size: 1 * MB, autostart: false, uart1: true, virtio_console: true, filesystem: {}, disable_keyboard: true, disable_mouse: true, disable_speaker: true, log_level: 0,
    ...(state ? { initial_state: { buffer: state } } : { bios: { buffer: buf(work + "/seabios.bin") }, vga_bios: { buffer: buf(work + "/vgabios.bin") }, bzimage: { buffer: buf(work + "/kernel.bin") }, initrd: { buffer: buf(work + "/disk.bin") }, cmdline: "console=ttyS0 earlyprintk=serial,ttyS0 rdinit=/init init_on_free=1 mitigations=off tsc=reliable" }),
  });
  await new Promise((r) => emulator.add_listener("emulator-ready", r));
  const m = { emulator, screen: "", boot: "", said: [], dec: new TextDecoder() };
  emulator.add_listener("serial0-output-byte", (b) => { m.boot += String.fromCharCode(b); onBoot(String.fromCharCode(b)); });
  let line = ""; const waits = [];
  emulator.add_listener("serial1-output-byte", (b) => { const c = String.fromCharCode(b); if (c === "\n") { m.said.push(line.trim()); line = ""; waits.splice(0).forEach((f) => f()); } else line += c; });
  emulator.add_listener("virtio-console0-output-bytes", (b) => { m.screen += m.dec.decode(b, { stream: true }); m.onScreen?.(); });
  m.type = (s) => emulator.bus.send("virtio-console0-input-bytes", new TextEncoder().encode(s));
  m.tell = (s) => emulator.serial_send_bytes(1, new TextEncoder().encode(s + "\n"));
  m.size = (c, r) => emulator.bus.send("virtio-console0-resize", [c, r]);
  m.heard = async (word, ms = 300000) => { const end = Date.now() + ms; while (!m.said.includes(word)) { if (Date.now() > end || m.boot.includes("Kernel panic")) throw new Error(`Never heard ${word}. It said: ${m.said.join(" / ")}\n${m.boot.slice(-2000)}`); await Promise.race([new Promise((r) => waits.push(r)), new Promise((r) => setTimeout(r, 1000))]); } m.said.splice(m.said.indexOf(word), 1); };
  m.shows = async (re, ms = 60000) => { const end = Date.now() + ms; while (!re.test(m.screen)) { if (Date.now() > end) throw new Error(`Never saw ${re}. The screen ends:\n${m.screen.slice(-1500)}`); await new Promise((r) => setTimeout(r, 50)); } };
  return m;
}
