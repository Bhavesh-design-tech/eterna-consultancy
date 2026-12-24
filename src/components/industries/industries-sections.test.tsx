import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import industriesPage from "../../content/pages/industries.json";
import { industriesPageSchema } from "../../lib/content-schema";
import { IndustriesSections } from "./industries-sections";

const page = industriesPageSchema.parse(industriesPage);

function render() {
  return renderToStaticMarkup(<IndustriesSections page={page} />);
}

// React escapes "&" when server-rendering text nodes.
function escapeAmpersand(text: string) {
  return text.replace(/&/g, "&amp;");
}

describe("IndustriesSections", () => {
  it("renders the breadcrumb and package section order", () => {
    const markup = render();

    expect(markup).toContain('aria-label="Breadcrumb"');

    const order = [
      "IT Talent for High-Growth Industries",
      "Supporting Diverse Industries Across the US",
      "And Many More...",
      "Industry-Focused Hiring Delivers Better Results",
      "Hire Industry-Specific IT Talent Today",
    ];
    const positions = order.map((text) => markup.indexOf(escapeAmpersand(text)));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("renders all industry cards as coming soon with no links", () => {
    const markup = render();

    for (const item of page.industries.items) {
      expect(markup).toContain(escapeAmpersand(item.title));
    }
    expect(markup.match(/Coming soon/g)?.length).toBe(8);

    // Breadcrumb home + two hero CTAs + banner CTA + closing CTA; cards stay unlinked.
    expect(markup.match(/<a /g)?.length).toBe(5);
  });

  it("renders every industry and benefit icon", () => {
    const markup = render();
    const icons = [
      ...page.industries.items.map((item) => item.icon),
      ...page.benefits.items.map((item) => item.icon),
      "/icons/industries/arrow-right.svg",
    ];

    for (const icon of icons) {
      expect(markup).toContain(icon);
    }
  });
});
