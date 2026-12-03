import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/case-studies" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    playlist: z.enum(["UI/UX Case Studies", "Development", "Client & Nonprofit"]),
    order: z.number(),
    role: z.string(),
    team: z.string(),
    timeline: z.string(),
    tools: z.string(),
    cover: z.string(),
    coverAlt: z.string(),
  }),
});

export const collections = { caseStudies };
