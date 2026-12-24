import type { Metadata } from "next";
import aboutPage from "@/content/pages/about.json";
import site from "@/content/site.json";
import { aboutPageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { AboutSections } from "@/components/about/about-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = aboutPageSchema.parse(aboutPage);

export const metadata: Metadata = createPageMetadata(page, site.brand.name);

export default function AboutPage() {
  return (
    <>
      <SiteHeader activeHref="/about" />
      <main id="main-content">
        <AboutSections page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
