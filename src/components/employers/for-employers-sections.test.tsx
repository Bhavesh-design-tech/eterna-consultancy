import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import forEmployersPage from "../../content/pages/for-employers.json";
import { forEmployersPageSchema } from "../../lib/content-schema";
import { ForEmployersSections } from "./for-employers-sections";

const page = forEmployersPageSchema.parse(forEmployersPage);

function render() {
  return renderToStaticMarkup(<ForEmployersSections page={page} />);
}

// React escapes "&" when server-rendering text nodes.
function escapeAmpersand(text: string) {
  return text.replace(/&/g, "&amp;");
}

describe("ForEmployersSections", () => {
  it("renders the breadcrumb and package section order", () => {
    const markup = render();

    expect(markup).toContain('aria-label="Breadcrumb"');

    const order = [
      "Hire Top IT Talent for Your Business",
      "A Streamlined Process to Build Your Team",
      "Why Employers Choose Eterna Solution?",
      "Flexible Hiring Models for Your Business",
      "Ready to Hire?",
    ];
    const positions = order.map((text) => markup.indexOf(escapeAmpersand(text)));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("renders every benefit, process step, and hiring model card", () => {
    const markup = render();

    for (const item of [...page.benefits, ...page.hiringProcess.steps, ...page.hiringModels.items]) {
      expect(markup).toContain(escapeAmpersand(item.title));
    }
    for (const point of page.whyChoose.points) {
      expect(markup).toContain(escapeAmpersand(point));
    }
  });

  it("links the three hiring model cards and every CTA to the contact section", () => {
    const markup = render();

    // Breadcrumb home + 2 hero CTAs + 3 model cards + closing CTA.
    expect(markup.match(/<a /g)?.length).toBe(7);
    // 2 hero CTAs + 3 model cards + closing CTA point at /#contact.
    expect(markup.match(/href="\/#contact"/g)?.length).toBe(6);
  });

  it("renders every icon asset", () => {
    const markup = render();
    const icons = [
      ...page.benefits.map((item) => item.icon),
      ...page.hiringProcess.steps.map((step) => step.icon),
      ...page.hiringModels.items.map((item) => item.icon),
      page.closingCta.icon,
      "/icons/employers/check-circle.svg",
      "/icons/employers/arrow-right.svg",
    ];

    for (const icon of icons) {
      expect(markup).toContain(icon);
    }
  });
});
