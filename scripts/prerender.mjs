// Pré-renderização (SSG): gera um HTML completo para cada rota, com conteúdo, title, meta,
// canonical e JSON-LD já no código-fonte da página. Roda depois de `vite build` e do build SSR.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const { renderPage, routes, notFoundRoute } = await import(pathToFileURL(ssrEntry).href);

const SITE_URL = 'https://danimassoterapeuta.com.br';
const today = new Date().toISOString().slice(0, 10);

function build(routePath) {
  const { app, head } = renderPage(routePath);
  let html = template.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, head);
  if (!html.includes('<!--app-html-->')) throw new Error('Marcador <!--app-html--> ausente no template');
  html = html.replace('<!--app-html-->', app);
  return html;
}

let count = 0;
for (const r of routes) {
  const html = build(r.path);
  const out = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  count++;
}

// 404 real: o Cloudflare Pages serve este arquivo com status 404 para endereços inexistentes.
fs.writeFileSync(path.join(dist, '404.html'), build(notFoundRoute.path));

// Sitemap gerado a partir do mesmo registro de rotas.
const urls = routes
  .filter((r) => r.index && r.kind !== 'legal')
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`prerender: ${count} páginas + 404.html + sitemap.xml`);
