# Eterna Solution Website Implementation Plan

> **For agentic workers:** Complete phases in order. Do not start the next phase until the current phase's acceptance checks pass and the user has had a chance to review it.

**Progress:** Homepage phases 1–3 complete — rebuilt against the authoritative `home-page/` package and QA-swept at 1440/1280/1024/768/430/390/360px. About page and Services page (Phase 4) complete; Industries is next.

**Goal:** Build a complete, responsive US-market IT recruitment website for Eterna Solution, following the supplied homepage reference and project rules without inventing business facts.

**Architecture:** Next.js App Router with TypeScript and Tailwind. Page content is JSON-backed, validated with Zod, and rendered through reusable server-side page/section components. Use static generation and JSON-managed metadata; keep interactive behavior client-side only where needed.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, Zod; use existing dependencies when a scaffold is present and avoid adding unnecessary packages.

**Spec:** Approved design in this conversation; source requirements: `eterna-consultancy/Master-Prompt.txt`, `eterna-consultancy/PROJECT_RULES.md`, `Project Requirement.txt`, and `eterna-solution-home-page-ui-and-assets.zip`.

## Global Constraints

- Brand name: **Eterna Solution**.
- Follow the Corporate Trust palette: navy `#10243B`, blue `#1557A6`, royal blue `#2563EB`, white `#FFFFFF`, background `#F5F8FC`, text `#17263B`, muted `#64748B`, border `#E2E8F0`.
- Use Next.js App Router, TypeScript, Tailwind, JSON-driven page content, Zod validation, and Next.js Metadata API.
- Use Server Components by default; keep page content out of React components.
- Do not invent statistics, testimonials, client logos, awards, business/contact details, legal terms, or unsupported structured data.
- The homepage mockup is a visual reference, never a production screenshot substitute. Use relevant supplied ZIP assets and accessible HTML.
- Legal pages require accurate company practices and qualified US counsel review before publication.
- Build and acceptance-check one phase before continuing.

## Review Focus

- Missing or malformed page JSON: reject clearly during validation/build, not as a broken page.
- Unknown content section type: fail validation or render through a deliberate supported fallback; never silently omit content.
- Missing image or icon asset: catch with an asset inventory/check before phase acceptance.
- Unverified metric, testimonial, business identity or legal statement: omit or mark for owner-provided content; do not publish it as fact.
- Mobile navigation and forms: verify keyboard use, labels, focus visibility, errors, and no horizontal overflow.

---

## Phase 1 — Foundation and asset inventory

**Deliverable:** A clean Next.js foundation, design tokens, initial directory layout, content validation base, and documented inventory of the supplied homepage assets.

**Files:** Inspect the current workspace first. Create or update the app manifest/configuration, `src/app/layout.tsx`, `src/app/globals.css`, `src/types/`, `src/lib/`, and `src/content/` only as needed. Place extracted assets under `public/` using page/shared folders and retain original meaningful names. Add or update root `README.md` and the requested project-root `phase.md`.

- [x] Inspect existing files and scripts; preserve existing user work and use the current package manager.
- [x] Read all present project guidance. Note that `THEME.md`, `FLOW.md`, and `CONTEXT.md` are referenced but were not supplied; do not fabricate company facts to replace them.
- [x] Inventory the ZIP README, manifest, mockup, logos, favicon, token CSS, hero image, and SVG icons; map each relevant asset to intended usage.
- [x] Establish the app shell, strict TypeScript, Tailwind, font setup, brand tokens, and Zod dependency only if not already present.
- [x] Define shared page/SEO/section types and validate one representative page JSON.
- [x] Verify the dev server and production build; validate malformed content is rejected.

**Phase 1 verification:** `npm test` (5 passed), `npm run lint`, `npm run typecheck`, development server HTTP 200 with homepage content, and `npm run build` passed after temporarily removing the inherited `NODE_ENV=development` environment value.

**Acceptance:** App starts and builds; tokens load; representative JSON validates; all supplied homepage assets have a documented destination; no production page references fabricated data.

## Phase 2 — Shared design system

**Deliverable:** Consistent global navigation, footer, typography, buttons, and small reusable UI primitives.

**Files:** `src/components/layout/`, `src/components/ui/`, shared site/navigation JSON, and app layout/styles.

- [x] Add site identity and navigation content in JSON.
- [x] Implement responsive header/navigation and footer with employer/candidate links. Legal routes are not built yet, so the footer clearly flags them as pending instead of linking to dead pages.
- [x] Implement only UI primitives needed by the supplied design and page content.
- [x] Verify native mobile menu keyboard behavior, visible focus, homepage anchor targets, and responsive layout.
- [x] Run lint/typecheck/build and inspect the browser rendering.

**Acceptance:** Shared shell works across a representative route, all links resolve to planned routes, and keyboard/mobile navigation is usable.

## Phase 3 — Homepage

**Deliverable:** Complete responsive homepage matching the supplied mockup's hierarchy and using its supplied assets.

**Files:** `src/app/page.tsx`, `src/content/pages/home.json`, required section components, and `public/images/home/`, `public/icons/`, `public/logo/`, `src/app/icon.svg` or the configured favicon location.

- [x] Inspect the mockup and map hero, credibility, services, featured banner, industries, differentiators, process, audience conversion, insights, final CTA, and footer to real sections.
- [x] Exclude the sample metrics `500+`, `100+`, `95%`, `10+`, sample testimonials, and sample article claims unless the owner verifies/replaces them.
- [x] Build homepage sections as accessible HTML with meaningful supplied image alt text and responsive image sizing.
- [x] Compare browser rendering against the supplied reference at the available 912px viewport and mobile Lighthouse emulation; adjust layout, typography, crop, and spacing.
- [x] Verify in-page CTAs/anchors, loaded assets, page metadata, accessibility basics, and production build.

**Acceptance:** All required homepage sections appear in order; supplied assets load; no unverified claims are shown; the page is responsive and visually checked against the reference.

**Homepage notes:** Content now comes from the authoritative `home-page/` package (`content/home.json`); the older `eterna-solution-home-page-ui-and-assets.zip` is superseded. The package ships only one photo (hero, 1536×1024), so the featured banner reuses it, the final CTA renders as a solid navy card, and Why-Choose renders as a centered checklist — the mockup's banner/CTA/profile photos are not in the package and must never be cropped out of the mockup. Mockup sample metrics (500+, 100+, 95%, 10+) were excluded until the owner confirmed on 2026-12-23 that all four figures are real and approved for publication; the trust strip now renders them in the reference two-line layout. Nav/footer CTAs use in-page anchors (`#contact`, `/#solutions`, `/#industries`, `/#blog`, `/#process`) because `/employers`, `/candidates`, `/contact`, `/blog`, `/services` are not built yet; the blog preview links `/blog` per the package prompt and will 404 until Phase 5. The package hero copy says "Leading US Businesses" — unverified claim, owner should confirm or reword. `NEXT_PUBLIC_SITE_URL` must be set before launch so `metadataBase`, canonical and OG/Twitter URLs resolve to the production domain (currently falls back to `http://localhost:3000`).

**Homepage verification (package rebuild pass):** `npm test` (28 passed, 6 files), `npm run lint`, `npm run typecheck`, `npm run build` (with inherited `NODE_ENV` cleared; `/` static, plus `/about`, `/_not-found`, `/icon.svg`, `/robots.txt`). Browser QA against `home-page/ui/home-page-full-ui.png`: section order, eyebrow rule, side-by-side hero buttons, image-left featured banner, 6-card industries row, centered Why-choose checklist, 5-step single-row process, blog empty state, centered final CTA, footer columns all match the reference. Responsive sweep at 1440/1280/1024/768/430/390/360px (iframe wrapper): zero horizontal overflow at every width; grids collapse correctly (hero 2→1, industries 6→3→2, process 5→2→1, solutions 4→2→1); desktop nav swaps to the native `<details>` menu below 1024px. Console clean (duplicate React key fixed: nav items keyed by label). Mobile menu verified: native `<details>/<summary>`, focusable summary, Enter toggles open/close, all 9 links visible when open. Metadata verified in-page: unique title/description, absolute canonical, `og:url`/`og:image` (1200×630 `/images/og/home-page.webp`, built with bundled sharp from brand tokens), Twitter `summary_large_image`, robots meta, single H1 with logical heading order, no JSON-LD (no verified entities yet). Lighthouse accessibility/best-practices/SEO = 1.0/1.0/1.0 with zero failures.

**Shared-shell follow-up:** Header now matches the compact supplied reference (64px, no separate Contact nav item, Hire Talent arrow) while retaining route-specific active underline. Home and About use the same navy footer with four columns and the reference legal-label row; unavailable legal destinations remain plain text, and social icons are omitted because no real account URLs were supplied. Retail & E-commerce uses the new cart SVG; Manufacturing uses the new factory SVG. Browser check: Home and About both render the navy footer, About is active on `/about`, and both pages have zero horizontal overflow. Cart and factory SVGs return HTTP 200. Copyright year is static (2026) because the installed Next.js prerendering rules reject reading the current time inside this server-rendered footer. Latest focused Lighthouse audit: accessibility and best-practices 1.0; SEO 0.83 due to the pre-existing invalid `robots.txt`, outside this shell change.

**Centered header/buttons/icons follow-up:** Desktop nav is centered between the logo and separate Hire Talent CTA; at 1440/1280/1024px measurements showed nav centered and no overflow, and the 768/430/360px views retain the mobile menu. The current item uses a 200ms transform underline with the global reduced-motion override. Filled CTAs use royal blue with white type; outline controls use royal-blue type/border, including the mobile Menu control and About CTA. Cart/factory SVGs now share the home icon set's 24×24 viewBox, 1.8 round stroke, and royal blue. Verification: all 33 tests passed; typecheck, lint, and production build passed.

**Navy CTA/review/nav/menu follow-up:** The Home dark-banner CTA is white/navy; header Hire Talent CTAs (desktop and mobile) are navy/white; Home Explore Opportunities is a navy outline. The `light` and `secondary` `ActionLink` variants are shared with the final-CTA button and the blog "Visit the Blog" outline, so those two also render navy — confirmed intentional, because splitting a shared variant for a one-off override would add plumbing without a visual benefit and a single navy palette reads as one system; the `primary` variant was royal as an unrelated CTA until the owner chose "Navy #10243b for both" for the hero on 2026-12-23, so the hero "Hire IT Talent" is now navy-filled (with an arrow) and the hero secondary is a navy outline; all three `ActionLink` variants are navy, so `--eterna-royal` now survives only in the header nav underline/border, the About CTA, the hero eyebrow rule and the hero photo wedge.

Every SVG in `public/icons/home/` now uses `#10243b`, not just cart/factory: three of the six industry icons (`code`, `shield-check`, `database`) are shared with the trust strip and solutions cards, so changing only the six would have left those rows visibly mixed. The package ships its icons as `currentColor` (meant to be inherited) but the site loads them through `<img>`, where `currentColor` resolves to black; hardcoding the brand navy is the faithful translation. Geometry (24×24 viewBox, 1.8 round stroke) is unchanged.

The approved review section renders immediately before the final CTA, in the plan's `blog-preview, testimonial, final-cta` order (an out-of-order edit had moved it above `blog-preview` and was restored). It carries only the approved quote and attribution: `home-page/HOME-PAGE-PROMPT.txt` forbids inventing testimonials or client names, so the section heading added during implementation was unapproved copy and was removed. No approved portrait file was present, so it uses a neutral `aria-hidden` placeholder and no unrelated person; the spec's "non-decorative accessible placeholder" wording conflicts with the plan's "alt-text-free decorative placeholder", and the plan's reading was followed since placeholder alt text would falsely imply a real person.

The active nav indicator transitions transform over 300ms with reduced-motion support; the responsive Menu control swaps hamburger/X with native open state.

Verification after the final edit: 34 tests, lint, typecheck, and production build with inherited `NODE_ENV` cleared all passed. Browser checks confirmed the served SVGs all carry `stroke="#10243b"`, the review sits between the blog preview and the final CTA with no unapproved heading, no horizontal overflow, and the hamburger/X swap tracking the menu's open state.

**Trust-strip metrics follow-up:** The trust strip was rebuilt to match the supplied reference: a two-line cell with a bold `--eterna-ink` value over a muted `--eterna-muted` label, icon at left, `--eterna-border` dividers, four columns on desktop and a 2×2 grid with both divider axes on mobile. Content is the four owner-approved figures — 500+ IT Professionals Placed, 100+ US Businesses Served, 95% Client Satisfaction, 10+ Years of Hiring Expertise — using the `users`, `building`, `award` and `calendar` icons, all `#10243b` per the owner's explicit instruction (the reference image shows royal-blue icons; the stated `#10243b` takes precedence). The `trust-strip` schema item gained a required `value` field. Owner approval on 2026-12-23 overturns the earlier exclusion of these figures, so the two tests that blocked `500+`/`95%` were rewritten to assert the approved metrics render instead.

**Hero photo-treatment follow-up:** The owner supplied a crop of the hero and asked for the CSS to match it, scoping the change to the photo only (eyebrow, heading and description untouched) and choosing "Navy #10243b for both" hero buttons. The photo is now a full-height right panel flush with the section's top and bottom (container vertical padding moved off the grid and onto the text column, `lg:pr-0`, `lg:self-stretch`, square corners at `lg`), with a `--eterna-royal` accent wedge clipped to `polygon(0 0, 16% 0, 0 100%)` sitting in the gap the image's diagonal leaves, and the image itself clipped to `polygon(16% 0, 100% 0, 100% 100%, 0 100%)`. Below `lg` nothing changes structurally: the wedge is `hidden`, the panel keeps its aspect ratio and rounded corners, and the hero stacks as before. Verified in a 1440px iframe: both columns span the same 65→587 band, clip-paths compute to the expected polygons, the primary measures `rgb(16, 36, 59)` with its arrow and the secondary a transparent fill with a `rgb(16, 36, 59)` border, and the page has no horizontal overflow; the 742px view was re-checked for stacking and overflow.

**Header/menu color follow-up:** The owner asked for the menu control to lose its text and border box and show only the icon, in the footer's color, with the active state and the border below matching the footer background. The footer is `bg-[var(--eterna-navy)]` (`#10243b`), so the mobile `<summary>` now carries `aria-label="Menu"` (its visible label was removed, so the accessible name had to move onto the element), `px-2` only, no `border`, and `text-[var(--eterna-navy)]` — the hamburger/X SVGs use `stroke="currentColor"`, so they pick that up. Every remaining `--eterna-royal` in `site-header.tsx` was switched to `--eterna-navy`: the header's `border-b`, the active nav item's text, its animated underline, the hover state, and all focus-visible outlines. `site-shell.test.tsx` gained a test asserting the summary is borderless, navy, still named, and that the header contains no royal at all.

**About "Quality" icon follow-up:** The owner supplied an Icons8 `guarantee` icon for the About page's Quality value card. It is saved as `public/icons/about/guarantee.png` (80 × 80) and recolored from black to `#1557A6`, the stroke color every other About icon uses; no color was specified for this one, and `#10243b` was a Home-page instruction (trust strip and industry icons), so matching the siblings was the safe reading. `about.json` now points at it and the values `<Image>` sets `unoptimized`, because the optimizer's lossy WebP re-encode shifted `#10243b` to `(20,36,52)` on the trust strip and would shift this color too. The supplied `quality.svg` stays in `public/icons/about/` but is no longer referenced. If `#10243b` was intended here instead, only the recolor needs redoing.

**Asset-audit photo/icon refresh (2026-12-24):** A full asset audit ran across all six pages. Fixes: the About mission/vision icons rendered stretched to 40 × 84 in their flex row — they now carry `shrink-0 self-start` (`about-sections.tsx`) with a regression test; the Next 16 deprecation `priority` was replaced with `preload` in all seven audited section components (about, services, home, employers, industries, candidates, site-header — `blog-sections.tsx` untouched, it belongs to the parallel blog session). The owner approved the audit's photo plan: all 23 low-res photos (17 PNGs were upscaled crops) were replaced with real Pexels stock photography at 4K-class resolution — 6 heroes at 3840 px, 12 half-width photos at 2560 px, 5 candidates tiles as real photo scenes at 1200 × 1200 — all WebP quality 85, all 17 PNGs deleted (0 PNGs remain in `public/images/`), `.png` → `.webp` updated in the six page JSONs (including `ogImage` fields), and alt text rewritten to describe the actual new photos. Per-photo Pexels ids, dimensions and the Pexels License terms are recorded in `design-reference/asset-inventory.md`. Because a parallel session was actively building the blog pages, the 8 undersized blog images (six were ~307 px wide) were replaced **in place by identical filename** — zero edits to blog code or content — per the owner's choice; two portrait sources were pre-cropped to 3:2. Cleanup executed: the 24 orphaned SVGs listed in the inventory were deleted (verification: 78 unique refs in `src/` = 78 SVGs on disk, 0 missing, 0 orphaned), and `icons/home/company.png` + `icons/about/guarantee.png` were refetched at 200 px and recolored to `#10243b` / `#1557A6`. Tests pinning old filenames (`services-sections.test.tsx`, `content-schema.test.ts`) were updated. Final verification: `npm test` 85/85 (12 files, including the parallel session's blog tests — their 2 in-flight failures observed mid-pass were fixed by them before completion), `npm run lint` clean, `npm run typecheck` clean, `npm run build` clean (13 static routes, `NODE_ENV` cleared). Browser audit on the dev server across all 7 routes (`/`, `/about`, `/for-candidates`, `/for-employers`, `/industries`, `/services`, `/blog`) at native window width, 742px and 1440px (same-origin iframe wrapper, deleted after the audit): 0 broken images, 0 distorted images, 0 missing alts, 0 console errors, 0 horizontal overflow at every width; the only never-loaded image is `industries/cta-office-building.webp`, which is `display:none` below `md` by design. Mission/vision icons verified rendering 40 × 40 (was 40 × 84). Visual screenshot checks confirmed the new hero, tile, card, and grid photos crop correctly with no stretching.

## Phase 4 — Core content pages

**Deliverable:** About, Services, Industries, For Employers, For Candidates, and Contact pages using validated JSON content and shared page infrastructure.

**Files:** `src/content/pages/{about,services,industries,employers,candidates,contact}.json`, dynamic page route/loader, and only the reusable section components needed by actual page content.

- [x] Define the supported section schema and content loader; generate static params from valid content pages. (About uses `aboutPageSchema` in `src/lib/content-schema.ts` and a dedicated route `src/app/about/page.tsx`.)
- [ ] Add each page's distinct hierarchy and content; avoid repeating a single generic hero/card template across every page.
- [x] Inspect and map any subsequently supplied page ZIP before implementing its page; do not silently substitute unrelated images. (About ZIP: `eterna-solution-about-page-ui-assets-and-prompt.zip`.)
- [ ] Implement contact and inquiry forms with client/server validation, privacy acknowledgement where required, spam mitigation, and safe upload handling only if resume upload is enabled.
- [ ] Do not claim form delivery works until a real email provider/configuration is supplied; provide honest unavailable/error states otherwise.
- [ ] Verify all generated routes, not-found behavior, metadata, links, form validation, and responsive layouts.

**About page (complete):**

- Assets: `public/images/about/` (3 webp), `public/icons/about/` (10 svg), `public/logo/` (package logo-primary/logo-white; favicon already identical to `src/app/icon.svg`).
- Content: `src/content/pages/about.json` (copied from ZIP; two fixes: `ogImage` points to the supplied hero image because `/images/og/about-page.webp` does not exist, and the CTA `href` points to `/#contact` because the `/employers` route is not built yet).
- Rendering: `src/components/about/about-sections.tsx` (hero, split, mission-vision, values, split-checklist, cta) driven by JSON; `src/app/about/page.tsx` with `createPageMetadata`.
- Shared changes: `site.json` nav/footer hrefs are cross-page (`/#anchor`, About → `/about`); `SiteHeader` accepts `activeHref` (renders `aria-current="page"` + underline); `SiteFooter` is shared across Home/About with the navy reference treatment; `createPageMetadata` emits `alternates.canonical`.
- Omitted on purpose: mockup social icons (no real accounts), visible breadcrumbs (mockup has none), and any invented contact/legal/company facts. The three photos are mockup crops (low resolution) — replace with licensed originals before production.
- **About verification:** `npm test` (25 passed), `npm run lint`, `npm run typecheck`, `npm run build` (with inherited `NODE_ENV=development` cleared; `/about` generated), browser console clean, all images load, no horizontal overflow at the available 1000px viewport, mobile menu opens with correct cross-page links, active About nav state confirmed, Lighthouse accessibility/best-practices/SEO = 1.0/1.0/1.0 with zero failures, homepage regression check clean. The 360–1440px viewport sweep remains unavailable through the connected browser controls.

**Services page (complete):**

- Route `/services` generated from `src/content/pages/services.json` + `servicesPageSchema` (new section types: `service-grid`, `banner-cta`, `process`, `why-choose`) and rendered by `src/components/services/services-sections.tsx`; the breadcrumb band is services-only. Copy is verbatim from the owner-supplied services mockup.
- Fidelity vs. reference: structure, icon placement and alignment follow the mockup; colors stay in theme — navy `#10243b` icon tiles/accents/connector arrows (owner chose option 3), `--eterna-blue` eyebrow rules, navy CTAs, and the home-style royal hero wedge retained as the photo treatment. Footer intentionally unchanged (owner chose the shared footer over the mockup's socials/newsletter).
- Assets: 13 new SVGs in `public/icons/services/tile/` (white, for navy tiles) and `public/icons/services/step/` (navy), all 24×24 / 1.8 round stroke; hero reuses `home-hero-team.png` and Why-Choose reuses `about-team-collaboration.webp` (owner-approved photos, swap-in via one JSON field when the exact shots arrive).
- Shared changes: `site.json` nav "Services", footer "Services" and "Our Services" now point to `/services`; `site-shell.test.tsx` asserts the new href.
- Verification: `npm test` (41 passed, 7 files), `npm run lint`, `npm run typecheck`, `npm run build` (`/services` static, `/` and `/about` intact). Production-server checks: canonical/OG/Twitter/robots meta, single H1, `aria-current="page"` on Services, breadcrumb landmark, no royal in the header, all 16 referenced assets HTTP 200, `/` and `/about` 200, unknown route 404. Environment notes: `npm install` requires `--legacy-peer-deps` (`@types/node@^20` vs vitest 5 peer), and a stale `next start` from a previous session holds port 3000 serving the old build.

**Services page (v2 — 4K asset package rebuild, complete):**

- Rebuilt against the owner-supplied `eterna-solution-services-page-4k-assets.zip` (7 photos → `public/images/services/`, 20 SVGs → `public/icons/services/`, superseding the 13 hand-drawn icons, which were deleted). Owner decisions: package JSON is the copy source (the preview image carries an older wording revision), the below-hero band is the image's 5-item service quick-nav strip (not the JSON's trust badges), the shared header/footer stay as approved (no Contact nav item, no newsletter/socials), and colors stay in `--eterna-*` theme tokens — package icons are used as supplied at `#0865D8` with no recolor.
- Structure now matches the preview: hero (eyebrow + "End-to-End IT Staffing & Talent Solutions" + headset "Talk to an Expert" + diagonal photo treatment) → 5-item anchored strip → 3+2 five-card grid (photo, overlapping icon badge, indented title, description, blue circular arrow link) → 5-step process → why-choose (blue rule + check circles) → closing "Let's Build Your Team" banner. Breadcrumb removed (not in the reference); the mid-page banner was replaced by the closing CTA.
- Schema: `servicesPageSchema` sections are now `service-strip`, `service-grid` (items gain `id`/`image`/`imageAlt`/`href`), `process` (title-only), `why-choose`, `closing-cta`; `banner-cta` and `breadcrumb` were dropped. All CTAs stay on `/#contact` — the package's `/contact` hrefs would 404 until that route exists.
- Verification: `npm test` (42 passed, 7 files), `npm run lint`, `npm run typecheck`, `npm run build` (`/services` static, `/` and `/about` intact). Production checks: all 27 new assets HTTP 200, strip anchors resolve to card ids, 8 × `/#contact` links, single H1, canonical/OG/Twitter/robots meta, active Services nav, no breadcrumb.
- Known caveats (per package README): the photos are enlarged crops (~5.5 MB PNG total) — replace with licensed originals before production; "Talk to an Expert" uses the supplied `headset.svg` because the set has no phone glyph; the supplied `check-circle` is an outline while the preview shows filled circles (kept as supplied).

**Acceptance:** All six routes generate from JSON and have meaningful distinct content; form validation works; no secrets or fabricated contact details; all assets/links resolve.

## Phase 5 — Blog

**Deliverable:** Blog listing and JSON-driven article detail routes.

**Files:** `src/app/blog/`, `src/content/blog/`, article schema/loader, and article section rendering as needed.

- [ ] Implement listing and detail pages with static params and unique metadata.
- [ ] Support a clear “Insights coming soon” state when no approved articles exist.
- [ ] Add Article/BlogPosting structured data only for real articles and supported fields.
- [ ] Verify unknown article slugs return 404 and article links/canonicals work.

**Acceptance:** Empty and populated blog states render correctly; no sample content is presented as published business content; article routes build and return correct metadata.

## Phase 6 — Legal and system pages

**Deliverable:** All requested legal routes and designed 404/error/loading/form result states.

**Files:** `src/app/legal/`, `src/content/legal/`, `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/loading.tsx`, and form result UI/routes if needed.

- [ ] Implement Privacy Policy, Terms, Payment & Refund, Cookie Policy, Disclaimer, Accessibility, Equal Employment Opportunity, and Candidate Privacy Notice.
- [ ] Use owner-provided facts and practices. For missing legal facts/terms, leave explicit review-needed placeholders or omit unsupported assertions; do not invent terms.
- [ ] Implement accessible 404, error, loading, success, and validation-error states.
- [ ] Verify routes, real HTTP 404 behavior, navigation, accessibility, and mobile layouts.

**Acceptance:** Every legal/system route is intentional and usable; unresolved legal content is clearly flagged and not represented as counsel-approved.

## Phase 7 — SEO and optimization

**Deliverable:** Complete per-page SEO and site-wide technical SEO, with performance/accessibility refinements.

**Files:** Shared SEO helper, page JSON metadata, `src/app/sitemap.ts`, `src/app/robots.ts`, structured-data components, image/config files.

- [ ] Generate unique title, description, canonical, Open Graph, Twitter, and indexing directives from validated content.
- [ ] Add only supported Organization, WebSite, BreadcrumbList, ContactPage, Article, or BlogPosting schema where applicable.
- [ ] Generate sitemap and robots rules from actual routes.
- [ ] Optimize supplied images without degrading source quality; use Next.js Image where appropriate, dimensions/aspect ratios, and prioritized hero loading.
- [ ] Add analytics only if the owner supplies a provider/property and consent requirements are addressed.
- [ ] Check semantic landmarks, heading order, contrast, keyboard focus, image alt text, font loading, and client JavaScript.

**Acceptance:** Every indexable route has unique valid metadata and canonical; generated sitemap/robots are correct; unsupported claims/schema are absent.

## Phase 8 — Quality assurance and delivery

**Deliverable:** Verified production-ready source project with setup documentation and final asset inventory.

**Files:** Tests/check scripts, `README.md`, project-root `phase.md`, and only necessary fixes to implementation.

- [ ] Test every route, CTA, navigation path, form state, asset, and metadata output.
- [ ] Check responsive behavior at 1440, 1280, 1024, 768, 430, 390, and 360 CSS pixels.
- [ ] Run lint, typecheck, automated tests, and production build; fix all failures.
- [ ] Check browser console/network for missing assets and runtime errors.
- [ ] Record known owner inputs still required: canonical domain, real contact/business details, approved copy/metrics, legal counsel review, form email/upload provider, and optional analytics settings.
- [ ] Document local setup, content update/rebuild flow, asset inventory, and remaining launch blockers.

**Acceptance:** Clean production build; every required route works; no broken links/assets or fabricated business information; launch blockers are explicit.
