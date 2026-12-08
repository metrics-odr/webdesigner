// Build das LPs: cada pasta ./<slug> com page.mjs + style.css + app.js vira dist/<slug>/index.html
// (CSS e JS minificados e embutidos, uma única requisição de HTML + imagens leves).
import { transform } from 'esbuild';
import { readFile, writeFile, mkdir, cp, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
// EMBED_DIR: gera dentro de outro app (ex.: public/lp de um projeto Next). BASE_PATH=/lp, ROOT_SLUG=crm -> crm sai em <EMBED_DIR>/index.html
// e seus arquivos em <EMBED_DIR>/crm/assets. Sem EMBED_DIR, o build é o do site independente (dist/).
const EMBED = process.env.EMBED_DIR ? resolve(process.env.EMBED_DIR) : '';
const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');
const ROOT_SLUG = process.env.ROOT_SLUG || '';
const dist = EMBED || join(root, 'dist');
const SITE = (process.env.SITE_URL || '').replace(/\/$/, '');
const PIXEL = process.env.PIXEL_ID || '';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

if (EMBED) { for (const f of await readdir(EMBED).catch(() => [])) await rm(join(EMBED, f), { recursive: true, force: true }); }
else await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const slugs = [];
for (const e of await readdir(root, { withFileTypes: true })) {
  if (!e.isDirectory() || e.name === 'node_modules' || e.name === 'dist') continue;
  if (!existsSync(join(root, e.name, 'page.mjs'))) continue;
  slugs.push(e.name);
  const dir = join(root, e.name);
  const { body, meta, APP_URL } = await import(pathToFileURL(join(dir, 'page.mjs')).href);
  const css = (await transform(await readFile(join(dir, 'style.css'), 'utf8'), { loader: 'css', minify: true })).code.trim();
  const js = (await transform(await readFile(join(dir, 'app.js'), 'utf8'), { loader: 'js', minify: true, target: 'es2020' })).code.trim();
  const isRoot = EMBED && e.name === ROOT_SLUG;
  const pub = EMBED ? `${BASE}/${e.name}/assets` : './assets'; // caminho público das imagens
  const url = SITE ? (EMBED ? `${SITE}${BASE}${isRoot ? '' : '/' + e.name}` : `${SITE}/${e.name}/`) : '';
  const og = SITE ? `${SITE}${EMBED ? pub : `/${e.name}/assets`}/og.jpg` : `${pub}/og.jpg`;

  const ORIGIN = SITE || (/^https?:/.test(APP_URL) ? new URL(APP_URL).origin : '');
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Organization', name: 'Luma Chat', url: ORIGIN, logo: (SITE ? SITE + (EMBED ? pub.replace(/assets$/, '') : `/${e.name}/`) : ORIGIN + '/') + (SITE ? 'assets/logo.webp' : 'brand/logo.png') },
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Luma Chat', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: meta.desc },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: meta.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  const pixel = PIXEL
    ? `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','ViewContent');</script>`
    : '';

  let html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(meta.title)}</title><meta name="description" content="${esc(meta.desc)}"><meta name="theme-color" content="#6d4aff">${url ? `<link rel="canonical" href="${url}">` : ''}<link rel="icon" type="image/png" href="${pub}/favicon.png"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Luma Chat"><meta property="og:title" content="${esc(meta.ogTitle)}"><meta property="og:description" content="${esc(meta.ogDesc)}">${url ? `<meta property="og:url" content="${url}">` : ''}<meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(meta.ogTitle)}"><meta name="twitter:description" content="${esc(meta.ogDesc)}"><meta name="twitter:image" content="${og}"><script type="application/ld+json">${JSON.stringify(ld)}</script><style>${css}</style></head><body>${body()}<script>${js}</script>${pixel}</body></html>`;
  // minifica o HTML: remove quebras de linha e indentação entre elementos
  html = html.replace(/\n\s*/g, '');
  await mkdir(join(dist, e.name), { recursive: true });
  await writeFile(isRoot ? join(dist, 'index.html') : join(dist, e.name, 'index.html'), html);
  if (existsSync(join(dir, 'assets'))) await cp(join(dir, 'assets'), join(dist, e.name, 'assets'), { recursive: true });
  const kb = (n) => (n / 1024).toFixed(1) + ' KB';
  console.log(`/${e.name}/  html ${kb(Buffer.byteLength(html))} (gzip ${kb(gzipSync(html).length)}) · css ${kb(css.length)} · js ${kb(js.length)}`);
}

if (!EMBED) {
// raiz do subdomínio: não indexar (lista só serve para o time)
await writeFile(join(dist, 'index.html'), `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Luma Chat</title></head><body style="font:16px system-ui;padding:2rem"><p>Luma Chat · páginas</p></body></html>`);
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${SITE ? `Sitemap: ${SITE}/sitemap.xml\n` : ''}`);
if (SITE) await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${slugs.map((s) => `<url><loc>${SITE}/${s}/</loc></url>`).join('')}</urlset>`);
else console.warn('! SITE_URL não definido: sem canonical, og:url e sitemap. Defina SITE_URL=https://<seu-subdominio> no build.');
}
