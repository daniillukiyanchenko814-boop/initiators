import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(['news', 'articles']),
    image: z.string().optional(),
    excerpt: z.string(),
  }),
});

export const collections = { posts };