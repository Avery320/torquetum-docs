import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";
import { URL } from "node:url";

import { guideFieldSchema } from "./lib/guide-field-schema";

const asterismNodes = defineCollection({
  loader: glob({
    base: new URL("content/integrations/asterism/nodes/", import.meta.url),
    pattern: "*/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    groupId: z.string(),
    group: z.string(),
    groupOrder: z.number().int().nonnegative(),
    category: z.string(),
    order: z.number().int().nonnegative(),
    description: z.string(),
    inputs: z.array(guideFieldSchema).optional(),
    outputs: z.array(guideFieldSchema).optional(),
    controls: z.array(guideFieldSchema).optional(),
  }),
});

const rosTopicField = guideFieldSchema.extend({
  key: z.string(),
  readOnly: z.boolean().optional(),
  value: z.string().optional(),
  exampleValue: z.string().optional(),
});

const rosTopics = defineCollection({
  loader: glob({
    base: new URL("content/integrations/ros2/topics/", import.meta.url),
    pattern: "*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().int().nonnegative(),
    sections: z.array(z.object({
      id: z.string(),
      title: z.string(),
      description: z.string().optional(),
      fields: z.array(rosTopicField).default([]),
    })).default([]),
  }),
});

const grasshopperPort = guideFieldSchema.extend({
  nickname: z.string().min(1),
  access: z.enum(["item", "list", "tree"]),
  optional: z.boolean().optional(),
  dynamic: z.boolean().optional(),
}).strict();

const semaphoreComponents = defineCollection({
  loader: glob({
    base: new URL("content/integrations/semaphore/components/", import.meta.url),
    pattern: "*/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: ({ image }) => z.object({
    schemaVersion: z.literal(1),
    title: z.string().min(1),
    nickname: z.string().min(1),
    componentGuid: z.string().uuid(),
    plugin: z.string().min(1),
    groupId: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    group: z.string().min(1),
    exposure: z.enum(["primary", "secondary", "tertiary", "quarternary"]),
    order: z.number().int().nonnegative(),
    description: z.string().min(1),
    icon: image(),
    inputs: z.array(grasshopperPort),
    outputs: z.array(grasshopperPort),
  }).strict().superRefine((component, context) => {
    for (const side of ["inputs", "outputs"] as const) {
      const names = component[side].map((port) => port.name);
      if (new Set(names).size !== names.length) {
        context.addIssue({ code: z.ZodIssueCode.custom, path: [side], message: "端口名稱不可重複" });
      }
    }
  }),
});

const blog = defineCollection({
  loader: glob({ base: new URL("content/blog/", import.meta.url), pattern: "*.md" }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    author: z.string().min(1),
    pubDate: z.string().date(),
    cover: image(),
    coverAlt: z.string(),
    product: z.literal("semaphore").optional(),
  }),
});

export const collections = { asterismNodes, rosTopics, semaphoreComponents, blog };
