# Centered Header, Buttons, and Industry Icons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Center the desktop navigation, smoothly indicate the active page, standardize button colors, and normalize the cart/factory industry icons.

**Architecture:** Keep the existing shared header, local CTA components, and SVG assets. Use responsive CSS layout and a transform-only underline transition; keep state server-rendered and use existing reduced-motion styling.

**Tech Stack:** Next.js 16.5.3, React, TypeScript, Tailwind CSS, Vitest, local SVG.

**Spec:** `docs/superpowers/specs/2026-12-22-centered-navigation-button-colors.md`

## Global Constraints

- Filled buttons use `#2563eb` with white text.
- Transparent/outline buttons use `#2563eb` for text and border.
- The desktop header layout is logo left, navigation centered, Hire Talent right; mobile menu remains intact.
- Reduced-motion users receive an immediate active-state change.
- Industry icons use the existing 24px, 1.8-stroke line-icon style.
- No dependencies, copy changes, or destination changes.

## Review Focus

- Narrow desktop widths must not overlap the centered nav with logo or CTA; verify responsive header at 1024px and 768px.
- Active-page indication remains visible without motion; test reduced-motion class and semantic `aria-current`.
- Every button variant keeps readable foreground/background contrast and focus state; test filled and outline variants in Home and About.
- Cart and factory SVGs remain visually consistent with existing industry icons; test viewBox, stroke width, stroke color, and asset paths.
- Mobile menu remains usable and unchanged; retain existing navigation and keyboard tests.

---

### Task 1: Center header navigation and animate active state

**Files:**
- Modify: `src/components/layout/site-header.tsx`
- Modify: `src/components/layout/site-shell.test.tsx`

**Interfaces:**
- Keep `SiteHeader({ activeHref?: string })`.
- Keep the current mobile `<details>` navigation and CTA destination.

- [x] Add a failing test that checks desktop structure has separate logo, centered navigation, and right-side CTA; active nav uses an animated transform indicator while `aria-current="page"` remains present.
- [x] Run `npm test -- src/components/layout/site-shell.test.tsx`; expect the centered layout and indicator assertions to fail.
- [x] Place the desktop nav in the flexible center region between logo and separate CTA; retain mobile layout as-is.
- [x] Replace text-decoration-only active state with an `after` underline that transitions `transform` for 200ms with `ease-in-out`, and disable its transition under reduced motion.
- [x] Run `npm test -- src/components/layout/site-shell.test.tsx`; expect pass.

### Task 2: Standardize CTA and outline button colors

**Files:**
- Modify: `src/components/layout/site-header.tsx`
- Modify: `src/components/home/home-sections.tsx`
- Modify: `src/components/about/about-sections.tsx`
- Test: `src/components/layout/site-shell.test.tsx`, `src/components/home/home-sections.test.tsx`, `src/components/about/about-sections.test.tsx`

**Interfaces:**
- Keep existing button labels, links, sizes, and focus-visible outlines.

- [x] Add failing assertions for filled blue/white buttons and transparent royal-blue text/border in header, Home, and About.
- [x] Run the three targeted test files; expect existing white/navy About and “light” button variants to fail color assertions.
- [x] Change filled variants (including the light-context CTA) to `#2563eb` background with white text; change outline variants to transparent background with `#2563eb` text and border; set the menu summary text/border to `#2563eb`.
- [x] Run the targeted test files; expect pass.

### Task 3: Normalize cart and factory SVGs

**Files:**
- Modify: `public/icons/home/cart.svg`
- Modify: `public/icons/home/factory.svg`
- Test: `src/lib/content-schema.test.ts`

**Interfaces:**
- Preserve existing homepage icon paths and use 28×28 rendered dimensions.

- [x] Add failing assertions that both SVGs use `viewBox="0 0 24 24"`, `stroke-width="1.8"`, and royal-blue stroke `#2563eb`.
- [x] Run `npm test -- src/lib/content-schema.test.ts`; expect current 48px, 2.5-stroke SVGs to fail.
- [x] Redraw both icons with 24px line-icon geometry, 1.8 stroke, round caps/joins, and `#2563eb`.
- [x] Run `npm test -- src/lib/content-schema.test.ts`; expect pass.

### Task 4: Full verification and record

**Files:**
- Modify: `phase.md`

- [x] Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build` with inherited `NODE_ENV` cleared; all pass.
- [x] Verify desktop header positioning, active underline, CTA contrast, both icon assets, and no overflow at desktop/mobile widths. Reduced motion is covered by the utility class in markup and the existing global preference rule.
- [x] Record final production build result in `phase.md`.
