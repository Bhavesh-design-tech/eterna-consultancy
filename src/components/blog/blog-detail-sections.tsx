import Image from "next/image";
import Link from "next/link";
import type { BlogDetailPageContent } from "@/lib/content-schema";
import { formatDate } from "../../lib/format-date";
import { ShareBar } from "./share-bar";

function Icon({ src, size = 20, className = "" }: { src: string; size?: number; className?: string }) {
  // Unoptimized: keeps the SVG's exact stroke color (the optimizer re-encodes and shifts it).
  return (
    <Image src={src} alt="" aria-hidden="true" width={size} height={size} unoptimized className={className} />
  );
}

function Breadcrumb({ page }: { page: BlogDetailPageContent }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 py-3.5 sm:px-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--eterna-muted)]">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1.5 font-medium text-[var(--eterna-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h14V9.5" />
            </svg>
            Home
          </Link>
        </li>
        <li aria-hidden="true">›</li>
        <li>
          <Link
            href="/blog"
            className="font-medium text-[var(--eterna-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
          >
            Blog
          </Link>
        </li>
        <li aria-hidden="true">›</li>
        <li>{page.category}</li>
        <li aria-hidden="true">›</li>
        <li aria-current="page" className="font-medium text-[var(--eterna-navy)]">
          {page.title}
        </li>
      </ol>
    </nav>
  );
}

function ArticleBody({ blocks }: { blocks: BlogDetailPageContent["body"] }) {
  return (
    <div className="mt-6 max-w-[68ch]">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2
              key={index}
              className="mt-7 text-xl font-semibold tracking-[-0.01em] text-[var(--eterna-navy)] sm:text-2xl"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "callout") {
          return (
            <aside
              key={index}
              className="mt-6 flex gap-3 rounded-[var(--eterna-card-radius)] border-l-4 border-[var(--eterna-royal)] bg-[#e8f1fd]/50 p-4"
            >
              <Icon src={block.icon} size={20} className="mt-0.5 shrink-0" />
              <p className="text-sm leading-6 text-[var(--eterna-ink)] sm:text-base">
                <span className="font-semibold text-[var(--eterna-navy)]">{block.label}:</span> {block.text}
              </p>
            </aside>
          );
        }
        return (
          <p key={index} className="mt-4 text-base leading-7 text-[var(--eterna-ink)]">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

function ArticleColumn({ page }: { page: BlogDetailPageContent }) {
  return (
    <article className="min-w-0">
      <span className="inline-block rounded-full bg-[#e8f1fd] px-3 py-1 text-xs font-semibold text-[var(--eterna-blue)]">
        {page.category}
      </span>
      <h1 className="mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--eterna-navy)] sm:text-4xl lg:text-[2.75rem]">
        {page.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--eterna-muted)] sm:text-lg">
        {page.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="flex items-center gap-3">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e8f1fd]">
            {page.author.avatar ? (
              <Image src={page.author.avatar} alt="" fill sizes="44px" className="object-cover" />
            ) : (
              <Icon src="/icons/blog/user.svg" size={20} />
            )}
          </span>
          <span>
            <span className="block text-sm font-semibold text-[var(--eterna-navy)]">By {page.author.name}</span>
            <span className="block text-xs text-[var(--eterna-muted)]">{page.author.role}</span>
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-sm text-[var(--eterna-muted)]">
          <Icon src="/icons/blog/calendar.svg" size={15} />
          {formatDate(page.publishedAt)}
        </span>
        <span className="flex items-center gap-1.5 text-sm text-[var(--eterna-muted)]">
          <Icon src="/icons/blog/clock.svg" size={15} />
          {page.readingTime}
        </span>
      </div>

      <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl bg-white">
        <Image
          src={page.hero.image}
          alt={page.hero.imageAlt}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 640px"
          className="object-cover"
        />
      </div>

      <ArticleBody blocks={page.body} />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--eterna-border)] pt-6">
        <h2 className="text-base font-semibold text-[var(--eterna-navy)]">Share This Article</h2>
        <ShareBar />
      </div>

      <nav
        aria-label="Article navigation"
        className="mt-6 grid gap-4 border-t border-[var(--eterna-border)] pt-6 sm:grid-cols-2 sm:gap-0"
      >
        <Link
          href={page.navigation.previous.href}
          className="group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)] sm:pr-6"
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-[var(--eterna-blue)]">
            <span aria-hidden="true">←</span>
            Previous Article
          </span>
          <span className="mt-1 block text-sm font-semibold text-[var(--eterna-navy)] group-hover:underline">
            {page.navigation.previous.title}
          </span>
        </Link>
        <Link
          href={page.navigation.next.href}
          className="group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)] sm:border-l sm:border-[var(--eterna-border)] sm:pl-6 sm:text-right"
        >
          <span className="flex items-center justify-end gap-2 text-sm font-semibold text-[var(--eterna-blue)]">
            Next Article
            <span aria-hidden="true">→</span>
          </span>
          <span className="mt-1 block text-sm font-semibold text-[var(--eterna-navy)] group-hover:underline">
            {page.navigation.next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}

function Sidebar({ sidebar }: { sidebar: BlogDetailPageContent["sidebar"] }) {
  return (
    <aside className="space-y-5">
      <div className="rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--eterna-navy)]">{sidebar.searchHeading}</h2>
        <form action="/blog" method="get" role="search" className="relative mt-3">
          <input
            type="search"
            name="q"
            aria-label="Search articles"
            placeholder={sidebar.searchPlaceholder}
            className="h-11 w-full rounded-[var(--eterna-button-radius)] border border-[var(--eterna-border)] bg-white pr-12 pl-3 text-sm text-[var(--eterna-ink)] placeholder:text-[var(--eterna-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[var(--eterna-button-radius)] bg-[var(--eterna-royal)] transition-colors hover:bg-[var(--eterna-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
          >
            <Icon src="/icons/blog/search.svg" size={16} className="brightness-0 invert" />
          </button>
        </form>
      </div>

      <div className="rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--eterna-navy)]">{sidebar.categoriesHeading}</h2>
        <ul className="mt-3 space-y-1">
          {sidebar.categories.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-[var(--eterna-navy)] transition-colors hover:bg-[var(--eterna-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
              >
                <span className="flex items-center gap-3">
                  <Icon src={item.icon} size={20} />
                  <span>
                    {item.name} <span className="font-medium text-[var(--eterna-muted)]">({item.count})</span>
                  </span>
                </span>
                <span aria-hidden="true" className="text-[var(--eterna-muted)]">
                  ›
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--eterna-navy)]">{sidebar.popularHeading}</h2>
        <ul className="mt-4 space-y-4">
          {sidebar.popularArticles.map((article) => (
            <li key={article.title}>
              <Link
                href={article.href}
                className="group flex gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
              >
                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[var(--eterna-bg)]">
                  <Image src={article.image} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-5 text-[var(--eterna-navy)] group-hover:underline">
                    {article.title}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-xs text-[var(--eterna-muted)]">
                    <Icon src="/icons/blog/calendar.svg" size={13} />
                    {formatDate(article.date)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative overflow-hidden rounded-[var(--eterna-card-radius)] bg-[var(--eterna-navy)] p-6 text-white shadow-sm">
        <Image
          src={sidebar.hiringCta.image}
          alt=""
          fill
          sizes="340px"
          className="object-cover object-right opacity-35"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[var(--eterna-navy)] via-[var(--eterna-navy)]/85 to-[var(--eterna-navy)]/30"
        />
        <div className="relative">
          <h2 className="text-2xl font-semibold leading-tight">{sidebar.hiringCta.heading}</h2>
          <p className="mt-2 text-sm leading-6 text-white/85">{sidebar.hiringCta.body}</p>
          <Link
            href={sidebar.hiringCta.href}
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-[var(--eterna-button-radius)] bg-white px-5 text-sm font-semibold text-[var(--eterna-navy)] transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            {sidebar.hiringCta.button}
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

export function BlogDetailSections({ page }: { page: BlogDetailPageContent }) {
  return (
    <>
      <div className="border-b border-[var(--eterna-border)] bg-white">
        <Breadcrumb page={page} />
      </div>
      <div className="bg-[var(--eterna-bg)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-10">
          <ArticleColumn page={page} />
          <Sidebar sidebar={page.sidebar} />
        </div>
      </div>
    </>
  );
}
