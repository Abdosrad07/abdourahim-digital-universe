import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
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
    path: "/beyond",
    title: dict.sections.beyond.title,
    description: dict.beyond.lead,
  });
}

export default async function BeyondPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const beyond = dict.beyond;

  return (
    <>
      <PageHeader
        eyebrow={beyond.eyebrow}
        title={beyond.title}
        accent={beyond.accent}
        lead={beyond.lead}
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{beyond.themesEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {beyond.themesTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {beyond.themesIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {beyond.themes.map((theme) => (
              <article
                key={theme.index}
                className="rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40 hover:bg-surface-2 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-accent">{theme.index}</span>
                  <Badge>{theme.tag}</Badge>
                </div>
                <h3 className="mt-8 text-lg font-medium">{theme.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {theme.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-surface/20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>{beyond.linksEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-md text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {beyond.linksTitle}
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                {beyond.linksIntro}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ol className="border-t border-line/70">
                {beyond.links.map((link, index) => (
                  <li
                    key={link.title}
                    className="grid gap-3 border-b border-line/70 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-mono text-[11px] text-accent sm:col-span-2">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-medium">{link.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                        {link.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-line bg-surface/60 p-8 text-center sm:p-10">
            <span aria-hidden className="mx-auto block h-px w-10 bg-accent/60" />
            <h2 className="mt-6 text-xl font-medium tracking-tight sm:text-2xl">
              {beyond.honestTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">
              {beyond.honestBody}
            </p>
          </div>

          <div className="mt-6 grid gap-10 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Eyebrow>{beyond.ctaEyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-2xl font-medium sm:text-3xl">
                {beyond.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {beyond.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-self-end">
              <ButtonLink href={`/${locale}/contact`}>{beyond.ctaContact}</ButtonLink>
              <ButtonLink href={`/${locale}/journey`} variant="ghost">
                {beyond.ctaJourney}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
