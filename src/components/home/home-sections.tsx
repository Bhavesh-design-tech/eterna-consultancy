import Image from "next/image";
import Link from "next/link";
import blogPage from "../../content/pages/blog.json";
import type { PageContent } from "@/lib/content-schema";
import { blogPageSchema } from "../../lib/content-schema";
import { ArticleCard } from "../blog/blog-sections";

type HomeSection = PageContent["sections"][number];

const blogArticles = blogPageSchema.parse(blogPage).articles.slice(0, 3);

function Icon({ src }: { src?: string }) {
  if (!src) return null;
  // Unoptimized: the lossy WebP re-encode shifts #10243b, and these are tiny icon files.
  return <Image src={src} alt="" aria-hidden="true" width={28} height={28} unoptimized />;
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
            ? "inline-flex min-h-11 items-center justify-center rounded-[var(--eterna-button-radius)] border border-[var(--eterna-navy)] px-5 text-sm font-semibold text-[var(--eterna-navy)] transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--eterna-navy)]"
            : "inline-flex min-h-11 items-center justify-center rounded-[var(--eterna-button-radius)] bg-[var(--eterna-navy)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--eterna-blue)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--eterna-navy)]"
      }
    >
      {children}
    </Link>
  );
}

function SectionHeading({
  heading,
  description,
  light = false,
  mutedOnBackground = false,
  centered = false,
}: {
  heading: string;
  description?: string;
  light?: boolean;
  mutedOnBackground?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""} ${light ? "text-white" : "text-[var(--eterna-navy)]"}`}>
      <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">
        {heading}
      </h2>
      {description && (
        <p className={`mt-3 text-base leading-7 ${light ? "text-white/80" : mutedOnBackground ? "text-[var(--eterna-muted-on-bg)]" : "text-[var(--eterna-muted)]"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

function HomeSection({ section }: { section: HomeSection }) {
  switch (section.type) {
    case "hero":
      return (
        <section id="top" className="scroll-mt-24 overflow-hidden bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 sm:px-8 md:pb-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:pr-0 lg:pb-0">
            <div className="max-w-xl pt-10 md:pt-14 lg:pt-16 lg:pb-16">
              {section.eyebrow && (
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--eterna-blue)]">
                  {section.eyebrow}
                  <span aria-hidden="true" className="h-px w-14 bg-[var(--eterna-royal)]" />
                </p>
              )}
              <h1 className="mt-4 text-[2.55rem] font-semibold leading-[1.08] tracking-[-0.04em] text-[var(--eterna-navy)] sm:text-5xl lg:text-[3.6rem]">
                {section.heading}
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-[var(--eterna-muted)] sm:text-lg">
                {section.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ActionLink href={section.primaryCta.href}>
                  {section.primaryCta.label}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </ActionLink>
                <ActionLink href={section.secondaryCta.href} variant="secondary">
                  {section.secondaryCta.label}
                </ActionLink>
              </div>
            </div>
            {section.image && (
              <div className="relative aspect-[1.35] rounded-xl bg-[var(--eterna-bg)] md:aspect-[1.42] lg:aspect-auto lg:self-stretch lg:rounded-none">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 hidden bg-[var(--eterna-royal)] lg:block lg:[clip-path:polygon(0_0,16%_0,0_100%)]"
                />
                <div className="absolute inset-0 overflow-hidden rounded-xl lg:rounded-none lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
                  <Image
                    src={section.image}
                    alt={section.imageAlt ?? ""}
                    fill
                    preload
                    sizes="(max-width: 1023px) 100vw, 54vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      );

    case "trust-strip":
      return (
        <section aria-label="Eterna Solution focus" className="border-y border-[var(--eterna-border)] bg-white">
          <ul className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[var(--eterna-border)] px-5 sm:px-8 md:grid-cols-4 md:divide-y-0">
            {section.items.map((item) => (
              <li key={item.label} className="flex min-h-20 items-center gap-3 px-3 py-4 sm:px-5">
                <Icon src={item.icon} />
                <div>
                  <span className="block text-lg font-bold leading-6 text-[var(--eterna-ink)]">{item.value}</span>
                  <span className="block text-sm leading-5 text-[var(--eterna-muted)]">{item.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      );

    case "solutions":
      return (
        <section id="solutions" className="scroll-mt-24 bg-[var(--eterna-bg)]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <SectionHeading heading={section.heading} description={section.description} mutedOnBackground centered />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {section.items.map((item) => (
                <article key={item.title} className="min-h-52 rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-6 shadow-sm">
                  <Icon src={item.icon} />
                  <h3 className="mt-5 text-lg font-semibold text-[var(--eterna-navy)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--eterna-muted)]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    case "featured-banner":
      return (
        <section className="bg-white px-5 py-8 sm:px-8">
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-xl bg-[var(--eterna-navy)] text-white md:grid-cols-[0.9fr_1.1fr]">
            {section.image && (
              <div className="relative min-h-48 sm:min-h-56 md:min-h-64">
                <Image
                  src={section.image}
                  alt={section.imageAlt ?? ""}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-col justify-center gap-5 px-7 py-9 sm:px-10">
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
                <p className="mt-3 text-sm leading-6 text-white/80 sm:text-base">{section.description}</p>
              </div>
              <div>
                <ActionLink href={section.cta.href} variant="light">
                  {section.cta.label}
                </ActionLink>
              </div>
            </div>
          </div>
        </section>
      );

    case "industry-focus":
      return (
        <section id="industries" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <SectionHeading heading={section.heading} description={section.description} centered />
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {section.items.map((item) => (
                <article
                  key={item.title}
                  className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white px-4 py-6 text-center shadow-sm"
                >
                  <Icon src={item.icon} />
                  <h3 className="text-sm font-semibold text-[var(--eterna-navy)]">{item.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    case "why-eterna":
      return (
        <section id="why-eterna" className="scroll-mt-24 bg-[var(--eterna-bg)]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <SectionHeading heading={section.heading} description={section.description} mutedOnBackground centered />
            <ul className="mx-auto mt-8 max-w-3xl divide-y divide-[var(--eterna-border)] border-y border-[var(--eterna-border)]">
              {section.items.map((item) => (
                <li key={item} className="flex items-center gap-4 py-5">
                  <Icon src="/icons/home/check.svg" />
                  <span className="font-medium text-[var(--eterna-navy)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "recruitment-process":
      return (
        <section id="process" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <SectionHeading heading={section.heading} description={section.description} mutedOnBackground />
            <ol className="mt-10 grid gap-0 border-t border-[var(--eterna-border)] sm:grid-cols-2 lg:grid-cols-5">
              {section.steps.map((step, index) => (
                <li key={step.title} className="border-b border-[var(--eterna-border)] py-6 pr-6 sm:border-r sm:pl-5 sm:first:pl-0 lg:border-b-0">
                  <span className="text-sm font-semibold tabular-nums text-[var(--eterna-blue)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-[var(--eterna-navy)]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--eterna-muted)]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "blog-preview":
      return (
        <section id="blog" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <SectionHeading heading={section.heading} description={section.description} />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {blogArticles.map((article) => (
                <ArticleCard key={article.href} article={article} />
              ))}
            </div>
            <div className="mt-8 flex justify-center border-t border-[var(--eterna-border)] pt-6">
              <ActionLink href={section.cta.href} variant="secondary">
                {section.cta.label}
              </ActionLink>
            </div>
          </div>
        </section>
      );

    case "testimonial":
      return (
        <section className="bg-white px-5 py-14 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-start gap-5 border-y border-[var(--eterna-border)] py-7">
              {section.portrait ? (
                <Image
                  src={section.portrait}
                  alt=""
                  aria-hidden="true"
                  width={72}
                  height={72}
                  className="hidden h-20 w-20 shrink-0 rounded-full object-cover sm:block"
                />
              ) : (
                <span aria-hidden="true" className="hidden h-20 w-20 shrink-0 rounded-full bg-[var(--eterna-bg)] sm:block" />
              )}
              <div>
                <blockquote className="max-w-3xl text-base leading-7 text-[var(--eterna-muted)]">“{section.quote}”</blockquote>
                <footer className="mt-4 text-sm">
                  <span className="font-semibold text-[var(--eterna-navy)]">{section.name}</span>
                  <span className="block text-[var(--eterna-muted)]">{section.role}</span>
                </footer>
              </div>
            </div>
          </div>
        </section>
      );

    case "final-cta":
      return (
        <section id="contact" className="scroll-mt-24 bg-white px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 overflow-hidden rounded-xl bg-[var(--eterna-navy)] px-7 py-10 text-center text-white sm:px-10 md:px-12">
            {section.image && <Image src={section.image} alt={section.imageAlt ?? ""} fill sizes="(max-width: 768px) 100vw, 20vw" className="object-cover object-right" />}
            {section.image && (
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[var(--eterna-navy)] via-[var(--eterna-navy)]/90 to-[var(--eterna-navy)]/45" />
            )}
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
              <p className="mt-3 text-sm leading-6 text-white sm:text-base">{section.description}</p>
            </div>
            <div className="relative z-10">
              <ActionLink href={section.cta.href} variant="light">
                {section.cta.label}
              </ActionLink>
            </div>
          </div>
        </section>
      );
  }
}

export function HomeSections({ sections }: { sections: HomeSection[] }) {
  return <>{sections.map((section) => <HomeSection key={section.type} section={section} />)}</>;
}
