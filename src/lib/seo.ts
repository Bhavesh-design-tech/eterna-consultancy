import type { Metadata } from "next";
import type { PageContent } from "./content-schema";

export function createPageMetadata(page: { seo: PageContent["seo"] }, siteName: string): Metadata {
  const title = page.seo.ogTitle ?? page.seo.title;
  const description = page.seo.ogDescription ?? page.seo.description;
  const images = page.seo.ogImage ? [page.seo.ogImage] : undefined;

  return {
    title: { absolute: page.seo.title },
    description: page.seo.description,
    alternates: {
      canonical: page.seo.canonical,
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName,
      url: page.seo.canonical,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: page.seo.twitterCard,
      title,
      description,
      ...(images ? { images } : {}),
    },
    robots: {
      index: !page.seo.noIndex,
      follow: !page.seo.noIndex,
    },
  };
}
