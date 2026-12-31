# BetterSanNicolas — San Nicolas, Pangasinan Civic Portal

An independent, volunteer-built, zero-cost open civic information portal for the **Municipality of San Nicolas, Province of Pangasinan** (`PSGC 0105536000`, `ZIP 2447`).

- **Live Portal:** https://bettersannicolaspangasinan.org
- **Official LGU Website:** https://sannicolaspangasinan.gov.ph
- **Official LGU Facebook:** https://www.facebook.com/snpmyhomemypride
- **Cost to the people of San Nicolas, Pangasinan:** ₱0

## Verified Municipal Snapshot

| Metric | Verified Value | Primary Source |
| :--- | :--- | :--- |
| **Population (2024)** | **40,144** (39,778 in 2020) | PSA 2024 POPCEN / 2020 CPH |
| **Barangays** | **33** (4 Urban, 29 Rural) | DILG / PSA PSGC `0105536000` |
| **Land Area** | **210.20 km²** | PSA / NAMRIA |
| **Population Density** | **191.0 / km²** | Computed (`40,144 ÷ 210.20`) |
| **Income Class** | **1st Municipal Income Class** | RA 11964 / DOF DO 074-2024 (issued Nov. 5, 2024; effective Jan. 1, 2025) |
| **Registered Voters (2025)** | **27,371** (90.08% turnout) | COMELEC May 12, 2025 NLE |
| **GIS POIs Indexed** | **45** verified POIs across 5 categories | OSM / DepEd / LGU San Nicolas |
| **Landmarks Featured** | **7** LGU/DOT-verified heritage & nature sites | `sannicolaspangasinan.gov.ph` / Diocese of Urdaneta |

## Verification & Maintenance Scripts

```bash
# Run automated quality, security, syntax, and disambiguation gate
npm run verify

# Regenerate original geometric civic emblem & multi-resolution favicons
npm run generate:logo

# Sync sanitized Google News RSS headlines strictly for San Nicolas, Pangasinan
npm run sync:news

# Sync canonical LIVE_DOMAIN across SEO metadata files
npm run sync:seo
```

## Disambiguation & Data Integrity

Every figure published on this portal is sourced from primary public records (PSA, COMELEC, DOF/BLGF, Sangguniang Panlalawigan of Pangasinan, DPWH Pangasinan 3rd DEO, COA, DepEd SDO Pangasinan II, SANIWAD, PANELCO III, and `sannicolaspangasinan.gov.ph`). See `docs/verified-data.md` and `AGENTS.md` for full verification rules.
