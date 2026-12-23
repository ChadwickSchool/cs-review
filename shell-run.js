// The little Linux computer that GameShell runs on. It is a real one, in the student's browser (v86, an emulator), with no
// server. shell/machine.bin is a picture of it with a new game open, made by tools/gameshell. The page and the computer talk
// over a second line that students do not see (tools/gameshell/overlay/usr/local/lib/site/agent).
import { machine } from "./course/gameshell/machine.js";
export { machine };
const enc = new TextEncoder();

/** Fetches a file and says how much has come. */
async function get(url, size, seen) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
  if (!r.body) return r.arrayBuffer();
  const out = [], rd = r.body.getReader(); let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; out.push(value); n += value.length; seen(Math.min(1, n / size)); }
  const all = new Uint8Array(n); let at = 0; for (const p of out) { all.set(p, at); at += p.length; } return all.buffer;
}
// v86 is loaded as it is and not put in the bundle: it also has code for Node, which the bundler cannot follow.
/** Opens the computer, stopped. { onText(bytes), onLoad(0 to 1) } */
export async function openMachine({ onText, onLoad = () => {} }) {
  const [{ V86 }, state] = await Promise.all([import(/* @vite-ignore */ new URL(`vendor/v86.js?v=${machine.v}`, document.baseURI).href), get(`shell/machine.bin?v=${machine.v}`, machine.packed, onLoad)]);
  const emu = new V86({ wasm_path: `shell/v86.wasm?v=${machine.v}`, memory_size: 128 * 1024 * 1024, vga_memory_size: 1024 * 1024, autostart: false, uart1: true, virtio_console: true, filesystem: {}, disable_keyboard: true, disable_mouse: true, disable_speaker: true, initial_state: { buffer: state } });
  await new Promise((ok, no) => { emu.add_listener("emulator-ready", ok); emu.add_listener("download-error", () => no(new Error("The machine did not load."))); });
  let line = "", said = [], waits = [];
  emu.add_listener("serial1-output-byte", (b) => { if (b !== 10) { line += String.fromCharCode(b); return; } said.push(line.trim()); line = ""; waits.splice(0).forEach((f) => f()); });
  emu.add_listener("virtio-console0-output-bytes", onText);
  const tell = (s) => emu.serial_send_bytes(1, enc.encode(s + "\n")), now = () => Math.floor(Date.now() / 1000);
  const heard = async (ms) => { const end = Date.now() + ms; while (!said.length) { if (Date.now() > end) throw new Error("The machine did not answer."); await new Promise((r) => { waits.push(r); setTimeout(r, 500); }); } return said.shift(); };
  // The emulator drops what is typed when the computer has no room for it, and each send takes one of its few places. So what
  // is typed fast goes together, at most 40 times a second.
  let held = "", last = 0, timer = null;
  const send = () => { timer = null; if (!held) return; const n = held.slice(0, 1000); held = held.slice(1000); last = performance.now(); emu.bus.send("virtio-console0-input-bytes", enc.encode(n)); if (held) timer = setTimeout(send, 25); };
  return {
    type(s) { held += s; if (!timer) { const ago = performance.now() - last; if (ago > 25) send(); else timer = setTimeout(send, 25 - ago); } },
    size: (cols, rows) => emu.bus.send("virtio-console0-resize", [cols, rows]),
    /** Starts it: a new game, whose welcome is already on the screen, or a saved one. */
    async start(save, cols, rows) {
      emu.run(); const seed = crypto.getRandomValues(new Uint32Array(1))[0] >>> 1;
      if (save) await emu.create_file("/in.tgz", save);
      tell(`${save ? "saved" : "new"} ${now()} ${seed} ${cols} ${rows}`); const a = await heard(120000); if (a !== "STARTED") throw new Error("The saved game did not open.");
    },
    clock: () => tell(`time ${now()}`),
    /** What the game just saved: the files, and the list of what was done and when. */
    async saved() { const [files, log] = [await emu.read_file("/out.tgz"), await emu.read_file("/log.txt")]; return { files, log: new TextDecoder().decode(log) }; },
    async stop() { try { await emu.destroy(); } catch (e) { /* already stopped */ } },
  };
}
