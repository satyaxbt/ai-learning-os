import { local } from "@/studio/review";
import fs from "node:fs";
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if (
    !local ||
    !/^[a-f0-9-]+\.(jpg|png|webp)$/.test(name) ||
    !fs.existsSync("content/drafts/media/" + name)
  )
    return new Response(null, { status: 404 });
  return new Response(fs.readFileSync("content/drafts/media/" + name), {
    headers: {
      "Content-Type": "image/" + name.split(".").pop()!.replace("jpg", "jpeg"),
      "Cache-Control": "no-store",
    },
  });
}
