/**
 * BetterSanNicolas — Sanitized Google News RSS Sync
 * Guardrail G7: User-Agent references https://bettersannicolaspangasinan.org
 * Guardrail G8: Disambiguated query + mojibake/truncation/collision hygiene filter.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const QUERY = '"San Nicolas, Pangasinan" -"Ilocos Norte" -"Batangas" -"Cebu" -"Manila" -"Laoag" -"Taal"';
const RSS_URL =
  'https://news.google.com/rss/search?q=' +
  encodeURIComponent(QUERY) +
  '&hl=en-PH&gl=PH&ceid=PH:en';

const USER_AGENT = 'BetterSanNicolas-NewsSync/1.0 (+https://bettersannicolaspangasinan.org)';
const OUT_FILE = path.resolve(__dirname, '..', 'data', 'news-headlines.json');

const COLLISION_RE = /\b(ilocos norte|batangas|laoag|taal|rosales|villasis|bamban|moncada|solano|tarlac|tarelco)\b/i;
const MOJIBAKE_RE = /(Ã.|â€|ï¿½|\uFFFD|[\x00-\x08\x0B\x0C\x0E-\x1F])/;

function decodeEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

function isCleanTitle(title) {
  if (!title || title.length < 18 || title.length > 220) return false;
  if (MOJIBAKE_RE.test(title)) return false;
  if (COLLISION_RE.test(title)) return false;
  if (/\.\.\.$|…$/.test(title)) return false; // drop truncated headlines
  return true;
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches) {
    const rawTitle = (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
    const rawLink = (block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '';
    const rawDate = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '';
    const rawSource = (block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || '';

    const fullTitle = decodeEntities(rawTitle);
    const source = decodeEntities(rawSource) || 'News';
    const title = source && fullTitle.endsWith(' - ' + source)
      ? fullTitle.slice(0, -(' - ' + source).length).trim()
      : fullTitle;
    const link = decodeEntities(rawLink);
    const pubDate = decodeEntities(rawDate);

    if (!isCleanTitle(title)) continue;
    if (!/^https?:\/\//i.test(link)) continue;
    if (COLLISION_RE.test(source)) continue;

    items.push({
      title,
      source,
      publishedAt: pubDate ? new Date(pubDate).toISOString().slice(0, 10) : '',
      url: link
    });
    if (items.length >= 6) break;
  }
  return items;
}

async function main() {
  const res = await fetch(RSS_URL, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/rss+xml, application/xml, text/xml' }
  });
  if (!res.ok) {
    throw new Error('Google News RSS returned HTTP ' + res.status);
  }
  const xml = await res.text();
  const headlines = parseRssItems(xml);

  const payload = {
    municipality: 'San Nicolas, Pangasinan',
    domain: 'https://bettersannicolaspangasinan.org',
    sourceFeed: 'Google News RSS (San Nicolas, Pangasinan disambiguated)',
    syncedAt: new Date().toISOString(),
    count: headlines.length,
    headlines
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log('Synced', headlines.length, 'clean San Nicolas, Pangasinan headlines to data/news-headlines.json:');
  headlines.forEach((h, i) => console.log(`  ${i + 1}. [${h.publishedAt}] ${h.title} (${h.source})`));
}

main().catch((err) => {
  console.error('News sync failed:', err.message);
  process.exit(1);
});
