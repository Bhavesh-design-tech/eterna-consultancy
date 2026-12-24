import type { Metadata } from "next";
import homePage from "@/content/pages/home.json";
import site from "@/content/site.json";
import { pageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { HomeSections } from "@/components/home/home-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = pageSchema.parse(homePage);

export const metadata: Metadata = createPageMetadata(page, site.brand.name);

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HomeSections sections={page.sections} />
      </main>
      <SiteFooter />
    </>
  );
}
