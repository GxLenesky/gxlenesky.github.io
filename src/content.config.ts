import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const releases = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/releases' }),
  schema: ({ image }) => z.object({
    title: z.string(), englishTitle: z.string(), titleLanguage: z.string(),
    artist: z.string(), cover: image(), coverAlt: z.string(),
    genre: z.string().optional(),
    releaseDate: z.iso.date().optional(),
    versions: z.array(z.object({ label: z.string(), releaseDate: z.iso.date().optional() })).default([]),
    credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
    upc: z.string().optional(), catalog: z.string().optional(),
    story: z.string().optional(),
    platforms: z.array(z.object({ label: z.string(), url: z.httpUrl() })).default([]),
    liveVideo: z.httpUrl().optional(), officialVideo: z.httpUrl().optional(),
    lyrics: z.array(z.object({ label: z.string(), language: z.string(), text: z.string() })).default([]),
  }),
});

export const collections = { releases };
