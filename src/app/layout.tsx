import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Abdourahim Digital Universe",
    template: "%s · Abdourahim Digital Universe",
  },
  description: "Plateforme personnelle d'Abdourahim — console privée.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-dvh text-ink antialiased">{children}</body>
    </html>
  );
}
