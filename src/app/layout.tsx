import type { Metadata } from "next";
import { headers } from "next/headers";

import "./globals.css";

import { fontVariables } from "@/lib/fonts";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abdourahim — Univers personnel",
    template: "%s · Abdourahim",
  },
  description:
    "Plateforme personnelle d'Abdourahim Njimongba Fochivé : réseaux et télécoms, NetDevOps, cloud et IA appliquée.",
  applicationName: "Abdourahim Digital Universe",
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const locale = requestHeaders.get("x-locale") === "en" ? "en" : "fr";

  return (
    <html lang={locale} className={fontVariables}>
      <body className="min-h-dvh font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
