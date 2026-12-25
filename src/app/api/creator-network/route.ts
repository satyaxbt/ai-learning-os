import { applicationSchema } from "@/studio/creators/schema";
import { saveApplication } from "@/studio/creators/sheets";

export const runtime = "nodejs";
const limit = 128 * 1024;
export async function POST(req: Request) {
  const reject = (status: number) =>
    Response.json({ saved: false }, { status });
  const origin = req.headers.get("origin");
  const url = new URL(req.url);
  const host = req.headers.get("host");
  // Next.js normalizes 127.0.0.1 to localhost in the request URL.
  const localPreview =
    url.hostname === "localhost" &&
    url.protocol === "http:" &&
    host === url.host.replace("localhost", "127.0.0.1") &&
    origin === "http://" + host;
  if (
    origin &&
    origin !== url.origin &&
    origin !== "https://" + host &&
    !localPreview
  )
    return reject(403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return reject(415);
  if (!req.body || Number(req.headers.get("content-length")) > limit)
    return reject(413);
  let payload: unknown;
  try {
    const reader = req.body.getReader(),
      decoder = new TextDecoder();
    let raw = "",
      size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) {
        await reader.cancel();
        return reject(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    payload = JSON.parse(raw + decoder.decode());
  } catch {
    return reject(400);
  }
  const parsed = applicationSchema.safeParse(payload);
  if (!parsed.success) return reject(422);
  try {
    await saveApplication(parsed.data);
    return Response.json(
      { saved: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    // Never log a Google response, credentials or application details.
    return reject(503);
  }
}
