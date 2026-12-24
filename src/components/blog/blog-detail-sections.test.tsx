import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import blogDetailPage from "../../content/pages/blog-detail.json";
import { blogDetailPageSchema } from "../../lib/content-schema";
import { BlogDetailSections } from "./blog-detail-sections";

const page = blogDetailPageSchema.parse(blogDetailPage);

function render() {
  return renderToStaticMarkup(<BlogDetailSections page={page} />);
}

describe("BlogDetailSections", () => {
  it("renders the breadcrumb and article section order", () => {
    const markup = render();

    expect(markup).toContain('aria-label="Breadcrumb"');
    expect(markup).toContain('aria-current="page"');

    const order = [
      page.title,
      "1. Understand Your Future Skill Needs",
      "2. Hire for Potential, Not Just Experience",
      "3. Invest in Continuous Learning",
      "4. Create a Retention-Focused Culture",
      "Conclusion",
      "Share This Article",
      "Next Article",
    ];
    const positions = order.map((text) => markup.indexOf(text));

    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("renders the article body, callout, and author metadata", () => {
    const markup = render();

    // Intro and conclusion paragraphs, verbatim from the JSON.
    expect(markup).toContain(
      "The technology landscape is evolving faster than ever, and businesses across the United States are feeling the pressure to keep up.",
    );
    expect(markup).toContain(
      "Building a future-ready IT workforce takes a strategic and long-term approach.",
    );

    // Tip callout with its icon.
    expect(markup).toContain("Tip");
    expect(markup).toContain("/icons/blog/lightbulb.svg");
    expect(markup).toContain("Consider a mix of experienced professionals and high-potential talent");

    // Generic editorial author, package date and reading time.
    expect(markup).toContain("Eterna Solution Editorial Team");
    expect(markup).toContain("Talent Strategy");
    expect(markup).toContain("Dec 10, 2026");
    expect(markup).toContain("8 min read");
  });

  it("links only to existing routes: home, blog listing, and for-employers", () => {
    const markup = render();

    // Home + Blog crumbs, 4 categories, 3 popular, prev/next, hiring CTA.
    expect(markup.match(/<a /g)?.length).toBe(12);

    const hrefs = [...markup.matchAll(/href="([^"]*)"/g)].map((match) => match[1]);
    expect(hrefs.filter((href) => !["/", "/blog", "/for-employers"].includes(href))).toEqual([]);

    // Decision B: no package routes like /blog/category/* or other article slugs.
    expect(markup).not.toContain("/blog/category/");
    expect(markup).not.toContain("/blog/it-hiring");
  });

  it("renders every icon and thumbnail asset", () => {
    const markup = render();
    const icons = [
      "/icons/blog/lightbulb.svg",
      ...page.sidebar.categories.map((category) => category.icon),
      "/icons/blog/search.svg",
      "/icons/blog/calendar.svg",
      "/icons/blog/clock.svg",
      "/icons/blog/user.svg",
      "/icons/blog/linkedin.svg",
      "/icons/blog/x-social.svg",
      "/icons/blog/facebook.svg",
      "/icons/blog/link.svg",
    ];
    const thumbs = page.sidebar.popularArticles.map((article) => article.image);

    // Icons render unoptimized (raw path); optimized photos appear URL-encoded in srcSet.
    for (const icon of icons) {
      expect(markup).toContain(icon);
    }
    for (const image of [...thumbs, page.hero.image]) {
      expect(markup).toContain(encodeURIComponent(image));
    }
  });

  it("renders the share bar without a newsletter", () => {
    const markup = render();

    expect(markup).toContain("Share This Article");
    expect(markup).toContain('aria-label="Share on LinkedIn"');
    expect(markup).toContain('aria-label="Share on X"');
    expect(markup).toContain('aria-label="Share on Facebook"');
    expect(markup).toContain('aria-label="Copy link"');

    expect(markup).not.toContain("Get the Latest Insights");
  });
});
