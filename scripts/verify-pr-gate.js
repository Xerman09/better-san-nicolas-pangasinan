/**
 * BetterSanNicolas Pull Request Quality & Security Gate
 * Zero-dependency verification run on every PR and before every release:
 *   1. Validates JSON syntax across data/, vercel.json, and package.json
 *   2. Validates JS syntax (node --check) across sw.js, assets/js/*.js, and scripts/*.js
 *   3. Scans HTML/JS/JSON for accidental secret tokens and unsafe target="_blank" links
 *   4. Verifies CNAME integrity (bettersannicolaspangasinan.org) — Guardrail G7
 *   5. Runs disambiguation & template-leftover blocklist audit — Guardrail G6
 *   6. Validates 33-barangay population/voter sums and GIS bounding box when data files exist — G3 & G8
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const EXPECTED_DOMAIN = 'bettersannicolaspangasinan.org';
const errors = [];

function walk(dir, extFilter, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === 'node_modules' ||
      entry.name === '.git' ||
      entry.name === '.codegraph' ||
      entry.name === 'dist'
    ) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, extFilter, out);
    } else if (!extFilter || extFilter.includes(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

// 1. Validate JSON files
const jsonFiles = [
  ...walk(path.join(ROOT, 'data'), ['.json']),
  path.join(ROOT, 'package.json'),
  path.join(ROOT, 'vercel.json'),
].filter((f) => fs.existsSync(f));

for (const file of jsonFiles) {
  try {
    JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    errors.push(`Invalid JSON in ${path.relative(ROOT, file)}: ${err.message}`);
  }
}

// 2. Validate JS syntax (sw.js, assets/js/*.js, scripts/*.js)
const jsFiles = [
  path.join(ROOT, 'sw.js'),
  ...walk(path.join(ROOT, 'assets', 'js'), ['.js']),
  ...walk(path.join(ROOT, 'scripts'), ['.js']),
].filter((f) => fs.existsSync(f));

for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`JS syntax error in ${path.relative(ROOT, file)}: ${err.stderr?.toString() || err.message}`);
  }
}

// 3. Scan for accidental credential patterns & unsafe target="_blank" anchors
const SECRET_PATTERNS = [
  { name: 'GitHub Personal Access Token', re: /\bgh[pousr]_[A-Za-z0-9_]{36,}\b/ },
  { name: 'Private Key Block', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'AWS Access Key', re: /\bAKIA[0-9A-Z]{16}\b/ },
];

const scanFiles = walk(ROOT, ['.html', '.js', '.json', '.yml', '.yaml']);
for (const file of scanFiles) {
  const rel = path.relative(ROOT, file);
  const content = fs.readFileSync(file, 'utf8');

  for (const pat of SECRET_PATTERNS) {
    if (pat.re.test(content)) {
      errors.push(`Potential secret (${pat.name}) detected in ${rel}`);
    }
  }

  if (file.endsWith('.html')) {
    const anchorRe = /<a\b[^>]*\btarget\s*=\s*["']_blank["'][^>]*>/gi;
    let match;
    while ((match = anchorRe.exec(content)) !== null) {
      if (!/\brel\s*=\s*["'][^"']*noopener/i.test(match[0])) {
        errors.push(`Missing rel="noopener noreferrer" on target="_blank" link in ${rel}`);
        break;
      }
    }
  }
}

// 4. Verify CNAME points to bettersannicolaspangasinan.org (Guardrail G7)
const cnamePath = path.join(ROOT, 'CNAME');
if (fs.existsSync(cnamePath)) {
  const cname = fs.readFileSync(cnamePath, 'utf8').trim();
  if (cname !== EXPECTED_DOMAIN) {
    errors.push(`Unexpected CNAME value "${cname}" (expected "${EXPECTED_DOMAIN}")`);
  }
} else {
  errors.push('Missing CNAME file at repository root');
}

// 5. Guardrail G6: Template-leftover & Wrong-San-Nicolas Disambiguation Blocklist
// Never blocks (075), PANELCO III, Tayug, Eastern Pangasinan, (075) 572-4339, (075) 632-2510, or Malico NUVELCO.
const BLOCKLIST_RE = /\b(rosales|villasis|bamban|moncada|solano|tarlac|tarelco|ilocos norte|batangas|2901|4207|laoag|taal|cezar|kho|abrenica|tesoro|582-4920|632-2152|r16054118)\b/i;
const contentAuditFiles = [
  path.join(ROOT, 'index.html'),
  path.join(ROOT, 'offline.html'),
  ...walk(path.join(ROOT, 'assets', 'js'), ['.js']),
  ...walk(path.join(ROOT, 'data'), ['.json']),
].filter((f) => fs.existsSync(f));

for (const file of contentAuditFiles) {
  const rel = path.relative(ROOT, file);
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(BLOCKLIST_RE);
  if (m) {
    errors.push(`Blocked template/disambiguation term "${m[0]}" found in ${rel}`);
  }
}

// 6. Guardrail G8: Cross-file 33-barangay population/voter math check
const brgyMapPath = path.join(ROOT, 'data', 'sannicolas-pangasinan-barangays-map.json');
if (fs.existsSync(brgyMapPath)) {
  try {
    const b = JSON.parse(fs.readFileSync(brgyMapPath, 'utf8'));
    const list = b.barangays || b;
    const sum = (k) => list.reduce((a, x) => a + Number(x[k] || 0), 0);
    const count = list.length;
    const pop2020 = sum('pop2020');
    const pop2024 = sum('pop2024');
    const voters2025 = sum('voters2025');
    if (count !== 33 || pop2020 !== 39778 || pop2024 !== 40144 || voters2025 !== 27371) {
      errors.push(
        `Barangay math mismatch in data/sannicolas-pangasinan-barangays-map.json: count=${count} (33), pop2020=${pop2020} (39778), pop2024=${pop2024} (40144), voters2025=${voters2025} (27371)`
      );
    }
  } catch (err) {
    errors.push(`Failed barangay math check: ${err.message}`);
  }
}

// 7. Guardrail G3: GIS POI bounding-box check (OSM Relation 17631782)
const gisPath = path.join(ROOT, 'data', 'sannicolas-pangasinan-gis.json');
if (fs.existsSync(gisPath)) {
  try {
    const g = JSON.parse(fs.readFileSync(gisPath, 'utf8'));
    const [minLat, maxLat, minLon, maxLon] = [16.0424402, 16.2016897, 120.6768215, 120.880166];
    const pois = g.pois || g.features || [];
    const bad = pois.filter((p) => {
      const lat = p.lat ?? p.geometry?.coordinates?.[1];
      const lon = p.lon ?? p.geometry?.coordinates?.[0];
      return lat < minLat || lat > maxLat || lon < minLon || lon > maxLon;
    });
    if (bad.length > 0) {
      errors.push(`Out-of-bounds GIS POIs (${bad.length}): ${bad.map((x) => x.name || x.properties?.name).join(', ')}`);
    }
  } catch (err) {
    errors.push(`Failed GIS bounding-box check: ${err.message}`);
  }
}

if (errors.length > 0) {
  console.error('PR Quality & Security Gate FAILED:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(
  `PR Quality & Security Gate PASSED (${jsonFiles.length} JSON files, ${jsFiles.length} JS files, ${scanFiles.length} scanned files).`
);
