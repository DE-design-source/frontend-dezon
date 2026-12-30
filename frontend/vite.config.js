import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const here = path.dirname(fileURLToPath(import.meta.url));
// Anh, CSS, JS, font goc nam o ../html (chi luu 1 lan trong repo)
const HTML_DIR = path.resolve(here, '../html');
const SKIP = new Set(['tools', 'README.md', '_pages.txt']);

const MIME = {
  '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.otf': 'font/otf', '.eot': 'application/vnd.ms-fontobject', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.pdf': 'application/pdf', '.xml': 'application/xml',
};

// Phuc vu file tinh tu ../html (tru trang .html) cho dev server va preview server
function serveHtmlAssets(req, res, next) {
  let url;
  try { url = decodeURIComponent((req.url || '').split('?')[0]); } catch { return next(); }
  const ext = path.extname(url).toLowerCase();
  if (!ext || ext === '.html' || url.startsWith('/@') || url.startsWith('/src/') || url.startsWith('/node_modules/')) return next();
  if (SKIP.has(url.split('/')[1])) return next();
  const file = path.join(HTML_DIR, url);
  if (!file.startsWith(HTML_DIR)) return next();
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return next();
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
    res.setHeader('Content-Length', st.size);
    fs.createReadStream(file).pipe(res);
  });
}

// Chi dung khi dev: /__orig/<duong-dan> tra ve trang HTML goc, de so sanh voi ban React cung origin
function serveOriginal(req, res, next) {
  if (!req.url?.startsWith('/__orig/')) return next();
  let rel;
  try { rel = decodeURIComponent(req.url.slice('/__orig'.length).split('?')[0]); } catch { return next(); }
  let file = path.join(HTML_DIR, rel);
  if (!file.startsWith(HTML_DIR)) return next();
  if (rel.endsWith('/')) file = path.join(file, 'index.html');
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.statusCode = 404; return res.end('404'); }
    res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] || 'text/html; charset=utf-8');
    fs.createReadStream(file).pipe(res);
  });
}

function dezonHtmlAssets() {
  let outDir;
  let isBuild = false;
  return {
    name: 'dezon-html-assets',
    configResolved(cfg) {
      outDir = path.resolve(cfg.root, cfg.build.outDir);
      isBuild = cfg.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use(serveOriginal);
      server.middlewares.use(serveHtmlAssets);
    },
    configurePreviewServer(server) { server.middlewares.use(serveHtmlAssets); },
    // Khi build: chep tai nguyen (khong chep cac trang .html) vao dist
    closeBundle() {
      if (!isBuild || process.env.SKIP_ASSETS) return;
      fs.cpSync(HTML_DIR, outDir, {
        recursive: true,
        force: false,
        filter: (src) => {
          const rel = path.relative(HTML_DIR, src);
          if (!rel) return true;
          if (SKIP.has(rel.split(path.sep)[0])) return false;
          return !src.toLowerCase().endsWith('.html');
        },
      });
      // Bo cac thu muc rong (thu muc trang chi co index.html) de SPA fallback hoat dong tren moi host
      const prune = (dir) => {
        for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
          if (ent.isDirectory()) prune(path.join(dir, ent.name));
        }
        if (dir !== outDir && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
      };
      prune(outDir);
      console.log('Da chep tai nguyen tu ../html vao', outDir);
    },
  };
}

export default defineConfig({
  plugins: [react(), dezonHtmlAssets()],
  server: { port: 5173 },
  preview: { port: 4173 },
  build: { chunkSizeWarningLimit: 2000 },
});
