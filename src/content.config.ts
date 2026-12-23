import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Printed inside the page header drawings, so they have to stay short. */
const labels = z.array(z.string().max(18)).min(1).max(5);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Projects are drawn as chips, papers as books. */
    kind: z.enum(['project', 'paper']),
    /** Short name printed on the drawings, one entry per line. */
    shortName: z.array(z.string()).min(1).max(2),
    /** Position among entries of the same kind. For projects, also the U1, U2… number. */
    order: z.number().int().positive(),
    /** One sentence for project lists and search results. */
    summary: z.string(),
    /** Opening paragraph on the project page. */
    lead: z.string(),
    context: z.string(),
    period: z.string(),
    tools: labels,
    work: labels,
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { projects };
