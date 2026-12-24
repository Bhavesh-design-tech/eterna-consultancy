# CTA, Review Section, and Industry Icon Colors

## Intent

Match the supplied screenshot refinements: navy accents in the specified CTAs, navy-colored industry icons, an approved review section before the Home CTA, a smoother active desktop-nav state, and a hamburger/X responsive-menu control.

## Scope and constraints

- Home dark featured-banner CTA: white background, `#10243b` text.
- Desktop and mobile header Hire Talent CTA: `#10243b` background, white text.
- Home hero Explore Opportunities CTA: transparent background, `#10243b` border and text.
- Retail and Manufacturing industry SVG strokes: `#10243b`, matching all six industry icons without changing their geometry or 24px line-icon style.
- Add one approved testimonial section immediately before the final Home CTA, using the supplied quote and attribution exactly: “Eterna Solution helped us build a talented engineering team quickly. The process was smooth, professional, and results-driven.” / Michael Carter / CTO, NextGen Systems. The supplied portrait is approved for use; if its source file cannot be located, use a non-decorative accessible placeholder rather than fabricating a portrait.
- Desktop nav active state: animate the indicator horizontally between nav items, using only transform/positioning and respecting reduced motion.
- Responsive mobile menu: show a hamburger icon when closed and an X icon when the `<details>` menu is open. Keep the existing accessible menu structure.
- No new carousel, review-management system, invented metrics, or changes to unrelated CTAs.

## Approaches

- **Chosen:** Apply targeted Tailwind variants to the existing button components; add a static server-rendered testimonial block before `final-cta`; animate the existing underline with a CSS transform; and swap two inline SVG icons through the existing `group-open` state. This preserves the JSON-driven page architecture and avoids dependencies/client state.
- A sliding indicator across separate links would need JavaScript measurement and active-element tracking; it would make a small visual transition more complex.
- A carousel would imply multiple reviews and controls that were not requested or approved.

## Open to the builder

- Locate the approved portrait asset and verify it renders; otherwise report the missing source rather than substituting an unrelated person.
- Add focused tests for the new colors, review placement/content, and hamburger/X state; then run tests, lint, typecheck, and the production build.
