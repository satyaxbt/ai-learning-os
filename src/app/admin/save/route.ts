import { local } from "@/studio/review";
import { encode, schema } from "@/studio/posts";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
export async function POST(req: Request) {
  const host = req.headers.get("host");
  if (
    !local ||
    !host ||
    !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ||
    req.headers.get("origin") !== "http://" + host ||
    req.headers.get("x-editor") !== "local"
  )
    return new Response(null, { status: 403 });
  try {
    const form = await req.formData();
    const post = schema.parse(JSON.parse(String(form.get("post")))),
      file = form.get("media"),
      publish = post.status === "published";
    const dir = publish ? "content/blog" : "content/drafts";
    const dest = dir + "/" + post.slug + ".md",
      draft = "content/drafts/" + post.slug + ".md";
    if (
      form.get("original") !== post.slug &&
      [draft, "content/blog/" + post.slug + ".md"].some((f) => fs.existsSync(f))
    )
      throw Error("Slug sudah ada.");
    if (file instanceof File && file.size) {
      if (!post.alt || file.size > 4000000)
        throw Error("Isi alt dan gunakan gambar di bawah 4 MB.");
      const bytes = Buffer.from(await file.arrayBuffer());
      const ext =
        bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
          ? "png"
          : bytes.subarray(0, 3).toString("hex") === "ffd8ff"
            ? "jpg"
            : bytes.subarray(0, 4).toString() === "RIFF" &&
                bytes.subarray(8, 12).toString() === "WEBP"
              ? "webp"
              : "";
      if (!ext) throw Error("Format gambar tidak didukung.");
      post.cover = "/media/" + randomUUID() + "." + ext;
      fs.mkdirSync("content/drafts/media", { recursive: true });
      fs.writeFileSync("content/drafts" + post.cover, bytes, { flag: "wx" });
    }
    if (post.cover && publish && !fs.existsSync("public" + post.cover)) {
      fs.mkdirSync("public/media", { recursive: true });
      fs.copyFileSync(
        "content/drafts" + post.cover,
        "public" + post.cover,
        fs.constants.COPYFILE_EXCL,
      );
    }
    fs.mkdirSync(dir, { recursive: true });
    const tmp = dest + "." + randomUUID() + ".tmp";
    fs.writeFileSync(tmp, encode(post));
    fs.renameSync(tmp, dest);
    if (publish && fs.existsSync(draft)) fs.unlinkSync(draft);
    return Response.json(post);
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Gagal menyimpan." },
      { status: 400 },
    );
  }
}
