import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
const lesson = z.object({
  id: z.string().regex(/^m\d\d-l\d\d$/),
  status: z.literal("draft"),
  title: z.string(),
  explanation: z.string(),
  input: z.string(),
  example: z.string(),
  check: z.string(),
  prompt: z.string(),
  reply: z.string().optional(),
  heading: z.string().optional(),
});
const schema = z
  .array(
    z.object({
      id: z.string().regex(/^m\d\d$/),
      title: z.string(),
      lessons: z.array(lesson).length(3),
    }),
  )
  .length(6);
export const local =
  process.env.NODE_ENV === "development" && process.env.NURAI_REVIEW === "1";
export const reviewRoot = local ? process.env.NURAI_REVIEW_DIR : undefined;
export function drafts(): z.infer<typeof schema> {
  if (!reviewRoot || !fs.existsSync(path.join(reviewRoot, "modules.json")))
    return [];
  const read = (f: string) =>
    fs.readFileSync(path.resolve(reviewRoot!, f), "utf8");
  const data = JSON.parse(read("modules.json"));
  const lines = read("first-lesson.md").split(/\r?\n/);
  Object.assign(data[0].lessons[0], {
    heading: lines[4].slice(3),
    explanation: lines[2],
    input: lines[8],
    prompt: lines[12],
    example: lines.slice(16, 18).join("\n"),
    check: lines[21] + " " + lines[27],
    reply: lines[25],
  });
  return schema.parse(data);
}
