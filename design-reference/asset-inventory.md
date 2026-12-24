# Homepage asset inventory

Source: `eterna-solution-home-page-ui-and-assets.zip`

| Source asset | Project destination | Intended use |
| --- | --- | --- |
| `ui/home-page-full-ui-mockup.png` (1024 × 1536) | `design-reference/home-page-full-ui-mockup.png` | Visual reference only; not rendered as page content |
| `images/home-hero-team.png` (1536 × 1024) | superseded 2026-12-24 by stock photo → `public/images/home/home-hero-team.webp` | Homepage hero photography |
| `brand/logo-primary.svg` | `public/logo/logo-primary.svg` | Logo on light backgrounds |
| `brand/logo-white.svg` | `public/logo/logo-white.svg` | Logo on dark backgrounds |
| `brand/favicon.svg` | `src/app/icon.svg` | Browser favicon |
| `brand/home-page-tokens.css` | Source reference in ZIP | Palette/radius reference; shared tokens live in app CSS |

Supplied SVG icons were originally copied to `public/icons/` (`arrow-right`, `award`, `briefcase`, `building`, `calendar`, `check`, `cloud`, `code`, `database`, `shield-check`, `users`). All 11 top-level copies were deleted 2026-12-24: they shipped as `currentColor` (black under `<img>`) and every reference had long since moved to the page-specific recolored copies in `public/icons/home/`, `about/`, etc.

Added 2026-12-23 by owner request: `public/icons/home/company.png`, sourced from Icons8 (`https://img.icons8.com/ios/50/company--v1.png`) for the "US Businesses Served" trust item and recolored from black to `#10243b` to match the rest of the strip. Refetched 2026-12-24 at 200 × 200 (was 50 px) from `https://img.icons8.com/ios/200/company--v1.png`, recolored to `#10243b`. The supplied `building.svg` was deleted in the 2026-12-24 orphan cleanup. Icons8's free licence requires a link to https://icons8.com — attribution has not yet been placed on the site.

Added 2026-12-23: `public/icons/about/guarantee.png` (Icons8, recolored to `#1557A6`). Refetched 2026-12-24 at 200 × 200 (was 80 px) from `https://img.icons8.com/ios/200/guarantee--v1.png`, recolored to `#1557A6`. Its supplied `quality.svg` was deleted in the 2026-12-24 orphan cleanup.

The ZIP includes no separate banner, industry, or testimonial photographs despite those elements appearing in the mockup. The mockup's sample metrics (`500+`, `100+`, `95%`, `10+`) were originally not approved business facts; the owner confirmed on 2026-12-23 that all four are real and approved for publication, and the trust strip now renders them.

## Stock-photo substitutions (2026-12-24, owner-approved)

The owner approved replacing every low-resolution/upscaled mockup photo with real stock photography (Pexels) at 4K-class resolution, including re-shooting the five candidates "concept tiles" as real photo scenes. Every file below is a WebP (quality 85) on disk, downloaded from the Pexels CDN at the listed dimensions:

`https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg`

**License — Pexels License (applies to all photos in both tables):** free for commercial and non-commercial use, no attribution or link required (a credit line is optional), modification allowed; the unmodified photos may not be sold. Source photo IDs are recorded here per the owner's audit requirement even though attribution is not required.

### Site photos (23)

| File (`public/images/…`) | Pexels id | Dimensions |
| --- | --- | --- |
| `about/about-hero-building.webp` | 40431415 | 3840 × 2472 |
| `about/about-team-collaboration.webp` | 7654117 | 2560 × 1709 |
| `about/about-partnership-meeting.webp` | 4872028 | 2560 × 1707 |
| `home/home-hero-team.webp` | 7693692 | 3840 × 2560 |
| `candidates/candidates-hero-photo.webp` | 7794041 | 3840 × 2560 |
| `candidates/candidates-career-support-photo.webp` | 806835 | 2560 × 1707 |
| `candidates/industry-software-development.webp` | 41691713 | 1200 × 1200 |
| `candidates/industry-cloud-devops.webp` | 17489157 | 1200 × 1200 |
| `candidates/industry-data-analytics.webp` | 577210 | 1200 × 1200 |
| `candidates/industry-cybersecurity.webp` | 4973899 | 1200 × 1200 |
| `candidates/industry-ai-machine-learning.webp` | 3665442 | 1200 × 1200 |
| `employers/employers-hero-team-photo.webp` | 2422280 | 3600 × 2711 |
| `employers/employers-why-choose-team-photo.webp` | 8463151 | 2560 × 1440 |
| `industries/hero-nyc-skyline.webp` | 8569166 | 3840 × 2560 |
| `industries/industry-team-meeting.webp` | 7433847 | 2560 × 1707 |
| `industries/cta-office-building.webp` | 358549 | 2560 × 1707 |
| `services/hero-team-office.webp` | 1181370 | 3840 × 2563 |
| `services/service-it-staffing.webp` | 3987066 | 2560 × 1706 |
| `services/service-talent-search.webp` | 4963010 | 2560 × 1707 |
| `services/service-rpo-team.webp` | 15030654 | 2560 × 1707 |
| `services/service-vms-analytics.webp` | 5831343 | 2560 × 1709 |
| `services/service-offshore-team.webp` | 7964513 | 2560 × 1707 |
| `services/why-choose-team.webp` | 3863830 | 2560 × 1707 |

### Blog photos (8, replaced in place 2026-12-24)

Filenames unchanged so the in-progress blog work was not disturbed; two portrait sources were pre-cropped to 3:2.

| File (`public/images/blog/…`) | Pexels id | Dimensions |
| --- | --- | --- |
| `blog-featured-it-professional.webp` | 13219418 | 2560 × 1919 |
| `blog-hiring-team.webp` | 5945799 | 1600 × 1067 (cropped) |
| `blog-remote-work.webp` | 32341972 | 1600 × 1067 |
| `blog-new-york-market.webp` | 8569166 | 1600 × 1067 |
| `blog-technology-coding.webp` | 9553905 | 1600 × 1067 (cropped) |
| `blog-talent-interview.webp` | 5439379 | 1600 × 1067 |
| `blog-ai-recruitment.webp` | 9870223 | 1600 × 1067 |
| `blog-cta-building.webp` | 358549 | 800 × 533 |

Notes: `8569166` and `358549` are shared with the industries hero/CTA by design (identical subject and alt text). `blog/future-ready-workforce-team.webp` (1672 × 941) predates this pass and was left as-is. The OG home image `public/images/og/home-page.webp` remains the fixed 1200 × 630 asset. The 24 orphaned SVGs deleted on 2026-12-24 (superseded duplicates under `icons/` top level, `about/`, `home/`, `services/`) are listed in `phase.md`.
