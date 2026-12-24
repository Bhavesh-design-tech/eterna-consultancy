import Image from "next/image";
import Link from "next/link";
import type { ForCandidatesPageContent } from "@/lib/content-schema";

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

function CandidatesHero({ hero }: { hero: ForCandidatesPageContent["hero"] }) {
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
              <li aria-current="page">For Candidates</li>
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

function BenefitsStrip({ items }: { items: ForCandidatesPageContent["benefits"] }) {
  return (
    <section className="bg-white">
      <ul className="mx-auto grid max-w-7xl gap-y-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-[var(--eterna-border)] lg:py-12">
        {items.map((item) => (
          <li key={item.title} className="flex flex-col px-2 lg:px-8">
            <Icon src={item.icon} size={32} />
            <h2 className="mt-3 text-base font-semibold text-[var(--eterna-navy)]">{item.title}</h2>
            <p className="mt-1 text-sm leading-6 text-[var(--eterna-muted)]">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Opportunities({ section }: { section: ForCandidatesPageContent["opportunities"] }) {
  return (
    <section className="bg-[var(--eterna-bg)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <Eyebrow label={section.eyebrow} />
        <div className="mx-auto mt-4 max-w-3xl text-center">
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-[var(--eterna-navy)] sm:text-4xl">
            {section.heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-[var(--eterna-muted-on-bg)]">{section.description}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {section.items.map((item) => (
            <article
              key={item.title}
              className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-[var(--eterna-card-radius)] bg-[var(--eterna-navy)] p-5"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 20vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[var(--eterna-navy)]/95 via-[var(--eterna-navy)]/40 to-transparent"
              />
              <div className="relative flex items-end justify-between gap-3">
                <div>
                  <Icon src={item.icon} size={26} className="brightness-0 invert" />
                  <h3 className="mt-2 text-base font-semibold leading-5 text-white">{item.title}</h3>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white"
                >
                  <Icon src="/icons/candidates/arrow-right.svg" size={18} />
                </span>
              </div>
              <span className="relative mt-3 self-start rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/85">
                Coming soon
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CandidateJourney({ section }: { section: ForCandidatesPageContent["candidateJourney"] }) {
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
        <ol className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 lg:gap-x-10">
          {section.steps.map((step, index) => (
            <li key={step.title} className="relative flex flex-col items-center text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f1fd]">
                <Icon src={step.icon} size={32} />
              </span>
              <h3 className="mt-4 max-w-[11rem] text-base font-semibold leading-6 text-[var(--eterna-navy)]">
                {step.title}
              </h3>
              {index < section.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[calc(100%+1.25rem)] top-7 hidden -translate-x-1/2 text-lg font-semibold text-[var(--eterna-blue)] lg:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhyJoin({ section }: { section: ForCandidatesPageContent["whyJoin"] }) {
  return (
    <section className="bg-[var(--eterna-bg)]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-12 lg:py-20">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white">
          <Image
            src={section.image}
            alt={section.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[var(--eterna-navy)] sm:text-4xl">
            {section.heading}
          </h2>
          <ul className="mt-7 space-y-4 border-l-2 border-[var(--eterna-blue)] pl-5">
            {section.points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <Icon src="/icons/candidates/check-circle.svg" size={22} />
                <span className="text-sm leading-6 text-[var(--eterna-ink)] sm:text-base">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ClosingCta({ section }: { section: ForCandidatesPageContent["closingCta"] }) {
  return (
    <section className="bg-white px-5 pb-16 sm:px-8 lg:pb-20">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(105deg,var(--eterna-navy)_55%,var(--eterna-blue)_100%)] px-7 py-9 text-white md:flex-row md:items-center md:justify-between md:px-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 bottom-0 hidden h-40 w-72 opacity-25 [background-image:radial-gradient(circle,white_1.5px,transparent_1.5px)] [background-size:12px_12px] md:block"
        />
        <div className="relative flex items-center gap-5">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/40">
            <Icon src={section.icon} size={30} className="brightness-0 invert" />
          </span>
          <span aria-hidden="true" className="hidden h-14 w-px bg-white/25 md:block" />
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/85 sm:text-base">{section.description}</p>
          </div>
        </div>
        <div className="relative shrink-0">
          <ActionLink href={section.cta.href} variant="light">
            {section.cta.label}
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

export function ForCandidatesSections({ page }: { page: ForCandidatesPageContent }) {
  return (
    <>
      <CandidatesHero hero={page.hero} />
      <BenefitsStrip items={page.benefits} />
      <Opportunities section={page.opportunities} />
      <CandidateJourney section={page.candidateJourney} />
      <WhyJoin section={page.whyJoin} />
      <ClosingCta section={page.closingCta} />
    </>
  );
}
