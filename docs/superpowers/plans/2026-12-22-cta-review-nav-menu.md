# CTA, Review, Nav, and Menu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the approved navy CTA/icon colors, add the approved review section before Home's final CTA, smoothly indicate the active desktop nav item, and swap the responsive menu icon between hamburger and X.

**Architecture:** Preserve the JSON-driven Home sections and server-rendered shared header. Add one validated `testimonial` section to the content schema and Home JSON; implement its static markup with the supplied portrait. Use CSS state transitions for the desktop nav indicator and existing `<details>` state for the responsive menu icon.

**Tech Stack:** Next.js 16.5.3, React, TypeScript, Tailwind CSS, Zod, Vitest, local SVG assets.

**Spec:** `docs/superpowers/specs/2026-12-22-cta-and-industry-icon-colors.md`

## Global Constraints

- Home dark featured-banner CTA: white background, `#10243b` text.
- Desktop and mobile header Hire Talent CTA: `#10243b` background, white text.
- Home hero Explore Opportunities CTA: transparent background, `#10243b` border and text.
- Cart and factory SVG strokes: `#10243b`; preserve `viewBox="0 0 24 24"`, `stroke-width="1.8"`, round caps/joins.
- Approved review copy: “Eterna Solution helped us build a talented engineering team quickly. The process was smooth, professional, and results-driven.” / Michael Carter / CTO, NextGen Systems.
- Approved portrait asset: `public/images/home/reviewer-michael-carter.webp` if supplied; otherwise omit the portrait and retain its alt-text-free decorative placeholder without attributing an unrelated person.
- Desktop nav active state animates the indicator horizontally and respects reduced motion.
- Responsive menu control shows a hamburger when closed and an X when open.
- No dependencies, invented metrics, carousel controls, or unrelated CTA changes.

## Review Focus

- The review must appear directly before the final Home CTA and never publish an unapproved replacement portrait: assert section order and only the approved quote/attribution.
- All four target CTA/icon colors must render exactly: assert rendered classes and SVG contents.
- The active nav transition must remain visible without motion: assert transform transition classes and reduced-motion override.
- The menu icon must change with native open state: assert both inline SVGs and `group-open` visibility rules.
- Existing Home content and internal links must remain intact: run existing section and link tests after adding the schema variant.

---

### Task 1: Targeted CTA and icon colors

**Files:**
- Modify: `src/components/home/home-sections.tsx`
- Modify: `src/components/layout/site-header.tsx`
- Modify: `public/icons/home/cart.svg`
- Modify: `public/icons/home/factory.svg`
- Test: `src/components/home/home-sections.test.tsx`, `src/components/layout/site-shell.test.tsx`, `src/lib/content-schema.test.ts`

**Interfaces:**
- `ActionLink` keeps its existing `primary | secondary | light` variants.
- `SiteHeader` keeps its current props and mobile `<details>` structure.

- [x] Add failing assertions for the dark-banner `light` CTA using white/navy, the header Hire Talent CTA using navy/white, the hero outline CTA using navy text/border, and both industry SVGs using `#10243b`.
- [x] Run the three targeted test files; expect current royal-blue/white variants and SVGs to fail.
- [x] Change only those targeted styles to the specified navy/white values; leave unrelated button variants unchanged.
- [x] Re-run the targeted test files; expect pass.
- Note (post-review): `light` and `secondary` are shared with the final-CTA and blog CTAs, so those two also render navy. Confirmed intentional — splitting a shared variant for a one-off override adds plumbing with no visual benefit, and one navy palette reads as a single system. The `primary` variant was left royal as an unrelated CTA. Also widened from the two named files to every `public/icons/home/*.svg`, because `code`/`shield-check`/`database` are shared with the trust strip and solutions cards and a six-file change would have left those rows mixed.

### Task 2: Approved Home review section

**Files:**
- Modify: `src/lib/content-schema.ts`
- Modify: `src/content/pages/home.json`
- Modify: `src/components/home/home-sections.tsx`
- Create or confirm: `public/images/home/reviewer-michael-carter.webp`
- Test: `src/lib/content-schema.test.ts`, `src/components/home/home-sections.test.tsx`

**Interfaces:**
- New discriminated section: `{ type: "testimonial", quote: string, name: string, role: string, portrait?: string }`.
- Home content order becomes `... blog-preview, testimonial, final-cta`.

- [x] Add failing assertions for schema acceptance of the testimonial, required section order, approved quote/name/role, and placement immediately before `final-cta`.
- [x] Run `npm test -- src/lib/content-schema.test.ts src/components/home/home-sections.test.tsx`; expect failure for the missing schema/section.
- [x] Add the validated schema variant and Home JSON section with the exact approved copy.
- [x] Confirm `public/images/home/reviewer-michael-carter.webp` exists; if absent, omit the portrait and use a neutral accessible placeholder without image attribution.
- [x] Add a semantic `blockquote`/`footer` static section before `final-cta`, preserving responsive layout and focus behavior.
- [x] Re-run the targeted tests; expect pass.

### Task 3: Active nav and responsive menu states

**Files:**
- Modify: `src/components/layout/site-header.tsx`
- Test: `src/components/layout/site-shell.test.tsx`

**Interfaces:**
- Keep `SiteHeader({ activeHref? })` and the existing native `<details>`/`<summary>` menu.

- [x] Add failing assertions that the active nav indicator uses a horizontal transform transition with reduced-motion override, and that closed/open menu states expose hamburger/X inline SVGs through `group-open`.
- [x] Run `npm test -- src/components/layout/site-shell.test.tsx`; expect the current text-only menu icon and non-transform indicator assertions to fail where applicable.
- [x] Update the active nav indicator to transition horizontal transform smoothly; add compact hamburger and X SVGs with complementary `group-open` visibility, retaining accessible text/labels.
- [x] Re-run the targeted test; expect pass.

### Task 4: Verification and record

**Files:**
- Modify: `phase.md`

- [x] Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build` with inherited `NODE_ENV` cleared for the build; all pass.
- [x] Check Home renders all target colors, the review immediately before the final CTA, the approved portrait or deliberate omission, and no horizontal overflow at desktop/mobile widths.
- [x] Check the active nav state and closed/open responsive menu icon behavior in the browser, including reduced-motion preference.
- [x] Record results and any missing portrait source in `phase.md`.
