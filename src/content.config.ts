import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    z.object({
      theme: z.enum(['cs-001', 'cs-002', 'dc-001']),
      title: z.string(),
      subtitle: z.string(),
      completedDate: z.string().optional(),
      tags: z.array(z.string()),
      metadata: z
        .array(
          z.object({
            label: z.string(),
            value: z.string(),
          })
        )
        .length(4),
      brandColors: z
        .array(
          z.object({
            label: z.string(),
            token: z.string(),
            hex: z.string(),
          })
        )
        .length(3)
        .optional(),
      heroVisual: z.object({
        title: z.string(),
        caption: z.string(),
        image: image().optional(),
        preview: z.boolean().optional(),
        fit: z.enum(['cover', 'contain']).optional(),
      }),
      tldr: z.object({
        eyebrow: z.string().default('AT A GLANCE'),
        heading: z.string().default('Overview'),
        kpis: z.array(
          z.object({
            value: z.string(),
            label: z.string(),
          })
        ),
        summary: z.array(
          z.object({
            label: z.string(),
            body: z.string(),
          })
        ),
      }),
    }),
});

export const collections = {
  'case-studies': caseStudies,
};
