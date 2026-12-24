import type { Metadata } from "next";
import blogPage from "@/content/pages/blog.json";
import site from "@/content/site.json";
import { blogPageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { BlogSections } from "@/components/blog/blog-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = blogPageSchema.parse(blogPage);

export const metadata: Metadata = createPageMetadata(page, site.brand.name);

export default function BlogPage() {
  return (
    <>
      <SiteHeader activeHref="/blog" />
      <main id="main-content">
        <BlogSections page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
