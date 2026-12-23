import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Label printed on the chip in the home page board, one entry per line. */
    chipLabel: z.array(z.string()).min(1).max(2),
    /** Position in lists, and the number in the U1, U2… designator. */
    order: z.number().int().positive(),
    summary: z.string(),
    role: z.string(),
    context: z.string(),
    period: z.string(),
    tools: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { projects };
