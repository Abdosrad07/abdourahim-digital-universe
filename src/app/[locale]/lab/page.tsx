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
    path: "/lab",
    title: dict.sections.lab.title,
    description: dict.lab.lead,
  });
}

export default async function LabPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const lab = dict.lab;

  return (
    <>
      <PageHeader
        eyebrow={lab.eyebrow}
        title={lab.title}
        accent={lab.accent}
        lead={lab.lead}
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{lab.tracksEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {lab.tracksTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {lab.tracksIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {lab.tracks.map((track) => (
              <article
                key={track.index}
                className="flex flex-col rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-accent">{track.index}</span>
                  <Badge>{track.tag}</Badge>
                </div>
                <h3 className="mt-7 text-xl font-medium tracking-tight">
                  {track.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {track.body}
                </p>

                <ul className="mt-7 divide-y divide-line/60 border-t border-line/70">
                  {track.repos.map((repo) => (
                    <li key={repo.name}>
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block py-4"
                      >
                        <span className="flex items-center justify-between gap-4 font-mono text-xs text-ink transition-colors group-hover:text-accent">
                          <span className="break-all">{repo.name}</span>
                          <span aria-hidden className="shrink-0">
                            ↗
                          </span>
                        </span>
                        <span className="mt-1.5 block text-xs leading-relaxed text-muted">
                          {repo.detail}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-surface/20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>{lab.methodEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-md text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {lab.methodTitle}
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                {lab.methodIntro}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ol className="border-t border-line/70">
                {lab.method.map((item, index) => (
                  <li
                    key={item.title}
                    className="grid gap-3 border-b border-line/70 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-mono text-[11px] text-accent sm:col-span-2">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-medium">{item.title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                        {item.body}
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
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>{lab.stackEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {lab.stackTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {lab.stackIntro}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {lab.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-ink-dim"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 grid gap-10 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Eyebrow>{lab.ctaEyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-2xl font-medium sm:text-3xl">
                {lab.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {lab.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-self-end">
              <ButtonLink href={GITHUB_URL} external>
                {lab.ctaGithub}
              </ButtonLink>
              <ButtonLink href={`/${locale}/projects`} variant="ghost">
                {lab.ctaProjects}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
