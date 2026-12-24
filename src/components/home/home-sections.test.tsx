import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import homePage from "../../content/pages/home.json";
import { pageSchema } from "../../lib/content-schema";
import { HomeSections } from "./home-sections";

const page = pageSchema.parse(homePage);

function render() {
  return renderToStaticMarkup(<HomeSections sections={page.sections} />);
}

describe("HomeSections", () => {
  it("renders the approved homepage copy and conversion links", () => {
    const markup = render();

    // React escapes "&" when server-rendering text nodes.
    expect(markup).toContain("IT RECRUITMENT &amp; STAFFING PARTNER");
    expect(markup).toContain("Connecting IT Talent with Leading US Businesses");
    expect(markup).toContain("Our IT Recruitment Solutions");
    expect(markup).toContain("Candidate Screening");
    expect(markup).toContain("Build High-Performing Tech Teams");
    expect(markup).toContain("Industries We Serve");
    expect(markup).toContain("Why Choose Eterna Solution?");
    expect(markup).toContain("Our Hiring Process");
    expect(markup).toContain("Insights for Growing Technology Teams");
    expect(markup).toContain("Let’s Build Your Next Great Tech Team");
    expect(markup).toContain('id="solutions"');
    expect(markup).toContain('id="industries"');
    expect(markup).toContain('id="contact"');
  });

  it("publishes the owner-approved trust metrics and no template placeholders", () => {
    const markup = render();

    for (const value of ["500+", "100+", "95%", "10+"]) expect(markup).toContain(value);
    expect(markup).toContain("IT Professionals Placed");
    expect(markup).toContain("US Businesses Served");
    expect(markup).toContain("Client Satisfaction");
    expect(markup).toContain("Years of Hiring Expertise");
    expect(markup).not.toContain("[VERIFIED");
    expect(markup).not.toContain("New insights are coming soon.");
  });

  it("renders the three newest blog cards with only the live article linked", () => {
    const markup = render();

    // First three articles from the blog listing.
    expect(markup).toContain("IT Hiring Trends in the US for 2026");
    expect(markup).toContain("How to Build a High-Performing Remote Tech Team");
    expect(markup).toContain("How to Build a Future-Ready IT Workforce");

    // Only the published card links to its detail page; the other two stay pending.
    expect(markup.match(/href="\/blog\/how-to-build-a-future-ready-it-workforce"/g)?.length).toBe(1);
    expect(markup.match(/Coming soon/g)?.length).toBe(2);
    expect(markup).toContain("Visit the Blog");
  });

  it("uses the approved navy CTA palette", () => {
    const markup = render();

    expect(markup).toMatch(/class="[^"]*bg-white[^"]*text-\[var\(--eterna-navy\)\][^"]*"[^>]*>Talk to Our Experts/);
    const explore = markup.match(/<a[^>]*>Explore Opportunities/)?.[0] ?? "";
    expect(explore).toContain("border border-[var(--eterna-navy)]");
    expect(explore).toContain("text-[var(--eterna-navy)]");
    // Only the hover affordance may set a background; the resting state stays transparent.
    expect(explore.replace(/hover:bg-\S+/g, "")).not.toContain("bg-");
    expect(markup).not.toContain("border-[var(--eterna-royal)] text-[var(--eterna-royal)]");
  });

  it("renders the approved review immediately before the final CTA without a substitute portrait", () => {
    const markup = render();

    expect(markup).toContain("Eterna Solution helped us build a talented engineering team quickly.");
    expect(markup).toContain("Michael Carter");
    expect(markup).toContain("CTO, NextGen Systems");
    expect(markup.indexOf("Eterna Solution helped us")).toBeLessThan(markup.indexOf("Let’s Build Your Next Great Tech Team"));
    expect(markup).not.toContain("reviewer-michael-carter.webp");
  });

  it("keeps every in-page link pointed at a section that exists", () => {
    const markup = render();
    const ids = new Set([...markup.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
    const hrefs = [...markup.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);

    expect(hrefs.length).toBeGreaterThan(0);
    expect(hrefs.filter((href) => !ids.has(href))).toEqual([]);
  });

  it("uses the supplied homepage icons from the home icon folder", () => {
    const markup = render();

    expect(markup).toContain("/icons/home/briefcase.svg");
    expect(markup).toContain("/icons/home/shield-check.svg");
    expect(markup).toContain("/icons/home/check.svg");
  });

  it("renders the why-us checklist without placeholder imagery", () => {
    const markup = render();

    expect(markup).toContain("Focused IT recruitment expertise");
    expect(markup).not.toContain("home-team-profile.png");
    expect(markup).not.toContain("home-featured-banner.png");
    expect(markup).not.toContain("home-cta-building.png");
  });
});
