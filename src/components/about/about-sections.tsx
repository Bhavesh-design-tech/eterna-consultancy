import Image from "next/image";
import Link from "next/link";
import type { AboutPageContent } from "@/lib/content-schema";

type AboutSection = AboutPageContent["sections"][number];

function AboutButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--eterna-button-radius)] bg-[var(--eterna-royal)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--eterna-blue)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
    >
      {children}
    </Link>
  );
}

function AboutHero({ hero }: { hero: AboutPageContent["hero"] }) {
  return (
    <section id="top" className="relative overflow-hidden bg-[var(--eterna-navy)] text-white">
      <div className="absolute inset-y-0 right-0 w-full md:w-[56%]">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,var(--eterna-navy)_0%,var(--eterna-navy)_45%,rgba(16,36,59,0)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--eterna-navy)]/70 md:hidden" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
          {hero.eyebrow}
          <span aria-hidden="true" className="h-px w-14 bg-white/50" />
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-5xl">
          {hero.heading}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-white/85 sm:text-lg">{hero.body}</p>
      </div>
    </section>
  );
}

function AboutSection({ section }: { section: AboutSection }) {
  switch (section.type) {
    case "split":
      return (
        <section id={section.id} className="scroll-mt-24 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-12 md:py-16">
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
              {section.eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--eterna-blue)]">
                  {section.eyebrow}
                </p>
              )}
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[var(--eterna-navy)] sm:text-4xl">
                {section.heading}
              </h2>
              <p className="mt-4 text-base leading-7 text-[var(--eterna-muted)]">{section.body}</p>
            </div>
          </div>
        </section>
      );

    case "mission-vision":
      return (
        <section id={section.id} className="scroll-mt-24 bg-white pb-4">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-2">
            {section.items.map((item) => (
              <article
                key={item.title}
                className="flex gap-4 rounded-xl border border-[var(--eterna-border)] bg-[var(--eterna-bg)] p-6 sm:p-7"
              >
                <Image src={item.icon} alt="" aria-hidden="true" width={40} height={40} className="shrink-0 self-start" />
                <div>
                  <h3 className="text-lg font-semibold text-[var(--eterna-navy)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--eterna-muted-on-bg)]">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      );

    case "values":
      return (
        <section id={section.id} className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-14">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[var(--eterna-navy)] sm:text-4xl">
                {section.heading}
              </h2>
              <span aria-hidden="true" className="hidden h-px w-20 bg-[var(--eterna-border)] sm:block" />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {section.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-[var(--eterna-border)] bg-white p-6 text-center shadow-sm"
                >
                  {/* Unoptimized: the lossy WebP re-encode shifts #1557A6, and these are tiny icon files. */}
                  <Image
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    className="mx-auto"
                    unoptimized
                  />
                  <h3 className="mt-4 text-lg font-semibold text-[var(--eterna-navy)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--eterna-muted)]">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    case "split-checklist":
      return (
        <section id={section.id} className="scroll-mt-24 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-12 md:py-16">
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
              <p className="mt-3 text-base leading-7 text-[var(--eterna-muted)]">{section.body}</p>
              <ul className="mt-6 space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Image
                      src="/icons/about/check.svg"
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="mt-1 shrink-0"
                    />
                    <span className="text-sm leading-6 text-[var(--eterna-navy)] sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      );

    case "cta":
      return (
        <section id={section.id} className="scroll-mt-24 bg-white px-5 pb-16 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-xl bg-[var(--eterna-navy)] px-7 py-8 text-white md:flex-row md:items-center md:justify-between md:px-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
              <p className="mt-2 text-sm leading-6 text-white/85 sm:text-base">{section.body}</p>
            </div>
            <div className="shrink-0">
              <AboutButton href={section.href}>
                {section.button}
                <Image src="/icons/about/arrow-right.svg" alt="" aria-hidden="true" width={16} height={16} />
              </AboutButton>
            </div>
          </div>
        </section>
      );
  }
}

export function AboutSections({ page }: { page: AboutPageContent }) {
  return (
    <>
      <AboutHero hero={page.hero} />
      {page.sections.map((section) => (
        <AboutSection key={section.id} section={section} />
      ))}
    </>
  );
}
