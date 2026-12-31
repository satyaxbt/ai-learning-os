import { z } from "zod";
import { categories, type Category } from "./types";
const line = z.string().trim().min(1),
  lines = z.array(line).min(1);
export const schema = z
  .object({
    id: z.number().int().positive(),
    slug: line.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: line,
    description: line,
    category: z.enum(Object.keys(categories) as [Category, ...Category[]]),
    tags: lines,
    difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
    requiredTools: lines,
    optionalTools: z.array(line),
    setup: z.number().nonnegative(),
    minutes: z.number().positive(),
    processing: line,
    cost: line,
    paid: z.boolean(),
    subscriptions: line,
    hardware: line,
    coding: z.boolean(),
    inputs: lines,
    outputs: lines,
    preview: line,
    status: z.enum([
      "Partially tested",
      "Documentation verified",
      "Experimental",
      "Requires external access",
      "End-to-end tested",
    ]),
    lastVerified: z.iso.date(),
    tested: line,
    prerequisites: lines,
    paths: lines,
    variables: z.record(line, line),
    steps: z
      .array(
        z.object({
          title: line,
          purpose: line,
          tool: line,
          input: line,
          actions: lines,
          prompt: line,
          command: line.optional(),
          output: line,
          check: line,
          fix: line,
        }),
      )
      .min(4),
    shots: z
      .array(
        z.object({
          time: line,
          visual: line,
          camera: line,
          motion: line,
          audio: line,
          prompt: line,
        }),
      )
      .min(2)
      .optional(),
    troubleshooting: z
      .array(
        z.object({ symptom: line, cause: line, fix: line, fallback: line }),
      )
      .min(3),
    delivery: lines,
    advanced: lines,
    sources: z
      .array(z.object({ title: line, url: z.url({ protocol: /^https$/ }) }))
      .min(1),
    related: z.array(z.number().int().positive()).min(2),
  })
  .strict();
export type Guide = z.infer<typeof schema>;
