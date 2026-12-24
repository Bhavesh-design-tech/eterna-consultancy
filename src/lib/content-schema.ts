import { z } from "zod";

const seoSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  canonical: z.string().startsWith("/"),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
  ogImage: z.string().optional(),
  twitterCard: z.enum(["summary", "summary_large_image"]).default("summary_large_image"),
  noIndex: z.boolean().default(false),
});

const heroSectionSchema = z.object({
  type: z.literal("hero"),
  eyebrow: z.string().min(1).optional(),
  heading: z.string().min(1),
  description: z.string().min(1),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  primaryCta: z.object({ label: z.string().min(1), href: z.string().min(1) }),
  secondaryCta: z.object({ label: z.string().min(1), href: z.string().min(1) }),
}).refine((section) => !section.image || Boolean(section.imageAlt), {
  message: "Hero images require alt text",
  path: ["imageAlt"],
});

const contentItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().optional(),
});

const ctaSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const sectionSchema = z.discriminatedUnion("type", [
  heroSectionSchema,
  z.object({
    type: z.literal("trust-strip"),
    items: z.array(z.object({ value: z.string().min(1), label: z.string().min(1), icon: z.string().min(1) })),
  }),
  z.object({
    type: z.literal("solutions"),
    heading: z.string().min(1),
    description: z.string().min(1),
    items: z.array(contentItemSchema),
  }),
  z.object({
    type: z.literal("featured-banner"),
    heading: z.string().min(1),
    description: z.string().min(1),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    cta: ctaSchema,
  }),
  z.object({
    type: z.literal("industry-focus"),
    heading: z.string().min(1),
    description: z.string().min(1),
    items: z.array(
      z.object({
        title: z.string().min(1),
        icon: z.string().min(1),
        description: z.string().min(1).optional(),
      }),
    ),
  }),
  z.object({
    type: z.literal("why-eterna"),
    heading: z.string().min(1),
    description: z.string().min(1),
    items: z.array(z.string().min(1)).min(1),
  }),
  z.object({
    type: z.literal("recruitment-process"),
    heading: z.string().min(1),
    description: z.string().min(1).optional(),
    steps: z.array(contentItemSchema).min(1),
  }),
  z.object({
    type: z.literal("blog-preview"),
    heading: z.string().min(1),
    description: z.string().min(1),
    emptyState: z.string().min(1),
    cta: ctaSchema,
  }),
  z.object({
    type: z.literal("testimonial"),
    quote: z.string().min(1),
    name: z.string().min(1),
    role: z.string().min(1),
    portrait: z.string().optional(),
  }),
  z.object({
    type: z.literal("final-cta"),
    heading: z.string().min(1),
    description: z.string().min(1),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    cta: ctaSchema,
  }),
]);

export const pageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  seo: seoSchema,
  sections: z.array(sectionSchema),
});

export type PageContent = z.infer<typeof pageSchema>;

const aboutItemSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
  icon: z.string().min(1),
});

const aboutImageAlt = z.string().min(1);

export const aboutPageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    body: z.string().min(1),
    image: z.string().min(1),
    imageAlt: aboutImageAlt,
  }),
  sections: z.array(
    z.discriminatedUnion("type", [
      z.object({
        type: z.literal("split"),
        id: z.string().min(1),
        eyebrow: z.string().min(1).optional(),
        heading: z.string().min(1),
        body: z.string().min(1),
        image: z.string().min(1),
        imageAlt: aboutImageAlt,
      }),
      z.object({
        type: z.literal("mission-vision"),
        id: z.string().min(1),
        items: z.array(aboutItemSchema).min(1),
      }),
      z.object({
        type: z.literal("values"),
        id: z.string().min(1),
        heading: z.string().min(1),
        items: z.array(aboutItemSchema).min(1),
      }),
      z.object({
        type: z.literal("split-checklist"),
        id: z.string().min(1),
        heading: z.string().min(1),
        body: z.string().min(1),
        image: z.string().min(1),
        imageAlt: aboutImageAlt,
        items: z.array(z.string().min(1)).min(1),
      }),
      z.object({
        type: z.literal("cta"),
        id: z.string().min(1),
        heading: z.string().min(1),
        body: z.string().min(1),
        button: z.string().min(1),
        href: z.string().min(1),
      }),
    ]),
  ),
});

export type AboutPageContent = z.infer<typeof aboutPageSchema>;

const servicesEyebrow = z.string().min(1);

export const servicesPageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    primaryCta: ctaSchema,
    secondaryCta: ctaSchema,
  }),
  sections: z.array(
    z.discriminatedUnion("type", [
      z.object({
        type: z.literal("service-strip"),
        items: z
          .array(z.object({ label: z.string().min(1), icon: z.string().min(1), href: z.string().min(1) }))
          .min(1),
      }),
      z.object({
        type: z.literal("service-grid"),
        eyebrow: servicesEyebrow,
        heading: z.string().min(1),
        description: z.string().min(1),
        items: z
          .array(
            z.object({
              id: z.string().min(1),
              title: z.string().min(1),
              description: z.string().min(1),
              image: z.string().min(1),
              imageAlt: z.string().min(1),
              icon: z.string().min(1),
              href: z.string().min(1),
            }),
          )
          .min(1),
      }),
      z.object({
        type: z.literal("process"),
        eyebrow: servicesEyebrow,
        heading: z.string().min(1),
        items: z.array(z.object({ title: z.string().min(1), icon: z.string().min(1) })).min(1),
      }),
      z.object({
        type: z.literal("why-choose"),
        heading: z.string().min(1),
        image: z.string().min(1),
        imageAlt: z.string().min(1),
        items: z.array(z.string().min(1)).min(1),
      }),
      z.object({
        type: z.literal("closing-cta"),
        heading: z.string().min(1),
        description: z.string().min(1),
        icon: z.string().min(1),
        cta: ctaSchema,
      }),
    ]),
  ),
});

export type ServicesPageContent = z.infer<typeof servicesPageSchema>;

const labeledItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1),
});

export const industriesPageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  seo: seoSchema,
  hero: z.object({
    heading: z.string().min(1),
    description: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    primaryCta: ctaSchema,
    secondaryCta: ctaSchema,
  }),
  industries: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    items: z.array(labeledItemSchema).min(1),
  }),
  moreBanner: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    cta: ctaSchema,
  }),
  benefits: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    items: z.array(labeledItemSchema).min(1),
  }),
  closingCta: z.object({
    heading: z.string().min(1),
    description: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    cta: ctaSchema,
  }),
});

export type IndustriesPageContent = z.infer<typeof industriesPageSchema>;

const iconTitleSchema = z.object({
  title: z.string().min(1),
  icon: z.string().min(1),
});

export const forEmployersPageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  seo: seoSchema,
  hero: z.object({
    heading: z.string().min(1),
    description: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    primaryCta: ctaSchema,
    secondaryCta: ctaSchema,
  }),
  benefits: z.array(labeledItemSchema).min(1),
  hiringProcess: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    steps: z.array(iconTitleSchema).min(1),
  }),
  whyChoose: z.object({
    heading: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    points: z.array(z.string().min(1)).min(1),
  }),
  hiringModels: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    items: z.array(labeledItemSchema.extend({ href: z.string().min(1) })).min(1),
  }),
  closingCta: z.object({
    icon: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    cta: ctaSchema,
  }),
});

export type ForEmployersPageContent = z.infer<typeof forEmployersPageSchema>;

export const forCandidatesPageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  seo: seoSchema,
  hero: z.object({
    heading: z.string().min(1),
    description: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    primaryCta: ctaSchema,
    secondaryCta: ctaSchema,
  }),
  benefits: z.array(labeledItemSchema).min(1),
  opportunities: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    items: z
      .array(
        z.object({
          title: z.string().min(1),
          icon: z.string().min(1),
          image: z.string().min(1),
          imageAlt: z.string().min(1),
        }),
      )
      .min(1),
  }),
  candidateJourney: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    steps: z.array(iconTitleSchema).min(1),
  }),
  whyJoin: z.object({
    heading: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    points: z.array(z.string().min(1)).min(1),
  }),
  closingCta: z.object({
    icon: z.string().min(1),
    heading: z.string().min(1),
    description: z.string().min(1),
    cta: ctaSchema,
  }),
});

export type ForCandidatesPageContent = z.infer<typeof forCandidatesPageSchema>;

const blogArticleSchema = z.object({
  category: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  date: z.string().min(1),
  readingTime: z.string().min(1),
  image: z.string().min(1),
  imageAlt: z.string().min(1),
  href: z.string().min(1),
  published: z.boolean().optional(),
});

export const blogPageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    body: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
  allArticles: z.object({
    label: z.string().min(1),
    countLabel: z.string().min(1),
  }),
  categories: z
    .array(
      z.object({
        name: z.string().min(1),
        countLabel: z.string().min(1),
        icon: z.string().min(1),
        slug: z.string().min(1),
      }),
    )
    .min(1),
  articles: z.array(blogArticleSchema).min(1),
  sidebar: z.object({
    searchHeading: z.string().min(1),
    searchPlaceholder: z.string().min(1),
    categoriesHeading: z.string().min(1),
    popularHeading: z.string().min(1),
    popularArticles: z
      .array(
        z.object({
          title: z.string().min(1),
          date: z.string().min(1),
          image: z.string().min(1),
          href: z.string().min(1),
        }),
      )
      .min(1),
    cta: z.object({
      heading: z.string().min(1),
      body: z.string().min(1),
      button: z.string().min(1),
      href: z.string().min(1),
      image: z.string().min(1),
    }),
  }),
});

export type BlogPageContent = z.infer<typeof blogPageSchema>;

const bodyBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: z.string().min(1) }),
  z.object({ type: z.literal("heading"), level: z.literal(2), text: z.string().min(1) }),
  z.object({ type: z.literal("callout"), label: z.string().min(1), text: z.string().min(1), icon: z.string().min(1) }),
]);

export const blogDetailPageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  category: z.string().min(1),
  description: z.string().min(1),
  publishedAt: z.string().min(1),
  updatedAt: z.string().min(1),
  readingTime: z.string().min(1),
  author: z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    avatar: z.string().nullable(),
  }),
  hero: z.object({
    image: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
  seo: seoSchema,
  body: z.array(bodyBlockSchema).min(1),
  navigation: z.object({
    previous: z.object({ title: z.string().min(1), href: z.string().min(1) }),
    next: z.object({ title: z.string().min(1), href: z.string().min(1) }),
  }),
  sidebar: z.object({
    searchHeading: z.string().min(1),
    searchPlaceholder: z.string().min(1),
    categoriesHeading: z.string().min(1),
    popularHeading: z.string().min(1),
    categories: z
      .array(
        z.object({
          name: z.string().min(1),
          count: z.number().int().nonnegative(),
          href: z.string().min(1),
          icon: z.string().min(1),
        }),
      )
      .min(1),
    popularArticles: z
      .array(
        z.object({
          title: z.string().min(1),
          date: z.string().min(1),
          image: z.string().min(1),
          href: z.string().min(1),
        }),
      )
      .min(1),
    hiringCta: z.object({
      heading: z.string().min(1),
      body: z.string().min(1),
      button: z.string().min(1),
      href: z.string().min(1),
      image: z.string().min(1),
    }),
  }),
});

export type BlogDetailPageContent = z.infer<typeof blogDetailPageSchema>;
