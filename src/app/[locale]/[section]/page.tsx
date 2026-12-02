import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/ui/page-header";
import { getDictionary } from "@/i18n";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { isPlannedSection, plannedSections } from "@/i18n/sections";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; section: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    plannedSections
      .filter(
        (section) =>
          section !== "journey" &&
          section !== "projects" &&
          section !== "github" &&
          section !== "competitions" &&
          section !== "beyond" &&
          section !== "chess" &&
          section !== "lab",
      )
      .map((section) => ({ locale, section })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, section: rawSection } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";

  if (!isPlannedSection(rawSection)) {
    return {};
  }

  const dict = getDictionary(locale);
  const section = dict.sections[rawSection];

  return pageMetadata({
    locale,
    path: `/${rawSection}`,
    title: section.title,
    description: section.description,
  });
}

export default async function PlannedSectionPage({ params }: Props) {
  const { locale: rawLocale, section: rawSection } = await params;

  if (!isLocale(rawLocale) || !isPlannedSection(rawSection)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const section = dict.sections[rawSection];

  return (
    <>
      <PageHeader
        eyebrow={section.title}
        title={dict.placeholder.eyebrow}
        lead={section.description}
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-xl rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
            <Eyebrow>{dict.common.comingSoon}</Eyebrow>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {dict.placeholder.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/${locale}`}>{dict.placeholder.cta}</ButtonLink>
              <ButtonLink href="/admin/media" variant="ghost">
                {dict.common.openConsole}
              </ButtonLink>
            </div>
            <p className="mt-6 text-xs text-muted">{dict.placeholder.console}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
