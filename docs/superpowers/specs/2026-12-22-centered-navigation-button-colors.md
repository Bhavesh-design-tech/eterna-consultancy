# Centered Navigation and Consistent Button Colors

## Intent

Center the desktop navigation between the brand and Hire Talent CTA, make the active-page indicator change smoothly, and align button and industry-icon styling with the supplied UI references.

## Scope

- Desktop header layout: logo left, navigation centered, Hire Talent CTA right. Keep the mobile menu behavior intact.
- Active navigation underline: use a short CSS transform transition, and respect the existing reduced-motion rules.
- Buttons across the shared header, Home, and About: filled buttons use `#2563eb` with white text; transparent/outline buttons use `#2563eb` for both text and border.
- Cart and factory industry icons: use the existing 24px, 1.8-stroke line-icon style and `#2563eb`.

## Approaches

- **Chosen:** CSS grid/flex positioning, CSS pseudo-element underline transition, existing Tailwind utilities, and local SVGs. This is enough for the requested static layout and state change without new dependencies or client state.
- A JavaScript-measured sliding indicator or motion library would add runtime complexity without improving this small navigation transition.

## Constraints and Calls

- Preserve the header’s route-specific active state and existing accessible mobile navigation.
- Keep button focus indicators and minimum touch targets.
- No changes to button labels, destinations, or page content.
- The only motion is the active underline transform; reduced-motion users get an immediate state change.

## Open to the Builder

- Choose a brief, understated easing and duration consistent with the existing UI; avoid layout-affecting animation.
- Keep icon paths legible at the component’s current 28px display size.
