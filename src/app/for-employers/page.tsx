import type { Metadata } from "next";
import forEmployersPage from "@/content/pages/for-employers.json";
import site from "@/content/site.json";
import { forEmployersPageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { ForEmployersSections } from "@/components/employers/for-employers-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = forEmployersPageSchema.parse(forEmployersPage);

export const metadata: Metadata = createPageMetadata(page, site.brand.name);

export default function ForEmployersPage() {
  return (
    <>
      <SiteHeader activeHref="/for-employers" />
      <main id="main-content">
        <ForEmployersSections page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
