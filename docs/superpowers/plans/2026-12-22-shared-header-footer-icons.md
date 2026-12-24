# Shared Header, Footer, and Industry Icons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Match the supplied shared header/footer references on every page and use cart/factory icons for the specified industries.

**Architecture:** Keep `SiteHeader` and `SiteFooter` as the shared shell components. Preserve the header active-page state, make the footer consistently navy, and keep navigation/link data in `site.json`; use package-style local SVG assets for industry icons.

**Tech Stack:** Next.js 16.5.3, React, TypeScript, Tailwind CSS, JSON content, Vitest.

**Spec:** Approved in conversation on 2026-12-22; reference images supplied in the conversation.

## Global Constraints

- Do not invent social account URLs or business facts.
- Keep the header/footer shared across routes; only active navigation state changes by page.
- Use accessible links, visible keyboard focus, and 44px minimum interactive targets.
- Do not add dependencies.

## Review Focus

- Footer must render identically on Home and About: assert both route shells use the same footer treatment.
- No invented social destinations: render social icons only when actual URLs are supplied; otherwise omit them.
- Legal links must not be dead: use only routes that exist, or clearly preserve unavailable links as non-navigation text.
- Industry icon paths must resolve: assert the home page references the cart and factory SVG assets.
- Responsive shell must not overflow: retain existing responsive test coverage and verify at 360px and desktop.

---

### Task 1: Shared footer and header reference styling

**Files:**
- Modify: `src/components/layout/site-footer.tsx`
- Modify: `src/components/layout/site-header.tsx` only if required for visual matching
- Modify: `src/content/site.json`
- Test: `src/components/layout/site-shell.test.tsx`

**Interfaces:**
- Consumes the existing `site` JSON navigation/footer data and `SiteHeader({ activeHref? })`.
- Keeps the shared `SiteFooter` export, without page-specific visual variants.

- [ ] Add or adjust tests to assert the shared navy footer, four content columns, bottom copyright/legal row, and active About header link state.
- [ ] Run `npm test -- src/components/layout/site-shell.test.tsx`; expect failure for the current light Home footer and placeholder legal notice.
- [ ] Update the footer to match the reference structure: brand/introduction/social area, Quick Links, For Employers, For Candidates, vertical dividers at desktop, and bottom copyright/legal links.
- [ ] Remove page-specific footer styling and update the About route call site if necessary so both pages render the same footer.
- [ ] Keep only real social links if available in project content; do not create placeholder destinations. Use the screenshot’s legal-link labels only where they have valid routes; otherwise retain an honest non-link status.
- [ ] Adjust shared header compact spacing/CTA to the reference without changing its per-route active underline behavior.
- [ ] Re-run `npm test -- src/components/layout/site-shell.test.tsx`; expect pass.

### Task 2: Retail and Manufacturing icons

**Files:**
- Modify: `src/content/pages/home.json`
- Create: `public/icons/home/cart.svg`
- Create: `public/icons/home/factory.svg`
- Test: `src/lib/content-schema.test.ts` or existing homepage section tests

**Interfaces:**
- `industry-focus` items continue to use `title` and `icon` values validated against public assets.

- [ ] Add an asset-existence assertion for `/icons/home/cart.svg` and `/icons/home/factory.svg`.
- [ ] Run the targeted test and confirm it fails because the assets do not exist.
- [ ] Add simple blue stroke SVGs consistent with the existing home icon set.
- [ ] Set Retail & E-commerce to `/icons/home/cart.svg` and Manufacturing to `/icons/home/factory.svg`.
- [ ] Re-run the targeted test; expect pass.

### Task 3: Verification

**Files:**
- Modify: `phase.md`

- [ ] Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build` (clear inherited `NODE_ENV` for the build when needed).
- [ ] Check Home and About shell rendering, active About state, footer links, the two industry icons, and horizontal overflow at mobile and desktop widths.
- [ ] Record the final checks and any missing owner-supplied legal/social URLs in `phase.md`.
