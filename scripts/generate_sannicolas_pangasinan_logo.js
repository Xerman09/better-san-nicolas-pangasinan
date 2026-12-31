/**
 * BetterSanNicolas — Original Geometric Civic Emblem & Favicon Generator
 * Zero-dependency Node.js script generating original vector emblems, wordmarks,
 * favicon.svg, and multi-resolution favicon.ico (16x16, 32x32, 48x48).
 *
 * Design Motif (Original — never copied/traced from official LGU seal):
 *   - Caraballo Mountain ridges (easternmost Pangasinan highland gateway)
 *   - Three flowing river arcs (Agno, Sabangan, and Ambayoan rivers)
 *   - Radiant golden sun rays (#f2c91d) over BetterGov Civic Navy (#0032a0)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '..', 'assets', 'images', 'logo');
fs.mkdirSync(OUT_DIR, { recursive: true });

const NAVY = '#0032a0';
const NAVY_DARK = '#00216b';
const GOLD = '#f2c91d';
const WHITE = '#ffffff';
const SKY = '#3b82f6';

function emblemMarkSvg(size = 64) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="BetterSanNicolas Geometric Civic Emblem">
  <defs>
    <linearGradient id="bsn-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_DARK}"/>
    </linearGradient>
  </defs>
  <!-- Shield / Rounded Civic Tile -->
  <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#bsn-bg)" stroke="${GOLD}" stroke-width="2.5"/>
  <!-- Golden Sun & Geometric Rays -->
  <circle cx="32" cy="21" r="7.5" fill="${GOLD}"/>
  <g stroke="${GOLD}" stroke-width="2.2" stroke-linecap="round">
    <line x1="32" y1="8" x2="32" y2="11"/>
    <line x1="21" y1="12" x2="23.5" y2="14.5"/>
    <line x1="43" y1="12" x2="40.5" y2="14.5"/>
    <line x1="16" y1="21" x2="19.5" y2="21"/>
    <line x1="48" y1="21" x2="44.5" y2="21"/>
  </g>
  <!-- Caraballo Mountain Ridges -->
  <path d="M9 43 L22 25 L31 35 L41 22 L55 43 Z" fill="${WHITE}" opacity="0.96"/>
  <path d="M22 25 L26.5 31 L22 33 L17.5 31 Z" fill="${GOLD}" opacity="0.85"/>
  <path d="M41 22 L45.5 29 L41 31.5 L36.5 29 Z" fill="${GOLD}" opacity="0.85"/>
  <!-- Three Rivers (Agno, Sabangan, Ambayoan) -->
  <path d="M10 47 Q21 43 32 47 T54 47" fill="none" stroke="${GOLD}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M13 52 Q22.5 48.5 32 52 T51 52" fill="none" stroke="${SKY}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M18 56.5 Q25 54 32 56.5 T46 56.5" fill="none" stroke="${WHITE}" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>
</svg>`;
}

function wordmarkSvg({ darkBg = false } = {}) {
  const textPrimary = darkBg ? WHITE : NAVY;
  const textSecondary = darkBg ? GOLD : '#475569';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" width="320" height="64" role="img" aria-label="BetterSanNicolas — San Nicolas, Pangasinan">
  <defs>
    <linearGradient id="bsn-bg-w" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_DARK}"/>
    </linearGradient>
  </defs>
  <g transform="translate(0,0)">
    <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#bsn-bg-w)" stroke="${GOLD}" stroke-width="2.5"/>
    <circle cx="32" cy="21" r="7.5" fill="${GOLD}"/>
    <g stroke="${GOLD}" stroke-width="2.2" stroke-linecap="round">
      <line x1="32" y1="8" x2="32" y2="11"/>
      <line x1="21" y1="12" x2="23.5" y2="14.5"/>
      <line x1="43" y1="12" x2="40.5" y2="14.5"/>
      <line x1="16" y1="21" x2="19.5" y2="21"/>
      <line x1="48" y1="21" x2="44.5" y2="21"/>
    </g>
    <path d="M9 43 L22 25 L31 35 L41 22 L55 43 Z" fill="${WHITE}" opacity="0.96"/>
    <path d="M10 47 Q21 43 32 47 T54 47" fill="none" stroke="${GOLD}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M13 52 Q22.5 48.5 32 52 T51 52" fill="none" stroke="${SKY}" stroke-width="2.2" stroke-linecap="round"/>
  </g>
  <text x="76" y="34" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="23" font-weight="800" fill="${textPrimary}" letter-spacing="-0.4">BetterSanNicolas</text>
  <text x="77" y="51" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" fill="${textSecondary}" letter-spacing="1.4">SAN NICOLAS, PANGASINAN</text>
</svg>`;
}

// --- Pure-Node PNG + Multi-Resolution ICO Encoder (16x16, 32x32, 48x48) ---
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function renderEmblemPng(size) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  const setPx = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const idx = y * (1 + size * 4) + 1 + x * 4;
    raw[idx] = r;
    raw[idx + 1] = g;
    raw[idx + 2] = b;
    raw[idx + 3] = a;
  };

  for (let y = 0; y < size; y++) {
    raw[y * (1 + size * 4)] = 0; // filter type 0
    for (let x = 0; x < size; x++) {
      const nx = (x + 0.5) / size;
      const ny = (y + 0.5) / size;
      // Rounded square mask
      const rad = 0.22;
      const dx = Math.max(0, Math.abs(nx - 0.5) - (0.5 - rad));
      const dy = Math.max(0, Math.abs(ny - 0.5) - (0.5 - rad));
      const dist = Math.hypot(dx, dy);
      if (dist > rad) {
        setPx(x, y, 0, 0, 0, 0);
        continue;
      }
      // Gold border
      if (dist > rad - 0.055 || nx < 0.055 || nx > 0.945 || ny < 0.055 || ny > 0.945) {
        setPx(x, y, 242, 201, 29, 255);
        continue;
      }
      // Civic Navy base
      let r = 0, g = 50, b = 160;
      // Golden sun
      if (Math.hypot(nx - 0.5, ny - 0.33) < 0.13) {
        r = 242; g = 201; b = 29;
      }
      // Caraballo twin mountain ridges
      const m1 = ny >= 0.40 + Math.abs(nx - 0.34) * 1.15 && ny <= 0.68 && nx >= 0.14 && nx <= 0.56;
      const m2 = ny >= 0.35 + Math.abs(nx - 0.64) * 1.15 && ny <= 0.68 && nx >= 0.42 && nx <= 0.86;
      if (m1 || m2) {
        r = 255; g = 255; b = 255;
      }
      // River bands
      if (ny >= 0.72 && ny <= 0.78 && nx >= 0.16 && nx <= 0.84) {
        r = 242; g = 201; b = 29;
      } else if (ny >= 0.81 && ny <= 0.86 && nx >= 0.22 && nx <= 0.78) {
        r = 59; g = 130; b = 246;
      }
      setPx(x, y, r, g, b, 255);
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function buildMultiResIco(sizes = [16, 32, 48]) {
  const pngs = sizes.map((s) => ({ size: s, data: renderEmblemPng(s) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = ICO
  header.writeUInt16LE(pngs.length, 4);

  const dirEntries = [];
  let offset = 6 + pngs.length * 16;
  for (const img of pngs) {
    const entry = Buffer.alloc(16);
    entry[0] = img.size >= 256 ? 0 : img.size;
    entry[1] = img.size >= 256 ? 0 : img.size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(img.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += img.data.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngs.map((p) => p.data)]);
}

// Write all brand assets
fs.writeFileSync(path.join(OUT_DIR, 'bettersannicolas-emblem.svg'), emblemMarkSvg(64), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'bettersannicolas-logo.svg'), wordmarkSvg({ darkBg: false }), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'bettersannicolas-logo-white.svg'), wordmarkSvg({ darkBg: true }), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'favicon.svg'), emblemMarkSvg(64), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), buildMultiResIco([16, 32, 48]));
fs.writeFileSync(path.join(OUT_DIR, 'apple-touch-icon.png'), renderEmblemPng(180));

console.log('Generated BetterSanNicolas branding assets in assets/images/logo/:');
for (const f of fs.readdirSync(OUT_DIR)) {
  const st = fs.statSync(path.join(OUT_DIR, f));
  console.log(`  - ${f} (${st.size} bytes)`);
}
