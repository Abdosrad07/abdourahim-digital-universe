import type { Metadata } from "next";

import type { Locale } from "@/i18n/config";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3100");

type PageMetadataInput = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
};

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
}: PageMetadataInput): Metadata {
  const languages = {
    fr: `/fr${path}`,
    en: `/en${path}`,
    "x-default": `/fr${path}`,
  };

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages,
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${path}`,
      siteName: "Abdourahim Digital Universe",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
