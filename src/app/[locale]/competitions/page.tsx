import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { GITHUB_URL } from "@/lib/links";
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
    path: "/competitions",
    title: dict.sections.competitions.title,
    description: dict.competitions.lead,
  });
}

export default async function CompetitionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const competitions = dict.competitions;

  return (
    <>
      <PageHeader
        eyebrow={competitions.eyebrow}
        title={competitions.title}
        accent={competitions.accent}
        lead={competitions.lead}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>{competitions.registryEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {competitions.registryTitle}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
                {competitions.registryIntro}
              </p>
            </div>
            <aside className="lg:col-span-5 lg:justify-self-end">
              <div className="max-w-md rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {competitions.statusLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                  {competitions.statusNote}
                </p>
              </div>
            </aside>
          </div>

          <ol className="mt-14 overflow-hidden rounded-2xl border border-line bg-line/60">
            {competitions.items.map((item, index) => (
              <li
                key={`${item.name}-${index}`}
                className="grid gap-4 border-b border-line/60 bg-surface/80 px-6 py-6 last:border-b-0 md:grid-cols-12 md:items-center md:gap-6 md:px-8"
              >
                <span className="font-mono text-sm text-accent md:col-span-2">
                  {item.year}
                </span>
                <div className="md:col-span-7">
                  <h2 className="text-lg font-medium tracking-tight">{item.name}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
                <div className="md:col-span-3 md:justify-self-end">
                  <Badge>{item.tag}</Badge>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="bg-surface/20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{competitions.rulesEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {competitions.rulesTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {competitions.rulesIntro}
            </p>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line/60 md:grid-cols-3">
            {competitions.rules.map((rule, index) => (
              <li key={rule.title} className="bg-surface/80 p-6 sm:p-7">
                <span className="font-mono text-[11px] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-medium">{rule.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{rule.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Eyebrow>{competitions.ctaEyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-2xl font-medium sm:text-3xl">
                {competitions.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {competitions.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-self-end">
              <ButtonLink href={`/${locale}/journey`}>
                {competitions.ctaJourney}
              </ButtonLink>
              <ButtonLink href={GITHUB_URL} external variant="ghost">
                {competitions.ctaGithub}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
