import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import blogPage from "../../content/pages/blog.json";
import { blogPageSchema } from "../../lib/content-schema";
import { BlogSections, filterArticles } from "./blog-sections";

const page = blogPageSchema.parse(blogPage);

function render() {
  return renderToStaticMarkup(<BlogSections page={page} />);
}

describe("BlogSections", () => {
  it("renders the hero, filters, articles, and sidebar in order", () => {
    const markup = render();

    const order = [
      "Insights on IT Hiring, Talent &amp; the US Job Market",
      "All Articles (24)",
      page.articles[0].title,
      "Search Articles",
      "Need Hiring Support?",
    ];
    const positions = order.map((text) => markup.indexOf(text));

    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("renders the first page with a linked published card and coming-soon pending cards", () => {
    const markup = render();

    // All 4 first-page cards show "Read More"; only the published one links out.
    expect(markup.match(/Read More/g)?.length).toBe(4);
    expect(markup.match(/Coming soon/g)?.length).toBe(3);
    expect(markup.match(/href="\/blog\/how-to-build-a-future-ready-it-workforce"/g)?.length).toBe(1);
    expect(markup.match(/href="\/blog\//g)?.length).toBe(1);

    // Sidebar CTA + the published card link.
    expect(markup.match(/<a /g)?.length).toBe(2);
    expect(markup).toContain('href="/for-employers"');

    // Every card pins its title to 2 lines and excerpt to 3 lines, so all cards are one fixed size.
    expect(markup.match(/line-clamp-2/g)?.length).toBe(4);
    expect(markup.match(/line-clamp-3/g)?.length).toBe(4);
    expect(markup.match(/min-h-\[3rem\]/g)?.length).toBe(4);
    expect(markup.match(/min-h-\[4\.5rem\]/g)?.length).toBe(4);

    // 7 articles at 4 per page produce a second page button.
    expect(markup).toMatch(/>2<\/button>/);
  });

  it("renders every icon asset", () => {
    const markup = render();
    const icons = [
      ...page.categories.map((category) => category.icon),
      "/icons/blog/search.svg",
      "/icons/blog/calendar.svg",
    ];

    for (const icon of icons) {
      expect(markup).toContain(icon);
    }
  });
});

describe("filterArticles", () => {
  it("returns every article with no filters", () => {
    expect(filterArticles(page.articles, null, "").length).toBe(7);
  });

  it("filters by category name", () => {
    const titles = filterArticles(page.articles, "Hiring Strategy", "").map((article) => article.title);

    expect(titles).toEqual(["IT Hiring Trends in the US for 2026", "How to Attract and Retain Top IT Talent"]);
  });

  it("filters by case-insensitive query over title and excerpt", () => {
    const titles = filterArticles(page.articles, null, "REMOTE").map((article) => article.title);

    expect(titles).toEqual(["How to Build a High-Performing Remote Tech Team"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterArticles(page.articles, null, "quantum")).toEqual([]);
    expect(filterArticles(page.articles, "IT Careers", "quantum")).toEqual([]);
  });
});
