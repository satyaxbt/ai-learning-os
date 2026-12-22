import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { local } from "@/studio/review";
import { posts } from "@/studio/posts";
import Editor from "./editor";
export const metadata = { robots: { index: false } };
export default async function Page() {
  if (
    !local ||
    !/^((127\.0\.0\.1)|localhost)(:\d+)?$/.test(
      (await headers()).get("host") || "",
    )
  )
    notFound();
  return <Editor posts={posts()} />;
}
