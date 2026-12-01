import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writeupSchema = z.object({
  title: z.string(),
  description: z.string().default(''),
  date: z.coerce.date().optional(),
  categories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  series: z.enum(['tryhackme', '247ctf', 'microcorruption', 'ctfwriteups', 'resources']),
  legacySlug: z.string(),
  order: z.number().optional(),
  isIndex: z.boolean().default(false),
  featured: z.boolean().default(false),
});

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: writeupSchema,
});

export const collections = { writeups };
