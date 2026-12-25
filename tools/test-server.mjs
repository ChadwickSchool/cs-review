// A small web server for the tests, on any free port, with the file types a real host sends.
import { createServer } from "node:http"; import { createReadStream, statSync } from "node:fs"; import { join, normalize, extname } from "node:path";
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".wasm": "application/wasm", ".ico": "image/x-icon", ".mp3": "audio/mpeg", ".mp4": "video/mp4" };
export function serve(root, port = 0) {
  const s = createServer((q, r) => {
    let f = join(root, normalize(decodeURIComponent(new URL(q.url, "http://x").pathname))), st = null;
    try { st = statSync(f); if (st.isDirectory()) st = statSync((f = join(f, "index.html"))); } catch (e) { st = null; }
    if (!f.startsWith(root) || !st?.isFile()) { r.writeHead(404, { "Content-Type": "text/plain" }); return r.end("Not found"); }
    r.writeHead(200, { "Content-Type": types[extname(f)] || "application/octet-stream", "Content-Length": st.size, "Cache-Control": "no-cache" }); createReadStream(f).pipe(r);
  });
  return new Promise((ok) => s.listen(port, "127.0.0.1", () => ok({ url: "http://localhost:" + s.address().port, close: () => s.close() })));
}
