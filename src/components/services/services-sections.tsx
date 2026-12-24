import Image from "next/image";
import Link from "next/link";
import type { ServicesPageContent } from "@/lib/content-schema";

type ServicesSection = ServicesPageContent["sections"][number];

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

function ServicesEyebrow({ label }: { label: string }) {
  return (
    <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--eterna-blue)]">
      <span aria-hidden="true" className="h-px w-10 bg-[var(--eterna-blue)]" />
      {label}
      <span aria-hidden="true" className="h-px w-10 bg-[var(--eterna-blue)]" />
    </p>
  );
}

function ServicesHeading({
  heading,
  description,
}: {
  heading: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-[var(--eterna-navy)] sm:text-4xl">
        {heading}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-7 text-[var(--eterna-muted-on-bg)]">{description}</p>
      )}
    </div>
  );
}

function ServicesHero({ hero }: { hero: ServicesPageContent["hero"] }) {
  return (
    <section
      id="top"
      className="scroll-mt-24 overflow-hidden bg-gradient-to-b from-[var(--eterna-bg)] via-[var(--eterna-bg)] to-white"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 sm:px-8 md:pb-14 lg:grid-cols-[1.04fr_1fr] lg:gap-12 lg:pr-0 lg:pb-0">
        <div className="max-w-xl pt-10 md:pt-14 lg:pt-16 lg:pb-16">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--eterna-blue)]">
            {hero.eyebrow}
            <span aria-hidden="true" className="h-px w-14 bg-[var(--eterna-royal)]" />
          </p>
          <h1 className="mt-4 text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--eterna-navy)] sm:text-5xl lg:text-[3.4rem]">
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

function ServiceStrip({ section }: { section: Extract<ServicesSection, { type: "service-strip" }> }) {
  return (
    <section aria-label="Service quick links" className="border-y border-[var(--eterna-border)] bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-1 px-5 py-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:px-8">
        {section.items.map((item) => (
          <li key={item.label} className="lg:border-r lg:border-[var(--eterna-border)] lg:last:border-r-0">
            <Link
              href={item.href}
              className="flex min-h-11 items-center justify-center gap-2 rounded-sm px-3 py-2 text-sm font-semibold text-[var(--eterna-navy)] transition-colors hover:text-[var(--eterna-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
            >
              <Icon src={item.icon} size={22} />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServiceGrid({ section }: { section: Extract<ServicesSection, { type: "service-grid" }> }) {
  return (
    <section id="services" className="scroll-mt-24 bg-[var(--eterna-bg)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <ServicesEyebrow label={section.eyebrow} />
        <div className="mt-4">
          <ServicesHeading heading={section.heading} description={section.description} />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          {section.items.map((item, index) => (
            <article
              key={item.id}
              id={item.id}
              className={`scroll-mt-24 overflow-hidden rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white shadow-sm ${
                index < 3 ? "xl:col-span-2" : "xl:col-span-3"
              }`}
            >
              <div className="relative aspect-[16/9] bg-[var(--eterna-bg)]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-5 z-10 flex h-14 w-14 translate-y-1/2 items-center justify-center rounded-full border border-[var(--eterna-border)] bg-white shadow-sm"
                >
                  <Icon src={item.icon} size={26} />
                </span>
              </div>
              <div className="px-5 pb-5 pt-6">
                <h3 className="pl-[4.5rem] text-lg font-semibold leading-6 text-[var(--eterna-navy)]">
                  {item.title}
                </h3>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <p className="text-sm leading-6 text-[var(--eterna-muted)]">{item.description}</p>
                  <Link
                    href={item.href}
                    aria-label={`Get in touch about ${item.title}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full bg-[var(--eterna-blue)] transition-colors hover:bg-[var(--eterna-navy)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--eterna-navy)]"
                  >
                    <Image
                      src="/icons/services/arrow-right.svg"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="brightness-0 invert"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSteps({ section }: { section: Extract<ServicesSection, { type: "process" }> }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <ServicesEyebrow label={section.eyebrow} />
        <div className="mt-4">
          <ServicesHeading heading={section.heading} />
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 lg:gap-x-10">
          {section.items.map((step, index) => (
            <li key={step.title} className="relative flex flex-col items-center text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--eterna-bg)]">
                <Icon src={step.icon} size={32} />
              </span>
              <h3 className="mt-4 max-w-[11rem] text-base font-semibold leading-6 text-[var(--eterna-navy)]">
                {step.title}
              </h3>
              {index < section.items.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[calc(100%+1.25rem)] top-7 hidden -translate-x-1/2 text-sm text-[var(--eterna-blue)] lg:block"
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

function WhyChoose({ section }: { section: Extract<ServicesSection, { type: "why-choose" }> }) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-12 lg:py-20">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[var(--eterna-bg)]">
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
            {section.items.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Icon src="/icons/services/check-circle.svg" size={22} />
                <span className="text-sm leading-6 text-[var(--eterna-ink)] sm:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ClosingCta({ section }: { section: Extract<ServicesSection, { type: "closing-cta" }> }) {
  return (
    <section className="bg-white px-5 pb-16 sm:px-8 lg:pb-20">
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 overflow-hidden rounded-2xl bg-[linear-gradient(105deg,var(--eterna-navy)_55%,var(--eterna-blue)_100%)] px-7 py-9 text-white md:flex-row md:items-center md:justify-between md:px-10">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 -right-10 hidden w-44 rotate-[16deg] bg-white/5 md:block"
        />
        <div className="relative flex items-center gap-5">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/40">
            {/* The supplied handshake is blue; white keeps it legible on the navy banner. */}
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

function ServicesSection({ section }: { section: ServicesSection }) {
  switch (section.type) {
    case "service-strip":
      return <ServiceStrip section={section} />;
    case "service-grid":
      return <ServiceGrid section={section} />;
    case "process":
      return <ProcessSteps section={section} />;
    case "why-choose":
      return <WhyChoose section={section} />;
    case "closing-cta":
      return <ClosingCta section={section} />;
  }
}

export function ServicesSections({ page }: { page: ServicesPageContent }) {
  return (
    <>
      <ServicesHero hero={page.hero} />
      {page.sections.map((section, index) => (
        <ServicesSection key={`${section.type}-${index}`} section={section} />
      ))}
    </>
  );
}
