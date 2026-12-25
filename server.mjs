// Standalone Node server: serves the site and the API. Works on Render, Railway, Fly, Replit, a VPS, or your laptop.
// Storage: JSON files in DATA_DIR (default ./data). On hosts with a temporary disk, data resets on restart/redeploy.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handle } from './core.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA = process.env.DATA_DIR || path.join(ROOT, 'data');
const PORT = Number(process.env.PORT || 8080);
fs.mkdirSync(DATA, { recursive: true });
const file = (k) => path.join(DATA, encodeURIComponent(k) + '.json');
let queue = Promise.resolve();
const store = {
  async get(k) { try { return JSON.parse(await fs.promises.readFile(file(k), 'utf8')); } catch { return null; } },
  setJSON(k, v) {
    queue = queue.then(async () => { const f = file(k), tmp = f + '.tmp'; await fs.promises.writeFile(tmp, JSON.stringify(v)); await fs.promises.rename(tmp, f); });
    return queue;
  }
};
const STATIC = new Set(['index.html', 'app.js', 'styles.css']);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };

http.createServer(async (q, r) => {
  try {
    const u = new URL(q.url, 'http://x');
    if (u.pathname.startsWith('/api/')) {
      const chunks = []; for await (const c of q) chunks.push(c);
      const res = await handle(new Request('http://localhost' + q.url, { method: q.method, headers: q.headers, body: ['GET', 'HEAD'].includes(q.method) ? undefined : Buffer.concat(chunks) }), store, process.env);
      r.writeHead(res.status, Object.fromEntries(res.headers)); r.end(Buffer.from(await res.arrayBuffer())); return;
    }
    const name = u.pathname === '/' ? 'index.html' : u.pathname.slice(1);
    if (!STATIC.has(name)) { r.writeHead(404); r.end('Not found'); return; }
    r.writeHead(200, { 'content-type': TYPES[path.extname(name)], 'cache-control': 'no-cache' });
    r.end(await fs.promises.readFile(path.join(ROOT, name)));
  } catch (e) { r.writeHead(500); r.end('Server error'); }
}).listen(PORT, () => console.log('Unsheet running on port ' + PORT));
