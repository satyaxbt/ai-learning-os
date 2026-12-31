import summaries from "./index.json";
import { categories, type Summary } from "./types";
import type { Card } from "../studio/model";
export const workflows: Summary[] = summaries.map(({ dir, demo, ...rest }) => {
  void dir;
  void demo;
  return rest as Summary;
});
export const workflowCards: Card[] = workflows.map((w) => ({
  id: "project/" + w.slug,
  title: w.title,
  href: "/pustaka/workflow/2027/" + w.slug,
  category: "2027",
  level: { Beginner: "Pemula", Intermediate: "Menengah", Advanced: "Lanjutan" }[
    w.difficulty
  ],
  summary: w.description,
  type: "Workflow",
  art: "/workflow-kits/" + w.slug + ".webp",
  tags: [
    categories[w.category],
    ...w.tags,
    ...w.requiredTools,
    ...w.optionalTools,
    ...w.outputs,
  ].join(" "),
}));
