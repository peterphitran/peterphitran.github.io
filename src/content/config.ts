import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.string(),
    excerpt: z.string(),
    kind: z.enum(["technical", "creative"]).default("technical"),
    hidden: z.boolean().optional(),
  }),
});

export const collections = { blog };
