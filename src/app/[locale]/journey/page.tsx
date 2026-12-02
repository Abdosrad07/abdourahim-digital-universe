import type { Metadata } from "next";
import Link from "next/link";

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
    path: "/journey",
    title: dict.nav.journey,
    description: dict.journey.lead,
  });
}

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const journey = dict.journey;

  return (
    <>
      <PageHeader
        eyebrow={journey.eyebrow}
        title={journey.title}
        accent={journey.accent}
        lead={journey.lead}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>{journey.chaptersEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {journey.chaptersTitle}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
                {journey.chaptersIntro}
              </p>
            </div>
            <aside className="lg:col-span-5 lg:justify-self-end">
              <div className="max-w-md rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {journey.statusLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                  {journey.statusNote}
                </p>
              </div>
            </aside>
          </div>

          <ol className="mt-16">
            {journey.chapters.map((chapter) => (
              <li
                key={chapter.index}
                className="relative grid gap-6 border-l border-line/70 pb-14 pl-8 last:pb-0 md:grid-cols-12 md:gap-10 md:pl-12"
              >
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border border-accent/60 bg-canvas"
                />
                <div className="md:col-span-3">
                  <span className="font-mono text-[11px] text-accent">
                    {chapter.index}
                  </span>
                  <div className="mt-3">
                    <Badge>{chapter.tag}</Badge>
                  </div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {chapter.body}
                  </p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {chapter.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-sm leading-relaxed text-ink-dim"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent/70"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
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
              <Eyebrow>{journey.milestonesEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {journey.milestonesTitle}
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-sm leading-relaxed text-muted">
                {journey.milestonesIntro}
              </p>
              <Link
                href={`/${locale}/competitions`}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent/80"
              >
                {journey.milestonesCta} →
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {journey.milestones.map((milestone) => (
              <article
                key={milestone.title}
                className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface/60 p-6"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {milestone.tag}
                </span>
                <div>
                  <h3 className="text-lg font-medium">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {milestone.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>{journey.principlesEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-md text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {journey.principlesTitle}
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={GITHUB_URL} external>
                  {journey.ctaGithub}
                </ButtonLink>
                <ButtonLink href={`/${locale}/contact`} variant="ghost">
                  {journey.ctaContact}
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line/60">
                {journey.principles.map((principle, index) => (
                  <li key={principle.title} className="bg-surface/80 p-6 sm:p-7">
                    <span className="font-mono text-[11px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 text-lg font-medium">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {principle.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
