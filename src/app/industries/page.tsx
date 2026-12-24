import type { Metadata } from "next";
import industriesPage from "@/content/pages/industries.json";
import site from "@/content/site.json";
import { industriesPageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { IndustriesSections } from "@/components/industries/industries-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = industriesPageSchema.parse(industriesPage);

export const metadata: Metadata = createPageMetadata(page, site.brand.name);

export default function IndustriesPage() {
  return (
    <>
      <SiteHeader activeHref="/industries" />
      <main id="main-content">
        <IndustriesSections page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
