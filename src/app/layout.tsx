import type { Metadata } from "next";
import "./globals.css";
import "../studio/theme.css";
import "../studio/discover.css";
import "../studio/showcase.css";

import { Shell } from "@/studio/controls";
import { catalog } from "@/studio/catalog";
const description =
  "Belajar AI dari nol, cari arti istilah, dan temukan prompt, tools, skill, MCP, serta alur kerja untuk proyekmu.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.nurailabs.xyz",
  ),
  title: {
    default: "NuraiLabs · Belajar AI Praktis",
    template: "%s · NuraiLabs",
  },
  applicationName: "NuraiLabs",
  description,
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "NuraiLabs · Belajar AI Praktis",
    description,
    siteName: "NuraiLabs",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1254,
        height: 1254,
        alt: "NuraiLabs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NuraiLabs · Belajar AI Praktis",
    description,
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
  panel,
}: {
  children: React.ReactNode;
  panel: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Shell
          cards={catalog.map((card) => ({
            ...card,
            summary: card.type === "Glosarium" ? undefined : card.summary,
          }))}
        >
          {children}
          {panel}
        </Shell>
      </body>
    </html>
  );
}
