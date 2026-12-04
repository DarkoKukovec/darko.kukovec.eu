import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // External posts link out instead of having local Markdown body.
    external: z.string().url().optional(),
  }),
});

const travel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/travel' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    destination: z.string(),
    summary: z.string().optional(),
    cover: z.string().optional(),
  }),
});

export const collections = { blog, travel };
