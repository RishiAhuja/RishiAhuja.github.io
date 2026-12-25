import { defineCollection, z } from 'astro:content';

// Figures and tables on paper pages. PaperFigure.astro draws every kind.
const paperFigure = z.discriminatedUnion('kind', [
  // A figure taken from the paper, with an optional rearranged copy for phones.
  z.object({
    kind: z.literal('image'),
    src: z.string(), width: z.number(), height: z.number(),
    narrow: z.object({ src: z.string(), width: z.number(), height: z.number() }).optional(),
    alt: z.string(), caption: z.string(),
  }),
  // One dot per series on a shared scale, with the exact values beside it.
  // With two series, the first is the comparison and the second is the focus.
  z.object({
    kind: z.literal('dots'),
    row_label: z.string(), series: z.array(z.string()).min(1).max(2),
    rows: z.array(z.object({ label: z.string(), values: z.array(z.number().nullable()) })),
    ticks: z.array(z.number()).min(2), decimals: z.number().default(0), signed: z.boolean().default(false),
    caption: z.string(),
  }),
  // Bars from zero. Comparison rows are drawn in grey.
  z.object({
    kind: z.literal('bars'),
    row_label: z.string(), value_label: z.string(),
    rows: z.array(z.object({ label: z.string(), value: z.number(), comparison: z.boolean().default(false) })),
    ticks: z.array(z.number()).min(2), decimals: z.number().default(0), signed: z.boolean().default(false),
    caption: z.string(),
  }),
  z.object({
    kind: z.literal('table'),
    columns: z.array(z.string()), rows: z.array(z.array(z.string())), caption: z.string(),
  }),
  // One opening followed by alternative replies, each with a probability.
  z.object({
    kind: z.literal('branches'),
    opening_label: z.string(), opening: z.array(z.object({ speaker: z.string(), text: z.string() })),
    branches: z.array(z.object({ label: z.string(), reply: z.string(), probability: z.number(), verdict: z.string(), wrong: z.boolean().default(false) })),
    caption: z.string(),
  }),
  z.object({
    kind: z.literal('shift'),
    from: z.object({ label: z.string(), lines: z.array(z.string()) }),
    to: z.object({ label: z.string(), lines: z.array(z.string()) }),
    caption: z.string(),
  }),
  z.object({
    kind: z.literal('steps'),
    steps: z.array(z.object({ title: z.string(), text: z.string() })), caption: z.string(),
  }),
]);
export type PaperFigureData = z.infer<typeof paperFigure>;

const researchCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    short_name: z.string(),
    is_new: z.boolean().default(false),
    cover: z.enum(['blue', 'rose', 'sand', 'lavender', 'citron', 'clay', 'sage']),
    blurb: z.string(),
    description: z.string(),
    tldr: z.string(),
    abstract: z.string(),
    // The paper page, in reading order. Finding text may use Markdown links and emphasis.
    takeaway: z.string(),
    figure: paperFigure,
    findings: z.array(z.object({ title: z.string(), text: z.string(), figure: paperFigure })).min(2).max(3),
    limitations: z.string(),
    venue: z.string(),
    proceedings: z.string(),
    publication_note: z.string().optional(),
    status: z.enum(['accepted', 'published']),
    sort_date: z.date(),
    published_date: z.date().optional(),
    // When this page last changed in substance, for the sitemap.
    page_updated: z.date().optional(),
    authors: z.array(
      z.object({
        name: z.string(),
        is_me: z.boolean().default(false),
        is_corresponding: z.boolean().default(false),
        profile: z.string().url().optional(),
        email: z.string().email().optional(),
        affiliations: z.array(z.number().int().positive()).default([]),
      })
    ),
    affiliations: z.array(z.object({
      id: z.number().int().positive(),
      name: z.string(),
      detail: z.string().optional(),
      url: z.string().url().optional(),
    })).default([]),
    affiliation_note: z.string().optional(),
    award: z.string().optional(),
    award_amount: z.string().optional(),
    awards: z
      .array(
        z.object({
          label: z.string(),
          result: z.string().optional(),
        })
      )
      .default([]),
    event: z
      .object({
        announcement: z.string(),
        label: z.string(),
        venue: z.string(),
        location: z.string(),
        start_date: z.string().optional(),
        end_date: z.string().optional(),
        url: z.string().url(),
        verified_links: z
          .array(
            z.object({
              label: z.string(),
              url: z.string().url(),
            })
          )
          .default([]),
      })
      .optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
          primary: z.boolean().optional(),
        })
      )
      .default([]),
    bibtex: z.string().optional(),
    // The publisher's official record, for Scholar tags and structured data.
    citation: z.object({
      doi: z.string().regex(/^10\.\d{4,}\/\S+$/).optional(),
      booktitle: z.string().optional(),
      // Acceptance is confirmed; a publication date or proceedings record is not.
      accepted_only: z.boolean().optional(),
      publisher: z.string().optional(),
      // How the publisher's own citations name it, e.g. "IJCAI".
      publisher_short: z.string().optional(),
      isbn: z.string().optional(),
      first_page: z.number().int().positive().optional(),
      last_page: z.number().int().positive().optional(),
    }).optional(),
    primary_url: z.string().url().optional(),
    same_as: z.array(z.string().url()).default([]),
  }),
});

const blogsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    brief: z.string(),
    // Shown by search engines only; the page keeps its own title and brief.
    search_title: z.string().max(65).optional(),
    search_description: z.string().max(165).optional(),
    dateAdded: z.coerce.date(),
    // Set when the article itself is corrected or extended, not for layout changes.
    updated: z.coerce.date().optional(),
    hashnodeUrl: z.string().url(),
    readTimeInMinutes: z.number().int().positive(),
    author: z.string().default('Rishi Ahuja'),
    cover: z.enum([
      'sky',
      'peach',
      'mist',
      'mint',
      'prismer',
      'rose',
      'sand',
      'reco',
      'lilac',
      'clay',
      'sage',
      'blue',
    ]),
    coverImage: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  research: researchCollection,
  blogs: blogsCollection,
};
