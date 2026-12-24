import type { Metadata } from "next";
import servicesPage from "@/content/pages/services.json";
import site from "@/content/site.json";
import { servicesPageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { ServicesSections } from "@/components/services/services-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = servicesPageSchema.parse(servicesPage);

export const metadata: Metadata = createPageMetadata(page, site.brand.name);

export default function ServicesPage() {
  return (
    <>
      <SiteHeader activeHref="/services" />
      <main id="main-content">
        <ServicesSections page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
