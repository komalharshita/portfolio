import { z } from "zod";
import { defineCollection, defineConfig, fields } from "v0-cms/config";

const categoryOptions = [
  "Data Case Studies",
  "Business Analytics",
  "Data Visualization",
  "SQL & Python",
  "Learning & Career",
];

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: "Articles",
      sortBy: "order",
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        excerpt: fields.textarea(),
        category: z.enum(categoryOptions),
        date: fields.date().optional(),
        status: z.enum(["draft", "published"]).default("draft"),
        readingTime: z.string().default("5 min read"),
        featured: z.boolean().default(false),
        order: z.number().int().default(0),
        artwork: z.enum(["city", "segments", "story", "toolkit", "retail", "journey"]).default("city"),
        tags: fields.tags(),
        sections: z.array(z.object({ id: z.string(), title: z.string() })).default([]),
        codeExamples: z.array(z.object({ title: z.string(), language: z.enum(["sql", "python"]), code: fields.textarea() })).default([]),
        image: fields.image().optional(),
      }),
    }),
  },
});
