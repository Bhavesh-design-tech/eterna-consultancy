import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  aboutPageSchema,
  blogDetailPageSchema,
  blogPageSchema,
  forCandidatesPageSchema,
  forEmployersPageSchema,
  industriesPageSchema,
  pageSchema,
} from "./content-schema";
import aboutPage from "../content/pages/about.json";
import homePage from "../content/pages/home.json";
import industriesPage from "../content/pages/industries.json";
import forEmployersPage from "../content/pages/for-employers.json";
import forCandidatesPage from "../content/pages/for-candidates.json";
import blogPage from "../content/pages/blog.json";
import blogDetailPage from "../content/pages/blog-detail.json";

const validPage = {
  slug: "home",
  title: "Eterna Solution",
  description: "IT recruitment and staffing.",
  seo: {
    title: "Eterna Solution | IT Recruitment",
    description: "IT recruitment and staffing for US businesses.",
    canonical: "/",
  },
  sections: [
    {
      type: "hero",
      eyebrow: "IT RECRUITMENT & STAFFING PARTNER",
      heading: "Connecting IT talent",
      description: "Recruitment solutions for US businesses.",
      image: "/images/home/home-hero-team.webp",
      imageAlt: "Recruitment team in a modern office",
      primaryCta: { label: "Hire IT Talent", href: "#contact" },
      secondaryCta: { label: "Explore Opportunities", href: "#contact" },
    },
  ],
};

describe("pageSchema", () => {
  it("accepts a page with valid SEO and hero content", () => {
    expect(pageSchema.safeParse(validPage).success).toBe(true);
  });

  it("validates the homepage JSON before it is used", () => {
    expect(pageSchema.safeParse(homePage).success).toBe(true);
  });

  it("keeps the homepage sections in the approved order", () => {
    const page = pageSchema.parse(homePage);

    expect(page.sections.map((section) => section.type)).toEqual([
      "hero",
      "trust-strip",
      "solutions",
      "featured-banner",
      "industry-focus",
      "why-eterna",
      "recruitment-process",
      "blog-preview",
      "testimonial",
      "final-cta",
    ]);
  });

  it("references only assets present in public", () => {
    const page = pageSchema.parse(homePage);
    const assets = [
      ...(page.seo.ogImage ? [page.seo.ogImage] : []),
      ...page.sections.flatMap((section) => {
        if (section.type === "hero") return section.image ? [section.image] : [];
        if (section.type === "trust-strip") return section.items.map((item) => item.icon);
        if (section.type === "solutions") return section.items.flatMap((item) => item.icon ?? []);
        if (section.type === "featured-banner") return section.image ? [section.image] : [];
        if (section.type === "industry-focus") return section.items.map((item) => item.icon);
        return [];
      }),
    ];

    expect(assets.filter((asset) => !existsSync(join(process.cwd(), "public", asset.slice(1)))).length).toBe(0);
  });

  it("uses cart and factory icons for retail and manufacturing", () => {
    const industries = pageSchema.parse(homePage).sections.find((section) => section.type === "industry-focus");

    expect(industries?.type).toBe("industry-focus");
    if (industries?.type !== "industry-focus") return;

    expect(industries.items.find((item) => item.title === "Retail & E-commerce")?.icon).toBe("/icons/home/cart.svg");
    expect(industries.items.find((item) => item.title === "Manufacturing")?.icon).toBe("/icons/home/factory.svg");
    expect(existsSync(join(process.cwd(), "public/icons/home/cart.svg"))).toBe(true);
    expect(existsSync(join(process.cwd(), "public/icons/home/factory.svg"))).toBe(true);
  });

  it("keeps every industry icon styled consistently with the home icon set", () => {
    const industries = pageSchema.parse(homePage).sections.find((section) => section.type === "industry-focus");
    expect(industries?.type).toBe("industry-focus");
    if (industries?.type !== "industry-focus") return;

    const icons = industries.items.map((item) => readFileSync(join(process.cwd(), "public", item.icon.slice(1)), "utf8"));
    expect(icons.length).toBeGreaterThan(0);

    for (const icon of icons) {
      expect(icon).toContain('viewBox="0 0 24 24"');
      expect(icon).toContain('stroke="#10243b"');
      expect(icon).toContain('stroke-width="1.8"');
      expect(icon).toContain('stroke-linecap="round"');
      expect(icon).toContain('stroke-linejoin="round"');
    }
  });

  it("rejects a page without a unique SEO description", () => {
    const page = {
      ...validPage,
      seo: { ...validPage.seo, description: "" },
    };

    expect(pageSchema.safeParse(page).success).toBe(false);
  });

  it("rejects unsupported section types", () => {
    const page = {
      ...validPage,
      sections: [{ type: "unknown", heading: "Unsupported" }],
    };

    expect(pageSchema.safeParse(page).success).toBe(false);
  });

  it("requires alt text when a hero image is provided", () => {
    const page = {
      ...validPage,
      sections: [
        {
          type: "hero",
          eyebrow: "IT RECRUITMENT & STAFFING PARTNER",
          heading: "Connecting IT talent",
          description: "Recruitment solutions for US businesses.",
          image: "/images/home/home-hero-team.webp",
        },
      ],
    };

    expect(pageSchema.safeParse(page).success).toBe(false);
  });
});

describe("aboutPageSchema", () => {
  it("validates the about JSON before it is used", () => {
    expect(aboutPageSchema.safeParse(aboutPage).success).toBe(true);
  });

  it("keeps the about sections in the approved order", () => {
    const page = aboutPageSchema.parse(aboutPage);

    expect(page.sections.map((section) => section.type)).toEqual([
      "split",
      "mission-vision",
      "values",
      "split-checklist",
      "cta",
    ]);
  });

  it("references only about assets present in public", () => {
    const page = aboutPageSchema.parse(aboutPage);
    const assets = [
      page.hero.image,
      ...page.sections.flatMap((section) => {
        if (section.type === "split" || section.type === "split-checklist") return [section.image];
        if (section.type === "mission-vision" || section.type === "values") return section.items.map((item) => item.icon);
        return [];
      }),
    ];

    expect(assets.filter((asset) => !existsSync(join(process.cwd(), "public", asset.slice(1)))).length).toBe(0);
  });

  it("rejects a hero image without alt text", () => {
    const page = {
      ...aboutPage,
      hero: { ...aboutPage.hero, imageAlt: "" },
    };

    expect(aboutPageSchema.safeParse(page).success).toBe(false);
  });
});

describe("industriesPageSchema", () => {
  it("validates the industries JSON before it is used", () => {
    expect(industriesPageSchema.safeParse(industriesPage).success).toBe(true);
  });

  it("references only industries assets present in public", () => {
    const page = industriesPageSchema.parse(industriesPage);
    const assets = [
      page.hero.image,
      ...(page.seo.ogImage ? [page.seo.ogImage] : []),
      ...page.industries.items.map((item) => item.icon),
      page.moreBanner.image,
      ...page.benefits.items.map((item) => item.icon),
      page.closingCta.image,
    ];

    expect(assets.filter((asset) => !existsSync(join(process.cwd(), "public", asset.slice(1)))).length).toBe(0);
  });

  it("bakes the theme color into every industries icon", () => {
    const page = industriesPageSchema.parse(industriesPage);
    const icons = [...page.industries.items, ...page.benefits.items].map((item) =>
      readFileSync(join(process.cwd(), "public", item.icon.slice(1)), "utf8"),
    );

    expect(icons.length).toBe(12);
    for (const icon of icons) {
      expect(icon).toContain('stroke="#2563eb"');
      expect(icon).not.toContain("currentColor");
    }
  });
});

describe("forEmployersPageSchema", () => {
  it("validates the for-employers JSON before it is used", () => {
    expect(forEmployersPageSchema.safeParse(forEmployersPage).success).toBe(true);
  });

  it("references only for-employers assets present in public", () => {
    const page = forEmployersPageSchema.parse(forEmployersPage);
    const assets = [
      page.hero.image,
      ...(page.seo.ogImage ? [page.seo.ogImage] : []),
      ...page.benefits.map((item) => item.icon),
      ...page.hiringProcess.steps.map((step) => step.icon),
      page.whyChoose.image,
      ...page.hiringModels.items.map((item) => item.icon),
      page.closingCta.icon,
    ];

    expect(assets.filter((asset) => !existsSync(join(process.cwd(), "public", asset.slice(1)))).length).toBe(0);
  });

  it("bakes the theme color into every for-employers icon", () => {
    const page = forEmployersPageSchema.parse(forEmployersPage);
    const icons = [
      ...page.benefits,
      ...page.hiringProcess.steps,
      ...page.hiringModels.items,
      { icon: page.closingCta.icon },
    ].map((item) => readFileSync(join(process.cwd(), "public", item.icon.slice(1)), "utf8"));

    expect(icons.length).toBe(13);
    for (const icon of icons) {
      expect(icon).toContain('stroke="#2563eb"');
      expect(icon).not.toContain("currentColor");
    }
  });
});

describe("forCandidatesPageSchema", () => {
  it("validates the for-candidates JSON before it is used", () => {
    expect(forCandidatesPageSchema.safeParse(forCandidatesPage).success).toBe(true);
  });

  it("references only for-candidates assets present in public", () => {
    const page = forCandidatesPageSchema.parse(forCandidatesPage);
    const assets = [
      page.hero.image,
      ...(page.seo.ogImage ? [page.seo.ogImage] : []),
      ...page.benefits.map((item) => item.icon),
      ...page.opportunities.items.flatMap((item) => [item.icon, item.image]),
      ...page.candidateJourney.steps.map((step) => step.icon),
      page.whyJoin.image,
      page.closingCta.icon,
    ];

    expect(assets.filter((asset) => !existsSync(join(process.cwd(), "public", asset.slice(1)))).length).toBe(0);
  });

  it("bakes the theme color into every for-candidates icon", () => {
    const page = forCandidatesPageSchema.parse(forCandidatesPage);
    const icons = [
      ...page.benefits,
      ...page.opportunities.items,
      ...page.candidateJourney.steps,
      { icon: page.closingCta.icon },
    ].map((item) => readFileSync(join(process.cwd(), "public", item.icon.slice(1)), "utf8"));

    expect(icons.length).toBe(15);
    for (const icon of icons) {
      expect(icon).toContain('stroke="#2563eb"');
      expect(icon).not.toContain("currentColor");
    }
  });
});

describe("blogPageSchema", () => {
  it("validates the blog JSON before it is used", () => {
    expect(blogPageSchema.safeParse(blogPage).success).toBe(true);
  });

  it("references only blog assets present in public", () => {
    const page = blogPageSchema.parse(blogPage);
    const assets = [
      page.hero.image,
      ...(page.seo.ogImage ? [page.seo.ogImage] : []),
      ...page.categories.map((category) => category.icon),
      ...page.articles.map((article) => article.image),
      ...page.sidebar.popularArticles.map((article) => article.image),
      page.sidebar.cta.image,
    ];

    expect(assets.filter((asset) => !existsSync(join(process.cwd(), "public", asset.slice(1)))).length).toBe(0);
  });

  it("bakes the theme color into every blog icon", () => {
    const page = blogPageSchema.parse(blogPage);
    const icons = [
      ...page.categories.map((category) => category.icon),
      "/icons/blog/search.svg",
      "/icons/blog/calendar.svg",
    ].map((icon) => readFileSync(join(process.cwd(), "public", icon.slice(1)), "utf8"));

    expect(icons.length).toBe(6);
    for (const icon of icons) {
      expect(icon).toContain('stroke="#2563eb"');
      expect(icon).not.toContain("currentColor");
    }
  });

  it("omits the newsletter", () => {
    expect("newsletter" in blogPage).toBe(false);
  });
});

describe("blogDetailPageSchema", () => {
  it("validates the blog-detail JSON before it is used", () => {
    expect(blogDetailPageSchema.safeParse(blogDetailPage).success).toBe(true);
  });

  it("references only blog-detail assets present in public", () => {
    const page = blogDetailPageSchema.parse(blogDetailPage);
    const assets = [
      page.hero.image,
      ...(page.seo.ogImage ? [page.seo.ogImage] : []),
      ...page.body.flatMap((block) => (block.type === "callout" ? [block.icon] : [])),
      ...page.sidebar.categories.map((category) => category.icon),
      ...page.sidebar.popularArticles.map((article) => article.image),
      page.sidebar.hiringCta.image,
    ];

    expect(assets.filter((asset) => !existsSync(join(process.cwd(), "public", asset.slice(1)))).length).toBe(0);
  });

  it("bakes the theme color into every blog-detail icon", () => {
    const page = blogDetailPageSchema.parse(blogDetailPage);
    const icons = [
      ...page.body.flatMap((block) => (block.type === "callout" ? [block.icon] : [])),
      ...page.sidebar.categories.map((category) => category.icon),
      "/icons/blog/search.svg",
      "/icons/blog/calendar.svg",
      "/icons/blog/clock.svg",
      "/icons/blog/user.svg",
      "/icons/blog/linkedin.svg",
      "/icons/blog/x-social.svg",
      "/icons/blog/facebook.svg",
      "/icons/blog/link.svg",
    ].map((icon) => readFileSync(join(process.cwd(), "public", icon.slice(1)), "utf8"));

    expect(icons.length).toBe(13);
    for (const icon of icons) {
      expect(icon).toContain('stroke="#2563eb"');
      expect(icon).not.toContain("currentColor");
    }
  });

  it("points every sidebar and navigation link at the blog listing", () => {
    const page = blogDetailPageSchema.parse(blogDetailPage);

    const hrefs = [
      ...page.sidebar.categories.map((category) => category.href),
      ...page.sidebar.popularArticles.map((article) => article.href),
      page.navigation.previous.href,
      page.navigation.next.href,
    ];

    expect(hrefs.filter((href) => href !== "/blog")).toEqual([]);
    expect(page.sidebar.hiringCta.href).toBe("/for-employers");
  });

  it("keeps the generic editorial author", () => {
    const page = blogDetailPageSchema.parse(blogDetailPage);

    expect(page.author.name).toBe("Eterna Solution Editorial Team");
    expect(page.author.avatar).toBeNull();
  });

  it("omits newsletter, tags, and related articles", () => {
    expect("newsletter" in blogDetailPage).toBe(false);
    expect("tags" in blogDetailPage).toBe(false);
    expect("relatedArticles" in blogDetailPage).toBe(false);
  });
});
