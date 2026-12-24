import Image from "next/image";
import Link from "next/link";
import type { IndustriesPageContent } from "@/lib/content-schema";

function Icon({ src, size = 28, className = "" }: { src: string; size?: number; className?: string }) {
  // Unoptimized: keeps the SVG's exact stroke color (the optimizer re-encodes and shifts it).
  return (
    <Image src={src} alt="" aria-hidden="true" width={size} height={size} unoptimized className={className} />
  );
}

function ActionLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
}) {
  return (
    <Link
      href={href}
      className={
        variant === "light"
          ? "inline-flex min-h-11 items-center justify-center rounded-[var(--eterna-button-radius)] bg-white px-5 text-sm font-semibold text-[var(--eterna-navy)] transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          : variant === "secondary"
            ? "inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--eterna-button-radius)] border border-[var(--eterna-navy)] bg-white px-5 text-sm font-semibold text-[var(--eterna-navy)] transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--eterna-navy)]"
            : "inline-flex min-h-11 items-center justify-center rounded-[var(--eterna-button-radius)] bg-[var(--eterna-navy)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--eterna-blue)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--eterna-navy)]"
      }
    >
      {children}
    </Link>
  );
}

function Eyebrow({ label }: { label: string }) {
  return (
    <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--eterna-blue)]">
      <span aria-hidden="true" className="h-px w-10 bg-[var(--eterna-royal)]" />
      {label}
      <span aria-hidden="true" className="h-px w-10 bg-[var(--eterna-royal)]" />
    </p>
  );
}

function IndustriesHero({ hero }: { hero: IndustriesPageContent["hero"] }) {
  return (
    <section id="top" className="scroll-mt-24 overflow-hidden bg-[var(--eterna-bg)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 sm:px-8 md:pb-14 lg:grid-cols-[1.04fr_1fr] lg:gap-12 lg:pr-0 lg:pb-0">
        <div className="max-w-xl pt-8 md:pt-12 lg:pt-14 lg:pb-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm font-semibold text-[var(--eterna-navy)]">
              <li>
                <Link
                  href="/"
                  aria-label="Home"
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e8f1fd] text-[var(--eterna-blue)] transition-colors hover:bg-[var(--eterna-royal)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 10.5 12 3l9 7.5" />
                    <path d="M5 9.5V21h14V9.5" />
                  </svg>
                </Link>
              </li>
              <li aria-hidden="true" className="text-[var(--eterna-muted)]">
                ›
              </li>
              <li aria-current="page">Industries</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--eterna-navy)] sm:text-5xl lg:text-[3.4rem]">
            {hero.heading}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[var(--eterna-muted)] sm:text-lg">
            {hero.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ActionLink href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </ActionLink>
            <ActionLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ActionLink>
          </div>
        </div>
        <div className="relative aspect-[1.35] rounded-xl bg-white md:aspect-[1.42] lg:aspect-auto lg:self-stretch lg:rounded-none">
          <span
            aria-hidden="true"
            className="absolute inset-0 hidden bg-[var(--eterna-royal)] lg:block lg:[clip-path:polygon(0_0,16%_0,0_100%)]"
          />
          <div className="absolute inset-0 overflow-hidden rounded-xl lg:rounded-none lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryGrid({ section }: { section: IndustriesPageContent["industries"] }) {
  return (
    <section id="industries" className="scroll-mt-24 bg-[var(--eterna-bg)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <Eyebrow label={section.eyebrow} />
        <div className="mx-auto mt-4 max-w-3xl text-center">
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-[var(--eterna-navy)] sm:text-4xl">
            {section.heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-[var(--eterna-muted-on-bg)]">{section.description}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {section.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-6 shadow-sm"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#e8f1fd]">
                <Icon src={item.icon} size={28} />
              </span>
              <h3 className="mt-4 text-lg font-semibold leading-6 text-[var(--eterna-navy)]">{item.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-6 text-[var(--eterna-muted)]">{item.description}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="rounded-full border border-[var(--eterna-border)] bg-[var(--eterna-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--eterna-muted)]">
                  Coming soon
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--eterna-border)] bg-white"
                >
                  <Icon src="/icons/industries/arrow-right.svg" size={18} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MoreIndustriesBanner({ section }: { section: IndustriesPageContent["moreBanner"] }) {
  return (
    <section className="bg-white px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-[linear-gradient(105deg,var(--eterna-navy)_35%,var(--eterna-blue)_100%)] md:grid-cols-2">
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[280px] md:[clip-path:polygon(0_0,100%_0,92%_100%,0_100%)]">
          <Image
            src={section.image}
            alt={section.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative px-7 pb-9 pt-2 md:py-12 md:pl-4 md:pr-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 bottom-0 hidden h-44 w-72 opacity-25 [background-image:radial-gradient(circle,white_1.5px,transparent_1.5px)] [background-size:12px_12px] md:block"
          />
          <h2 className="relative text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            {section.title}
          </h2>
          <p className="relative mt-3 max-w-md text-base leading-7 text-white/85">{section.description}</p>
          <div className="relative mt-6">
            <ActionLink href={section.cta.href} variant="light">
              {section.cta.label}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits({ section }: { section: IndustriesPageContent["benefits"] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <Eyebrow label={section.eyebrow} />
        <div className="mx-auto mt-4 max-w-3xl text-center">
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-[var(--eterna-navy)] sm:text-4xl">
            {section.heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-[var(--eterna-muted-on-bg)]">{section.description}</p>
        </div>
        <ul className="mt-12 grid divide-y divide-[var(--eterna-border)] md:grid-cols-4 md:divide-x md:divide-y-0">
          {section.items.map((item) => (
            <li key={item.title} className="flex flex-col items-center px-6 py-8 text-center md:py-0">
              <Icon src={item.icon} size={36} />
              <h3 className="mt-4 text-lg font-semibold text-[var(--eterna-navy)]">{item.title}</h3>
              <p className="mt-2 max-w-[15rem] text-sm leading-6 text-[var(--eterna-muted)]">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ClosingCta({ section }: { section: IndustriesPageContent["closingCta"] }) {
  return (
    <section className="bg-white px-5 pb-16 sm:px-8 lg:pb-20">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(105deg,var(--eterna-navy)_45%,var(--eterna-blue)_100%)] px-7 py-9 text-white md:flex-row md:items-center md:px-10">
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-white/85 sm:text-base">{section.description}</p>
        </div>
        <div className="relative z-10 shrink-0 md:ml-auto md:mr-[26%]">
          <ActionLink href={section.cta.href} variant="light">
            {section.cta.label}
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </ActionLink>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] md:block [mask-image:linear-gradient(to_right,transparent,black_45%)]">
          <Image
            src={section.image}
            alt={section.imageAlt}
            fill
            sizes="38vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function IndustriesSections({ page }: { page: IndustriesPageContent }) {
  return (
    <>
      <IndustriesHero hero={page.hero} />
      <IndustryGrid section={page.industries} />
      <MoreIndustriesBanner section={page.moreBanner} />
      <Benefits section={page.benefits} />
      <ClosingCta section={page.closingCta} />
    </>
  );
}
