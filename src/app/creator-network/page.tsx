import type { Metadata } from "next";
import { CreatorForm } from "@/studio/creators/form";
const title = "Join our AI Creator Network";
const description =
  "Tell us what you make, where you publish, and what you charge. We’ll reach out when a campaign fits your content and audience.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/creator-network" },
  openGraph: { title, description, locale: "en_US" },
  twitter: { title, description },
};
export default function Page() {
  return <CreatorForm title={title} intro={description} />;
}
