"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPageContent } from "@/lib/content-schema";
import { formatDate } from "../../lib/format-date";

const PAGE_SIZE = 4;

function Icon({ src, size = 20, className = "" }: { src: string; size?: number; className?: string }) {
  // Unoptimized: keeps the SVG's exact stroke color (the optimizer re-encodes and shifts it).
  return (
    <Image src={src} alt="" aria-hidden="true" width={size} height={size} unoptimized className={className} />
  );
}

export function filterArticles(
  articles: BlogPageContent["articles"],
  category: string | null,
  query: string,
): BlogPageContent["articles"] {
  const needle = query.trim().toLowerCase();
  return articles.filter(
    (article) =>
      (category === null || article.category === category) &&
      (needle === "" || `${article.title} ${article.excerpt}`.toLowerCase().includes(needle)),
  );
}

function BlogHero({ hero }: { hero: BlogPageContent["hero"] }) {
  return (
    <section className="overflow-hidden bg-[var(--eterna-navy)]">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 pt-10 sm:px-8 md:pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-10 lg:py-0 lg:pr-0">
        <div className="max-w-xl lg:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">{hero.eyebrow}</p>
          <h1 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.9rem]">
            {hero.heading}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/80">{hero.body}</p>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[320px] lg:self-stretch lg:rounded-none">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function ArticleCard({ article }: { article: BlogPageContent["articles"][number] }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white shadow-sm">
      <div className="relative aspect-[16/10] bg-[var(--eterna-bg)]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 40vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="rounded-full bg-[#e8f1fd] px-3 py-1 text-xs font-semibold text-[var(--eterna-blue)]">
            {article.category}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--eterna-muted)]">
            <Icon src="/icons/blog/calendar.svg" size={14} />
            {formatDate(article.date)}
          </span>
        </div>
        {/* Fixed line counts (2-line title, 3-line excerpt) keep every card exactly the same size. */}
        <h3 className="mt-3 line-clamp-2 min-h-[3rem] text-lg font-semibold leading-6 text-[var(--eterna-navy)]">
          {article.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-[var(--eterna-muted)]">
          {article.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {article.published ? (
            <Link
              href={article.href}
              className="text-sm font-semibold text-[var(--eterna-blue)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
            >
              Read More <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <span className="text-sm font-semibold text-[var(--eterna-muted)]">
              Read More <span aria-hidden="true">→</span>
            </span>
          )}
          {!article.published && (
            <span className="rounded-full border border-[var(--eterna-border)] bg-[var(--eterna-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--eterna-muted)]">
              Coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function BlogExplorer({ page }: { page: BlogPageContent }) {
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const filtered = filterArticles(page.articles, category, query);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(pageNumber, pageCount);
  const visibleArticles = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function selectCategory(name: string | null) {
    setCategory(name);
    setPageNumber(1);
  }

  return (
    <>
      <div className="border-b border-[var(--eterna-border)] bg-white">
        <div
          role="group"
          aria-label="Filter articles by category"
          className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 sm:px-8 lg:py-5"
        >
          <button
            type="button"
            aria-pressed={category === null}
            onClick={() => selectCategory(null)}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)] ${
              category === null
                ? "bg-[var(--eterna-royal)] text-white"
                : "text-[var(--eterna-navy)] hover:bg-[#e8f1fd]"
            }`}
          >
            {page.allArticles.label} ({page.allArticles.countLabel})
          </button>
          {page.categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={category === item.name}
              onClick={() => selectCategory(item.name)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)] ${
                category === item.name
                  ? "bg-[var(--eterna-royal)] text-white"
                  : "text-[var(--eterna-navy)] hover:bg-[#e8f1fd]"
              }`}
            >
              {item.name} ({item.countLabel})
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[var(--eterna-bg)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-12">
          <div>
            {visibleArticles.length === 0 ? (
              <p className="rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-8 text-center text-sm text-[var(--eterna-muted)]">
                No articles match your search.
              </p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {visibleArticles.map((article) => (
                  <ArticleCard key={article.href} article={article} />
                ))}
              </div>
            )}

            {pageCount > 1 && (
              <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => setPageNumber(Math.max(1, currentPage - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--eterna-border)] bg-white text-base text-[var(--eterna-navy)] transition-colors hover:bg-[#e8f1fd] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
                >
                  <span aria-hidden="true">‹</span>
                </button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
                  <button
                    key={number}
                    type="button"
                    aria-current={number === currentPage ? "page" : undefined}
                    onClick={() => setPageNumber(number)}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)] ${
                      number === currentPage
                        ? "border-[var(--eterna-royal)] bg-[var(--eterna-royal)] text-white"
                        : "border-[var(--eterna-border)] bg-white text-[var(--eterna-navy)] hover:bg-[#e8f1fd]"
                    }`}
                  >
                    {number}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Next page"
                  disabled={currentPage === pageCount}
                  onClick={() => setPageNumber(Math.min(pageCount, currentPage + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--eterna-border)] bg-white text-base text-[var(--eterna-navy)] transition-colors hover:bg-[#e8f1fd] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]"
                >
                  <span aria-hidden="true">›</span>
                </button>
              </nav>
            )}
          </div>

          <aside className="space-y-5">
            <div className="rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-[var(--eterna-navy)]">{page.sidebar.searchHeading}</h2>
              <form
                role="search"
                onSubmit={(event) => event.preventDefault()}
                className="relative mt-3"
              >
                <input
                  type="search"
                  aria-label="Search articles"
                  placeholder={page.sidebar.searchPlaceholder}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPageNumber(1);
                  }}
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
              <h2 className="text-lg font-semibold text-[var(--eterna-navy)]">{page.sidebar.categoriesHeading}</h2>
              <ul className="mt-3 space-y-1">
                {page.categories.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      aria-pressed={category === item.name}
                      onClick={() => selectCategory(category === item.name ? null : item.name)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)] ${
                        category === item.name
                          ? "bg-[#e8f1fd] text-[var(--eterna-blue)]"
                          : "text-[var(--eterna-navy)] hover:bg-[var(--eterna-bg)]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon src={item.icon} size={20} />
                        <span>
                          {item.name} <span className="font-medium text-[var(--eterna-muted)]">({item.countLabel})</span>
                        </span>
                      </span>
                      <span aria-hidden="true" className="text-[var(--eterna-muted)]">
                        ›
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--eterna-card-radius)] border border-[var(--eterna-border)] bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-[var(--eterna-navy)]">{page.sidebar.popularHeading}</h2>
              <ul className="mt-4 space-y-4">
                {page.sidebar.popularArticles.map((article) => (
                  <li key={article.href} className="flex gap-3">
                    <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[var(--eterna-bg)]">
                      <Image src={article.image} alt="" fill sizes="80px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-5 text-[var(--eterna-navy)]">
                        {article.title}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-xs text-[var(--eterna-muted)]">
                        <Icon src="/icons/blog/calendar.svg" size={13} />
                        {formatDate(article.date)}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-[var(--eterna-card-radius)] bg-[var(--eterna-navy)] p-6 text-white shadow-sm">
              <Image
                src={page.sidebar.cta.image}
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
                <h2 className="text-2xl font-semibold leading-tight">{page.sidebar.cta.heading}</h2>
                <p className="mt-2 text-sm leading-6 text-white/85">{page.sidebar.cta.body}</p>
                <Link
                  href={page.sidebar.cta.href}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-[var(--eterna-button-radius)] bg-white px-5 text-sm font-semibold text-[var(--eterna-navy)] transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  {page.sidebar.cta.button}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export function BlogSections({ page }: { page: BlogPageContent }) {
  return (
    <>
      <BlogHero hero={page.hero} />
      <BlogExplorer page={page} />
    </>
  );
}
