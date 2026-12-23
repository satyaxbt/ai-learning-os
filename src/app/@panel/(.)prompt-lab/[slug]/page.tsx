import { Panel } from "@/studio/browse";
import { Detail } from "@/studio/detail";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Panel>
      <Detail promptOnly id={(await params).slug} />
    </Panel>
  );
}
