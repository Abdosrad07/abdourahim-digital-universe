import type { Metadata } from "next";

import { NotFoundContent } from "@/components/site/not-found-content";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  return {
    title: dict.notFound.title,
    robots: { index: false, follow: false },
  };
}

export default async function NotFoundPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  return <NotFoundContent locale={locale} dict={dict} />;
}
