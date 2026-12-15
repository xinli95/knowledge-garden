import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({
  label: z.string().min(1),
  url: z.url().refine((value) => new URL(value).protocol === 'https:', 'Use an HTTPS source URL'),
});

const note = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  order: z.number().int().positive(),
  sources: z.array(source).min(1),
});

const conceptLink = z.object({
  concept: reference('concepts'),
  reason: z.string().min(1),
});

const concepts = defineCollection({
  loader: glob({ base: './src/content/concepts', pattern: '*.md' }),
  schema: note.extend({
    topic: z.string().min(1),
    takeawayTitle: z.string().min(1).optional(),
    takeaway: z.string().min(1),
    related: z.array(conceptLink).default([]),
  }),
});

const deepDives = defineCollection({
  loader: glob({ base: './src/content/deep-dives', pattern: '*.md' }),
  schema: z.object({ sources: z.array(source).min(1) }),
});

const trails = defineCollection({
  loader: glob({ base: './src/content/trails', pattern: '*.md' }),
  schema: note.extend({
    concepts: z.array(conceptLink).min(1),
  }),
});

export const collections = { concepts, deepDives, trails };
