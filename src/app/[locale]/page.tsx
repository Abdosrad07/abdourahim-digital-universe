import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { type PlannedSection } from "@/i18n/sections";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

const HOME_MODULES: PlannedSection[] = [
  "journey",
  "projects",
  "github",
  "lab",
  "beyond",
  "chess",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  return {
    ...pageMetadata({
      locale,
      title: dict.meta.title,
      description: dict.meta.description,
    }),
    title: { absolute: dict.meta.title },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line/60">
        <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
        <Container className="relative py-20 sm:py-28 lg:py-32">
          <div className="grid items-end gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>{dict.home.eyebrow}</Eyebrow>
              <h1 className="mt-7 text-[clamp(3rem,8.5vw,6.75rem)] font-medium leading-[0.92] tracking-[-0.045em]">
                {dict.home.heroName}
                <span className="mt-2 block font-serif text-[0.6em] font-normal italic tracking-[-0.02em] text-ink-dim">
                  {dict.home.heroAccent}
                </span>
              </h1>
              <p className="mt-9 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                {dict.home.heroLead}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href={`/${locale}/journey`}>{dict.home.ctaJourney}</ButtonLink>
                <ButtonLink href={GITHUB_URL} external variant="ghost">
                  {dict.home.ctaGithub}
                </ButtonLink>
              </div>
            </div>

            <div className="w-full max-w-sm lg:col-span-5 lg:justify-self-end">
              <dl className="overflow-hidden rounded-2xl border border-line bg-surface/70 backdrop-blur">
                <div className="flex items-start justify-between gap-6 border-b border-line/70 px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {dict.home.metaFormationLabel}
                  </dt>
                  <dd className="text-right text-sm text-ink">
                    {dict.home.metaFormationValue}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-6 border-b border-line/70 px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {dict.home.metaFocusLabel}
                  </dt>
                  <dd className="text-right text-sm text-ink">{dict.home.metaFocusValue}</dd>
                </div>
                <div className="flex items-start justify-between gap-6 px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {dict.home.metaLinksLabel}
                  </dt>
                  <dd className="text-right text-sm text-ink">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      GitHub
                    </a>
                    <span aria-hidden className="mx-1.5 text-muted">
                      ·
                    </span>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      LinkedIn
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{dict.home.focusEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {dict.home.focusTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {dict.home.focusIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line/60 sm:grid-cols-3">
            {dict.home.focus.map((item) => (
              <article
                key={item.index}
                className="group bg-surface/80 p-6 transition-colors hover:bg-surface-2 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-accent">{item.index}</span>
                  <Badge>{item.tag}</Badge>
                </div>
                <h3 className="mt-8 text-lg font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-surface/20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{dict.home.universeEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {dict.home.universeTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {dict.home.universeIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_MODULES.map((key, index) => {
              const section = dict.sections[key];

              return (
                <Link
                  key={key}
                  href={`/${locale}/${key}`}
                  className="group flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40 hover:bg-surface-2"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Badge>
                      {key === "journey" ||
                      key === "projects" ||
                      key === "github" ||
                      key === "beyond" ||
                      key === "chess" ||
                      key === "lab"
                        ? dict.common.live
                        : dict.common.comingSoon}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">{section.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {section.description}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="font-mono text-xs text-muted transition-colors group-hover:text-accent"
                  >
                    ↗
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <span aria-hidden className="mx-auto block h-px w-12 bg-accent/60" />
            <blockquote className="mt-8 text-balance font-serif text-3xl italic leading-tight text-ink sm:text-5xl">
              “{dict.home.philosophy}”
            </blockquote>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted">
              {dict.home.philosophyNote}
            </p>
          </div>
        </Container>
      </Section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Eyebrow>{dict.home.consoleEyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-2xl font-medium sm:text-3xl">
                {dict.home.consoleTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {dict.home.consoleBody}
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <ButtonLink href="/admin/media" variant="ghost">
                {dict.home.consoleCta}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
