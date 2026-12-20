import { z } from "astro:content";

export const guideFieldSchema = z.object({
  name: z.string(),
  type: z.string(),
  description: z.string(),
  defaultValue: z.string().optional(),
  options: z.string().optional(),
});
