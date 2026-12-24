import type { Metadata } from "next";
import blogDetailPage from "@/content/pages/blog-detail.json";
import site from "@/content/site.json";
import { blogDetailPageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { BlogDetailSections } from "@/components/blog/blog-detail-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = blogDetailPageSchema.parse(blogDetailPage);

const baseMetadata = createPageMetadata(page, site.brand.name);

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    type: "article",
    publishedTime: page.publishedAt,
    modifiedTime: page.updatedAt,
  },
};

export default function BlogDetailPage() {
  return (
    <>
      <SiteHeader activeHref="/blog" />
      <main id="main-content">
        <BlogDetailSections page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
