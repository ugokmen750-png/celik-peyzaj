import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const kok = path.dirname(fileURLToPath(import.meta.url));
const tip = { ".html":"text/html; charset=utf-8", ".css":"text/css", ".js":"text/javascript", ".webp":"image/webp", ".svg":"image/svg+xml", ".woff2":"font/woff2", ".jpg":"image/jpeg", ".png":"image/png" };
const port = Number(process.env.PORT) || 5190;
http.createServer((req, res) => {
  let u = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (u.endsWith("/")) u += "index.html";
  const f = path.normalize(path.join(kok, u));
  if (!f.startsWith(kok) || f.includes(`${path.sep}kaynak${path.sep}`)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.writeHead(404); return res.end("404"); }
    res.writeHead(200, { "Content-Type": tip[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(b);
  });
}).listen(port, () => console.log(`http://localhost:${port}`));
