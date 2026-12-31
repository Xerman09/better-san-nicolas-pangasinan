/**
 * BetterSanNicolas — Single-Domain SEO Synchronizer (Guardrail G7)
 * Usage: node scripts/sync-seo-domain.js https://bettersannicolaspangasinan.org
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const argUrl = (process.argv[2] || 'https://bettersannicolaspangasinan.org').replace(/\/+$/, '');
const host = argUrl.replace(/^https?:\/\//i, '');

// 1. Sync CNAME
fs.writeFileSync(path.join(ROOT, 'CNAME'), host + '\n', 'utf8');

// 2. Sync robots.txt
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${argUrl}/sitemap.xml\n`;
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots, 'utf8');

// 3. Sync sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${argUrl}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

// 4. Verify index.html canonical & og:url match argUrl
const indexPath = path.join(ROOT, 'index.html');
if (fs.existsSync(indexPath)) {
  const html = fs.readFileSync(indexPath, 'utf8');
  if (!html.includes(`href="${argUrl}/"`) || !html.includes(`content="${argUrl}/"`)) {
    console.error(`Domain mismatch in index.html — expected ${argUrl}/`);
    process.exit(1);
  }
}

console.log(`Synced canonical LIVE_DOMAIN to ${argUrl} (CNAME=${host}).`);
