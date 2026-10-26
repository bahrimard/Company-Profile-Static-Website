// Server statis kecil untuk mockup (read-only), tanpa dependensi. Root = folder project 001.
// Jalankan: docker run -d --rm --name inb-mockups -p 8090:8090 -v "<folder project>:/app:ro" -w /app node:24-bookworm-slim node mockups/serve.mjs
// Buka: http://localhost:8090/  (mockup di /mockups/, font & logo dari /dist/assets/)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";

const root = process.cwd();
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
};
const allowed = ["mockups", "dist"]; // hanya dua folder ini yang dilayani

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p === "/") p = "/mockups/index.html";
    if (p.endsWith("/")) p += "index.html";
    const file = normalize(join(root, p));
    const rel = file.slice(root.length + 1).split(sep)[0];
    if (!file.startsWith(root + sep) || !allowed.includes(rel)) { res.writeHead(404).end("Not found"); return; }
    if (!(await stat(file)).isFile()) { res.writeHead(404).end("Not found"); return; }
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    res.end(await readFile(file));
  } catch { res.writeHead(404).end("Not found"); }
}).listen(8090, () => console.log("mockups on :8090"));
