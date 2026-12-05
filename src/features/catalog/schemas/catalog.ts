import { z } from "zod";

export const skillId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const skill = z.object({
  id: skillId,
  title: z.string(),
  category: z.string(),
  description: z.string(),
  example: z.string(),
  tags: z.array(z.string()),
  files: z.record(z.string(), z.string()).refine((files) => Boolean(files["SKILL.md"])),
});

export const catalogSchema = z.object({
  skills: z.array(skill),
  workflowExamples: z.array(z.object({ title: z.string(), prompt: z.string() })),
});

export const catalogSearch = z.object({
  q: z.string().max(160).catch("").default(""),
  category: z.string().max(80).catch("").default(""),
  favorites: z.boolean().catch(false).default(false),
});

export type Skill = z.infer<typeof skill>;
