import { reviewRoot } from "@/studio/review";
import fs from "node:fs";
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const filename =
    id === "m04-l01" ? "poster.png" : id === "m04-l02" ? "contoh.pdf" : null;
  if (!reviewRoot || !filename || !fs.existsSync(reviewRoot + "/" + filename))
    return new Response(null, { status: 404 });
  return new Response(fs.readFileSync(reviewRoot + "/" + filename), {
    headers: {
      "Content-Type": filename.endsWith("png")
        ? "image/png"
        : "application/pdf",
      "Content-Disposition": "attachment; filename=" + filename,
    },
  });
}
