import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

describe("site shell", () => {
  it("exposes labeled desktop and mobile navigation with working homepage anchors", () => {
    const markup = renderToStaticMarkup(<SiteHeader />);

    expect(markup).toContain('aria-label="Main navigation"');
    expect(markup).toContain('href="/services"');
    expect(markup).toContain('href="/for-employers"');
    expect(markup).toContain('href="/#contact"');
    expect(markup).not.toContain('href="/#candidates"');
    expect(markup).not.toContain('href="/#employers"');
    expect(markup).toContain("<details");
  });

  it("marks the current page in navigation", () => {
    const markup = renderToStaticMarkup(<SiteHeader activeHref="/about" />);

    expect(markup).toMatch(/aria-current="page"[^>]*href="\/about"/);
    expect(markup.match(/aria-current="page"/g)?.length).toBe(2);
  });

  it("matches the compact header reference without a separate Contact nav item", () => {
    const markup = renderToStaticMarkup(<SiteHeader activeHref="/about" />);

    expect(markup).toContain("min-h-16");
    expect(markup).not.toMatch(/>Contact<\/a>/);
    expect(markup).toContain(">Hire Talent<span");
    expect(markup).toMatch(/aria-hidden="true"[^>]*>→<\/span>/);
  });

  it("transitions the active desktop indicator and uses the approved Hire Talent CTA", () => {
    const markup = renderToStaticMarkup(<SiteHeader activeHref="/about" />);

    expect(markup).toMatch(/<nav aria-label="Main navigation" class="[^"]*flex-1[^"]*justify-center/);
    expect(markup).toMatch(/<\/nav><a[^>]+href="\/#contact"/);
    expect(markup).toContain("after:transition-[transform]");
    expect(markup).toContain("motion-reduce:after:transition-none");
    // Desktop header and mobile menu each ship their own navy Hire Talent CTA.
    expect(markup.match(/class="[^"]*bg-\[var\(--eterna-navy\)\][^"]*text-white[^>]*>Hire Talent/g)?.length).toBe(2);
  });

  it("swaps the mobile menu icon between hamburger and X when open", () => {
    const markup = renderToStaticMarkup(<SiteHeader />);

    expect(markup).toContain("group-open:hidden");
    expect(markup).toContain("hidden group-open:block");
    expect(markup).toContain('d="M4 7h16M4 12h16M4 17h16"');
    expect(markup).toContain('d="M6 6l12 12M18 6L6 18"');
  });

  it("renders the mobile menu as a borderless icon in the footer navy", () => {
    const markup = renderToStaticMarkup(<SiteHeader />);

    // Icon-only: no "Menu" label and no border box, but it keeps an accessible name.
    expect(markup).toContain('<summary aria-label="Menu"');
    expect(markup).not.toMatch(/<summary[^>]*border/);
    expect(markup).toMatch(/<summary[^>]*text-\[var\(--eterna-navy\)\]/);
    expect(markup).not.toContain("eterna-royal");
  });

  it("uses supplied branding and does not invent social details", () => {
    const markup = renderToStaticMarkup(<SiteFooter />);

    expect(markup).toContain("Eterna Solution");
    expect(markup).toContain("A US-focused IT recruitment and staffing partner, connecting businesses with top technology talent.");
    expect(markup).toContain("© 2026 Eterna Solution. All Rights Reserved.");
    expect(markup).not.toContain("facebook.com");
    expect(markup).not.toContain("@example.com");
  });

  it("uses the shared navy footer with four columns and the reference legal labels", () => {
    const markup = renderToStaticMarkup(<SiteFooter />);

    expect(markup).toContain("bg-[var(--eterna-navy)] text-white");
    expect(markup).toContain("/logo/logo-white.svg");
    expect(markup).toContain("md:grid-cols-[1.25fr_1fr_1fr_1fr]");
    expect(markup).toContain("Quick Links");
    expect(markup).toContain("For Employers");
    expect(markup).toContain("For Candidates");
    expect(markup).toContain("Privacy Policy");
    expect(markup).toContain("Terms &amp; Conditions");
    expect(markup).toContain("Cookie Policy");
    expect(markup).toContain("Payment &amp; Refund");
    expect(markup).not.toContain("Privacy and legal pages will be published before launch.");
    expect(markup).not.toContain("facebook.com");
  });
});
