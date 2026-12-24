import { describe, expect, it } from "vitest";
import homePage from "../content/pages/home.json";
import { pageSchema } from "./content-schema";
import { createPageMetadata } from "./seo";

describe("createPageMetadata", () => {
  it("uses the validated page's SEO fields without duplicating the site name", () => {
    const page = pageSchema.parse(homePage);
    const metadata = createPageMetadata(page, "Eterna Solution");

    expect(metadata.title).toEqual({ absolute: page.seo.title });
    expect(metadata.description).toBe(page.seo.description);
    expect(metadata.openGraph).toMatchObject({
      title: page.seo.ogTitle,
      description: page.seo.ogDescription,
      siteName: "Eterna Solution",
      type: "website",
      url: page.seo.canonical,
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: page.seo.ogTitle,
      description: page.seo.ogDescription,
    });
    expect(metadata.alternates?.canonical).toBe("/");
  });

  it("publishes the supplied social image and does not index a no-index page", () => {
    const page = pageSchema.parse({
      ...homePage,
      seo: { ...homePage.seo, noIndex: true },
    });
    const metadata = createPageMetadata(page, "Eterna Solution");

    expect(metadata.openGraph?.images).toEqual(["/images/og/home-page.webp"]);
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });
});
