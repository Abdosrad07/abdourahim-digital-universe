import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  return pageMetadata({
    locale,
    path: "/about",
    title: dict.nav.about,
    description: dict.about.lead,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        lead={dict.about.lead}
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {dict.about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-6">
                <Eyebrow>{dict.about.linksTitle}</Eyebrow>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  {dict.about.linksNote}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href={GITHUB_URL} external variant="ghost">
                    GitHub
                  </ButtonLink>
                  <ButtonLink href={LINKEDIN_URL} external variant="ghost">
                    LinkedIn
                  </ButtonLink>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {dict.about.principlesTitle}
                </p>
                <ol className="mt-6 space-y-5">
                  {dict.about.principles.map((principle, index) => (
                    <li key={principle} className="flex gap-4">
                      <span className="font-mono text-[11px] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed text-ink-dim">
                        {principle}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
