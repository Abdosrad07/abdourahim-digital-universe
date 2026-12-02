import { headers } from "next/headers";

import { NotFoundContent } from "@/components/site/not-found-content";
import { getDictionary } from "@/i18n";
import { defaultLocale, type Locale } from "@/i18n/config";

export default async function LocaleNotFound() {
  const requestHeaders = await headers();
  const locale: Locale = requestHeaders.get("x-locale") === "en" ? "en" : defaultLocale;
  const dict = getDictionary(locale);

  return <NotFoundContent locale={locale} dict={dict} />;
}
