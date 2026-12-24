import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import forCandidatesPage from "../../content/pages/for-candidates.json";
import { forCandidatesPageSchema } from "../../lib/content-schema";
import { ForCandidatesSections } from "./for-candidates-sections";

const page = forCandidatesPageSchema.parse(forCandidatesPage);

function render() {
  return renderToStaticMarkup(<ForCandidatesSections page={page} />);
}

// React escapes "&" when server-rendering text nodes.
function escapeAmpersand(text: string) {
  return text.replace(/&/g, "&amp;");
}

describe("ForCandidatesSections", () => {
  it("renders the breadcrumb and package section order", () => {
    const markup = render();

    expect(markup).toContain('aria-label="Breadcrumb"');

    const order = [
      "Build Your IT Career with Eterna Solution",
      "Explore IT Roles Across Top Industries",
      "A Simple & Transparent Hiring Process",
      "Why Join Eterna Solution?",
      "Ready to Take the Next Step?",
    ];
    const positions = order.map((text) => markup.indexOf(escapeAmpersand(text)));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("renders all role cards as coming soon with no links", () => {
    const markup = render();

    for (const item of page.opportunities.items) {
      expect(markup).toContain(escapeAmpersand(item.title));
    }
    expect(markup.match(/Coming soon/g)?.length).toBe(5);

    // Breadcrumb home + 2 hero CTAs + closing CTA; cards stay unlinked.
    expect(markup.match(/<a /g)?.length).toBe(4);
  });

  it("renders every benefit, journey step, and why-join point", () => {
    const markup = render();

    for (const item of [...page.benefits, ...page.candidateJourney.steps]) {
      expect(markup).toContain(escapeAmpersand(item.title));
    }
    for (const point of page.whyJoin.points) {
      expect(markup).toContain(escapeAmpersand(point));
    }
  });

  it("renders every icon asset", () => {
    const markup = render();
    const icons = [
      ...page.benefits.map((item) => item.icon),
      ...page.opportunities.items.map((item) => item.icon),
      ...page.candidateJourney.steps.map((step) => step.icon),
      page.closingCta.icon,
      "/icons/candidates/check-circle.svg",
      "/icons/candidates/arrow-right.svg",
    ];

    for (const icon of icons) {
      expect(markup).toContain(icon);
    }
  });
});
