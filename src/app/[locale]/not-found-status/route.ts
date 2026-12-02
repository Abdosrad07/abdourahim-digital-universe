import { isLocale } from "@/i18n/config";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "fr";

  const page = await fetch(new URL(`/${locale}/404`, request.url), {
    cache: "no-store",
    headers: { "x-locale": locale },
  });
  const html = await page.text();

  return new Response(html, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex",
    },
  });
}
