import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Pin labels sit beside the chip drawing, so they have to stay short. */
const pins = z.array(z.string().max(18)).min(1).max(5);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Label printed on the chip drawings, one entry per line. */
    chipLabel: z.array(z.string()).min(1).max(2),
    /** Position in lists, and the number in the U1, U2… designator. */
    order: z.number().int().positive(),
    /** One sentence for project lists and search results. */
    summary: z.string(),
    /** Opening paragraph on the project page. */
    lead: z.string(),
    context: z.string(),
    period: z.string(),
    tools: pins,
    work: pins,
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { projects };
