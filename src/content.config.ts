import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Content collection schemas.
 *
 * A misspelt or missing frontmatter field fails the build with a clear error.
 * That is deliberate — better than the field silently rendering as a blank
 * space on the live site, which is exactly how the old WordPress install ended
 * up serving a US demo address for five years.
 */

/** The shared concern taxonomy. Treatments and the homepage grid both use it. */
export const CONCERNS = [
  'skin',
  'hair',
  'digestion',
  'joints',
  'womens-health',
  'stress-sleep',
] as const;

export const CONCERN_LABELS: Record<(typeof CONCERNS)[number], string> = {
  skin: 'Skin',
  hair: 'Hair',
  digestion: 'Digestion',
  joints: 'Joints & Muscles',
  'womens-health': "Women's Health",
  'stress-sleep': 'Stress & Sleep',
};

const treatments = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/treatments' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One plain sentence. Shown on cards and as the page lead. */
      summary: z.string(),
      concerns: z.array(z.enum(CONCERNS)).min(1),
      duration: z.string(),
      /** Who it tends to help. Bullet list on the card and detail page. */
      goodFor: z.array(z.string()).min(1),
      image: image().optional(),
      imageAlt: z.string().optional(),
      /** Lower first. Use gaps (10, 20, 30) so you can insert later. */
      order: z.number().default(50),
      draft: z.boolean().default(false),
    }),
});

const doctors = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/doctors' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      /** Never invented. Empty array until confirmed — see docs/CONTENT-TODO.md. */
      credentials: z.array(z.string()).default([]),
      yearsPractice: z.number().nullable().default(null),
      specialisms: z.array(z.string()).default([]),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      /** Short version for the homepage block. */
      excerpt: z.string(),
    }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    concern: z.string().optional(),
    /**
     * Enforced in code, not by convention. A testimonial without recorded
     * consent does not render. Real patient quotes on a healthcare site carry
     * a privacy obligation.
     */
    consent: z.boolean().default(false),
    date: z.coerce.date().optional(),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      image: image().optional(),
      imageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { treatments, doctors, testimonials, journal };
