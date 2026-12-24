import Image from "next/image";
import Link from "next/link";
import site from "../../content/site.json";

function NavigationLinks({ activeHref }: { activeHref: string }) {
  return site.navigation.map((item) => {
    const active = item.href === activeHref;
    return (
      <Link
        key={item.label}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={
          `relative inline-flex min-h-11 items-center rounded-sm px-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--eterna-navy)] after:absolute after:inset-x-1 after:bottom-1 after:h-0.5 after:origin-left after:bg-[var(--eterna-navy)] after:transition-[transform] after:duration-300 after:ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:after:transition-none xl:px-2 xl:text-sm ${
            active
              ? "text-[var(--eterna-navy)] after:scale-x-100"
              : "text-[var(--eterna-ink)] after:scale-x-0 hover:text-[var(--eterna-navy)]"
          }`
        }
      >
        {item.label}
      </Link>
    );
  });
}

export function SiteHeader({ activeHref = "/" }: { activeHref?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--eterna-navy)] bg-white">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${site.brand.name} home`}
          className="inline-flex min-h-11 shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--eterna-navy)]"
        >
          <Image
            src={site.brand.logo}
            alt={site.brand.logoAlt}
            width={160}
            height={36}
            preload
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          <NavigationLinks activeHref={activeHref} />
        </nav>
        <Link
          href={site.hireCta.href}
          className="ml-2 hidden min-h-11 shrink-0 items-center rounded-[var(--eterna-button-radius)] bg-[var(--eterna-navy)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--eterna-blue)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--eterna-navy)] lg:inline-flex"
        >
          {site.hireCta.label}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>

        <details className="group relative lg:hidden">
          <summary
            aria-label="Menu"
            className="flex min-h-11 cursor-pointer list-none items-center rounded-[var(--eterna-button-radius)] px-2 text-[var(--eterna-navy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)] [&::-webkit-details-marker]:hidden"
          >
            <span aria-hidden="true" className="relative block h-5 w-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="absolute inset-0 h-full w-full group-open:hidden">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="absolute inset-0 hidden group-open:block h-full w-full">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </span>
          </summary>
          <nav
            aria-label="Main navigation"
            className="absolute right-0 top-full mt-3 flex w-[min(21rem,calc(100vw-2rem))] flex-col gap-1 rounded-xl border border-[var(--eterna-border)] bg-white p-3 shadow-lg"
          >
            <NavigationLinks activeHref={activeHref} />
            <Link
              href={site.hireCta.href}
              className="mt-1 inline-flex min-h-11 items-center justify-center rounded-[var(--eterna-button-radius)] bg-[var(--eterna-navy)] px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
            >
              {site.hireCta.label}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
