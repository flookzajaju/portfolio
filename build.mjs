// Generate the static Vercel output without changing the editable site.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const base = process.env.SITE_URL || 'https://peerapat-portfolio-utcc.vercel.app/';
let html = readFileSync('index.html', 'utf8');
let robots = readFileSync('robots.txt', 'utf8').trim();
mkdirSync('dist', { recursive:true });
for (const file of ['css', 'js', 'fonts', 'images', 'favicon.svg', 'documents/Peeraphat-Lampoothong-Resume.pdf']) {
  cpSync(file, 'dist/' + file, { recursive:true });
}
const site = new URL(base);
if (!['https:', 'http:'].includes(site.protocol)) throw new Error('Invalid SITE_URL');
const root = site.origin + '/';
html = html.replace('content="images/portfolio-preview.jpg"', 'content="' + root + 'images/portfolio-preview.jpg"')
  .replace('</head>', `  <link rel="canonical" href="${root}">
<meta property="og:url" content="${root}">
</head>`);
robots += '\nSitemap: ' + root + 'sitemap.xml';
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>${root}</loc></url>
</urlset>\n`);
writeFileSync('dist/index.html', html);
writeFileSync('dist/robots.txt', robots+'\n');
