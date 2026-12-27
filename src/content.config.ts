import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      group: z.enum(['furniture', 'floors', 'staircases', 'doors']),
      year: z.number(),
      order: z.number(),
      summary: z.string(),
      before: image(),
      beforeAlt: z.string(),
      after: image(),
      afterAlt: z.string(),
    }),
});
export const collections = { projects };
