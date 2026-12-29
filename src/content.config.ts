import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const martyrologium = defineCollection({
  loader: glob({ base: "./src/content/martyrologium", pattern: "**/*.md" }),
  schema: z.object({
    month: z.string(),
    monthSlug: z.string(),
    day: z.string(),
    title: z.string(),
    latin: z.string(),
    english: z.string(),
    chinese: z.string(),
    available: z.boolean(),
  }),
});

export const collections = { martyrologium };
