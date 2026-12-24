import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import servicesPage from "../../content/pages/services.json";
import { servicesPageSchema } from "../../lib/content-schema";
import { ServicesSections } from "./services-sections";

const page = servicesPageSchema.parse(servicesPage);

function render() {
  return renderToStaticMarkup(<ServicesSections page={page} />);
}

// React escapes "&" when server-rendering text nodes.
function escapeAmpersand(text: string) {
  return text.replace(/&/g, "&amp;");
}

describe("ServicesSections", () => {
  it("renders the package section order without a breadcrumb", () => {
    const markup = render();

    const order = [
      "End-to-End IT Staffing & Talent Solutions",
      "Our Staffing & Recruitment Services",
      "A Simple, Transparent Process",
      "Why Choose Eterna Solution?",
      "Let’s Build Your Team",
    ];
    const positions = order.map((text) => markup.indexOf(escapeAmpersand(text)));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);

    // The revised reference has no breadcrumb band.
    expect(markup).not.toContain('aria-label="Breadcrumb"');
  });

  it("renders the five-item service strip anchored to its cards", () => {
    const markup = render();
    const strip = page.sections.find((section) => section.type === "service-strip");
    if (strip?.type !== "service-strip") throw new Error("service-strip section missing");

    expect(strip.items).toHaveLength(5);
    for (const item of strip.items) {
      expect(markup).toContain(`href="${item.href}"`);
      expect(markup).toContain(`src="${item.icon}"`);
      expect(markup).toContain(item.label);
    }
    // Every strip anchor resolves to a rendered card id.
    const ids = new Set([...markup.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
    const anchors = [...markup.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
    expect(anchors.length).toBe(5);
    expect(anchors.filter((anchor) => !ids.has(anchor))).toEqual([]);
  });

  it("renders all five service cards with photos, alt text and package copy", () => {
    const markup = render();
    const grid = page.sections.find((section) => section.type === "service-grid");
    if (grid?.type !== "service-grid") throw new Error("service-grid section missing");

    expect(grid.items).toHaveLength(5);
    for (const item of grid.items) {
      expect(markup).toContain(`id="${item.id}"`);
      expect(markup).toContain(escapeAmpersand(item.title));
      expect(markup).toContain(escapeAmpersand(item.description));
      expect(markup).toContain(`alt="${item.imageAlt}"`);
      expect(markup).toContain(`src="${item.icon}"`);
      expect(markup).toContain(`href="${item.href}"`);
      expect(markup).toContain(`aria-label="Get in touch about ${escapeAmpersand(item.title)}"`);
    }
    // Three cards span two columns and two cards span three columns on desktop.
    expect(markup.match(/xl:col-span-2/g)?.length).toBe(3);
    expect(markup.match(/xl:col-span-3/g)?.length).toBe(2);
    // Photos resolve through the image optimizer.
    expect(markup).toContain("url=%2Fimages%2Fservices%2Fservice-it-staffing.webp");
  });

  it("renders the five process steps in order with connector arrows", () => {
    const markup = render();
    const process = page.sections.find((section) => section.type === "process");
    if (process?.type !== "process") throw new Error("process section missing");

    const positions = process.items.map((step) => markup.indexOf(escapeAmpersand(step.title)));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    // Four connectors between the steps, plus the hero and closing CTAs.
    expect(markup.match(/→/g)?.length).toBe(6);
    expect(markup).toContain('src="/icons/services/clipboard-list.svg"');
    expect(markup).toContain('src="/icons/services/rocket.svg"');
  });

  it("renders the why-choose checklist from the package copy", () => {
    const markup = render();
    const whyChoose = page.sections.find((section) => section.type === "why-choose");
    if (whyChoose?.type !== "why-choose") throw new Error("why-choose section missing");

    expect(whyChoose.items).toHaveLength(5);
    for (const item of whyChoose.items) {
      expect(markup).toContain(item);
    }
    expect(markup).toContain("url=%2Fimages%2Fservices%2Fwhy-choose-team.webp");
    expect(markup).toContain(`alt="${whyChoose.imageAlt}"`);
    expect(markup).toContain('src="/icons/services/check-circle.svg"');
  });

  it("keeps every call to action on the planned contact anchor", () => {
    const markup = render();

    const contactLinks = markup.match(/href="\/#contact"/g) ?? [];
    // Hero primary, hero secondary, five card arrows, closing CTA.
    expect(contactLinks.length).toBe(8);
    expect(markup).toContain("Talk to an Expert");
    expect(markup).toContain("Get Started Today");
    // The package's /contact hrefs would 404 until that route exists.
    expect(markup).not.toContain('href="/contact"');
  });

  it("gives every content image alt text and hides decorative icons", () => {
    const markup = render();

    expect(markup).toContain(`alt="${page.hero.imageAlt}"`);
    const images = [...markup.matchAll(/<img[^>]*>/g)].map((match) => match[0]);
    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      expect(image).toContain("alt=");
    }
    expect(images.some((image) => image.includes('alt=""') && image.includes('aria-hidden="true"'))).toBe(true);
    // The blue handshake is inverted to white for the navy banner.
    expect(markup).toContain("brightness-0 invert");
  });
});
