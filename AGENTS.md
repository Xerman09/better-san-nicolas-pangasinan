# AGENTS.md — BetterSanNicolas (San Nicolas, Pangasinan)

This repository powers **BetterSanNicolas** (`https://bettersannicolaspangasinan.org`), an independent, volunteer-built open civic portal for the **Municipality of San Nicolas, Province of Pangasinan** (`PSGC 0105536000`, `ZIP 2447`).

## Core Rules

1. **Disambiguation Lock:** Always target **San Nicolas, Pangasinan** (Region I, ZIP `2447`, 33 barangays). Never mix data from *San Nicolas, Ilocos Norte* (`2901`), *San Nicolas, Batangas* (`4207`), *San Nicolas, Manila*, *San Nicolas, Cebu*, or *Brgy. San Nicolas* in neighboring towns.
2. **Single Source of Truth Domain (G7):** Canonical domain is `bettersannicolaspangasinan.org` across `CNAME`, `index.html`, `robots.txt`, `sitemap.xml`, `package.json`, `README.md`, `AGENTS.md`, `scripts/verify-pr-gate.js`, and `scripts/sync-sannicolas-pangasinan-news.js`.
3. **Security & Static Build Discipline:**
   - Keep `vercel.json` with `"cleanUrls": true`, strict CSP **without** `'unsafe-inline'` in `script-src`, HSTS, COOP, and `X-Frame-Options: DENY`.
   - Every `target="_blank"` link **must** include `rel="noopener noreferrer"`.
   - Render all dynamic JSON/RSS strings strictly via `textContent` (never unsafe `innerHTML` interpolation).
4. **Zero Synthetic Data (Mandatory):**
   - Publish **only** real, verified public data from primary sources: PSA 2024 POPCEN & 2020 CPH, COMELEC May 12, 2025, DOF DO 074-2024 / BLGF, Pangasinan Sangguniang Panlalawigan Resolutions, DPWH Pangasinan 3rd DEO, COA, DepEd SDO Pangasinan II, Diocese of Urdaneta, PANELCO III, SANIWAD, OSM/Overpass, and `sannicolaspangasinan.gov.ph`.
   - Never invent placeholder statistics, fake DPWH contracts, synthetic phone numbers, mock emails, or unverified portraits.
5. **Hardened Guardrails (G1–G8):**
   - **G1:** Only plot DPWH Pangasinan 3rd DEO Contract IDs whose official contract explicitly names **San Nicolas, Pangasinan**.
   - **G2:** Always state DOF DO 074-2024 as **issued November 5, 2024; effective January 1, 2025** (under RA 11964).
   - **G3:** Always distinguish `Brgy. Poblacion East` vs. `Brgy. Poblacion West` (never generic `"Brgy. Poblacion"`), and verify 100% of GIS POIs fall inside OSM Relation `17631782` bbox `[16.0424402, 16.2016897, 120.6768215, 120.8801660]`.
   - **G4:** Use exact verified official service years for historical mayors; omit unverified entries.
   - **G5:** Include only LGU/DOT-verified landmarks; remove orphaned image assets and keep `README.md` counts synchronized.
   - **G6:** Do not block legitimate local/area-office hotlines (`(075)`, `PANELCO III`, `Tayug`, `SANIWAD`, `Eastern Pangasinan District Hospital`, or `NUVELCO` for upland Brgy. Malico).
   - **G8:** Sanitize upstream RSS headlines and verify all 33 barangays sum exactly to `pop2020 = 39,778`, `pop2024 = 40,144`, and `voters2025 = 27,371`.
6. **Original Branding Only:** Never copy, trace, or hotlink the official LGU seal. Regenerate original geometric branding via `node scripts/generate_sannicolas_pangasinan_logo.js`.

## Verification Command

Before committing or opening a PR, run:

```bash
node scripts/verify-pr-gate.js
```
