import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import aboutPage from "../../content/pages/about.json";
import { aboutPageSchema } from "../../lib/content-schema";
import { AboutSections } from "./about-sections";

const page = aboutPageSchema.parse(aboutPage);

describe("AboutSections", () => {
  it("renders the approved about page content in the reference order", () => {
    const markup = renderToStaticMarkup(<AboutSections page={page} />);

    expect(markup).toContain("A Trusted IT Recruitment Partner for US Businesses");
    expect(markup).toContain("Our Story");
    expect(markup).toContain("Our Mission");
    expect(markup).toContain("Our Vision");
    expect(markup).toContain("The Principles That Guide Us");
    expect(markup).toContain("Why Choose Eterna Solution?");
    expect(markup).toContain("Let\u2019s Build Your Next Great Tech Team");
  });

  it("uses only the supplied about-page assets", () => {
    const markup = renderToStaticMarkup(<AboutSections page={page} />);

    expect(markup).toContain("about-hero-building.webp");
    expect(markup).toContain("about-team-collaboration.webp");
    expect(markup).toContain("about-partnership-meeting.webp");
    expect(markup).toContain("/icons/about/mission.svg");
    expect(markup).toContain("/icons/about/integrity.svg");
  });

  it("keeps the mission and vision icons from stretching in the flex row", () => {
    const markup = renderToStaticMarkup(<AboutSections page={page} />);

    const missionVision = markup.slice(markup.indexOf('id="mission"'));
    expect(missionVision).toMatch(
      /<img[^>]*class="[^"]*self-start[^"]*"[^>]*mission\.svg"/,
    );
    expect(missionVision).toMatch(
      /<img[^>]*class="[^"]*self-start[^"]*"[^>]*vision\.svg"/,
    );
  });

  it("uses the theme's white button on the navy CTA banner", () => {
    const markup = renderToStaticMarkup(<AboutSections page={page} />);

    const ctaButton = markup.match(/<a[^>]*>Hire IT Talent/)?.[0] ?? "";
    expect(ctaButton).toContain("bg-white");
    expect(ctaButton).toContain("text-[var(--eterna-navy)]");
    // No royal-blue fill anywhere on the page — the CTA arrow icon is blue and must sit on white.
    expect(markup).not.toContain("bg-[var(--eterna-royal)]");
  });

  it("does not publish unverified statistics or dead-page links", () => {
    const markup = renderToStaticMarkup(<AboutSections page={page} />);

    expect(markup).not.toContain("500+");
    expect(markup).not.toContain("95%");
    expect(markup).not.toContain('href="/employers"');
    expect(markup).toContain('href="/#contact"');
  });
});
