import Image from "next/image";
import Link from "next/link";
import site from "../../content/site.json";

function FooterLinks({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="inline-flex min-h-11 items-center rounded-sm text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:min-h-6"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[var(--eterna-navy)] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 md:grid-cols-[1.25fr_1fr_1fr_1fr] md:gap-0">
        <div className="max-w-sm md:pr-8">
          <Link
            href="/"
            aria-label={`${site.brand.name} home`}
            className="inline-flex min-h-11 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Image
              src="/logo/logo-white.svg"
              alt={site.brand.logoAlt}
              width={150}
              height={34}
            />
          </Link>
          <p className="mt-3 text-sm leading-5 text-white/85">
            {site.footer.introduction}
          </p>
        </div>

        <div className="md:border-l md:border-white/30 md:pl-8">
          <h2 className="text-sm font-semibold">Quick Links</h2>
          <FooterLinks items={site.footer.quickLinks} />
        </div>
        <div className="md:border-l md:border-white/30 md:pl-8">
          <h2 className="text-sm font-semibold">For Employers</h2>
          <FooterLinks items={site.footer.employerLinks} />
        </div>
        <div className="md:border-l md:border-white/30 md:pl-8">
          <h2 className="text-sm font-semibold">For Candidates</h2>
          <FooterLinks items={site.footer.candidateLinks} />
        </div>
      </div>
      <div className="border-t border-white/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 text-xs text-white/85 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Eterna Solution. All Rights Reserved.</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-2" aria-label="Legal information">
            {site.footer.legalLabels.map((label) => (
              <li key={label} className="flex items-center gap-3">
                {label}
                {label !== site.footer.legalLabels.at(-1) && <span aria-hidden="true">|</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
