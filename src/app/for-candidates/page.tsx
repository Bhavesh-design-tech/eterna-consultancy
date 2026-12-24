import type { Metadata } from "next";
import forCandidatesPage from "@/content/pages/for-candidates.json";
import site from "@/content/site.json";
import { forCandidatesPageSchema } from "@/lib/content-schema";
import { createPageMetadata } from "@/lib/seo";
import { ForCandidatesSections } from "@/components/candidates/for-candidates-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const page = forCandidatesPageSchema.parse(forCandidatesPage);

export const metadata: Metadata = createPageMetadata(page, site.brand.name);

export default function ForCandidatesPage() {
  return (
    <>
      <SiteHeader activeHref="/for-candidates" />
      <main id="main-content">
        <ForCandidatesSections page={page} />
      </main>
      <SiteFooter />
    </>
  );
}
