import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Console privée",
    template: "%s · Console privée",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
