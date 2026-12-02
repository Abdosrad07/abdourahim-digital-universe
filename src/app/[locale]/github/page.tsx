import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { getPublicRepos } from "@/lib/github";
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
    path: "/github",
    title: dict.sections.github.title,
    description: dict.github.lead,
  });
}

export default async function GithubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const github = dict.github;

  const repos = await getPublicRepos();
  const dateFormatter = new Intl.DateTimeFormat(
    locale === "fr" ? "fr-FR" : "en-US",
    { day: "numeric", month: "short", year: "numeric" },
  );

  const languages = repos
    ? Array.from(
        new Set(
          repos
            .map((repo) => repo.language)
            .filter((language): language is string => Boolean(language)),
        ),
      )
    : [];

  const latestUpdate = repos?.[0]
    ? dateFormatter.format(new Date(repos[0].updatedAt))
    : "—";

  return (
    <>
      <PageHeader
        eyebrow={github.eyebrow}
        title={github.title}
        accent={github.accent}
        lead={github.lead}
      />

      <Section>
        <Container>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line/60 sm:grid-cols-3">
            <div className="bg-surface/80 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {github.statsRepos}
              </p>
              <p className="mt-4 text-3xl font-medium tracking-tight">
                {repos ? repos.length : "—"}
              </p>
            </div>
            <div className="bg-surface/80 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {github.statsLanguages}
              </p>
              <p className="mt-4 text-3xl font-medium tracking-tight">
                {repos ? languages.length : "—"}
              </p>
            </div>
            <div className="bg-surface/80 p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                {github.statsUpdated}
              </p>
              <p className="mt-4 text-lg font-medium tracking-tight">{latestUpdate}</p>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">
            {github.syncedNote}
          </p>

          {repos ? (
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <article
                  key={repo.name}
                  className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40 hover:bg-surface-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        {repo.language ?? github.languageFallback}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {dateFormatter.format(new Date(repo.updatedAt))}
                      </span>
                    </div>
                    <h2 className="mt-4 break-words text-lg font-medium">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-accent"
                      >
                        {repo.name}
                      </a>
                    </h2>
                    {repo.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {repo.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 font-mono text-[11px] text-muted">
                      <span>★ {repo.stars}</span>
                      <span>Forks {repo.forks}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      {repo.homepage ? (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
                        >
                          {github.demoLabel} ↗
                        </a>
                      ) : null}
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-ink transition-colors hover:text-accent"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-14 max-w-xl rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
              <h2 className="text-lg font-medium">{github.emptyTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {github.emptyBody}
              </p>
              <div className="mt-6">
                <ButtonLink href={GITHUB_URL} external>
                  {github.ctaGithub}
                </ButtonLink>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section className="bg-surface/20">
        <Container>
          <div className="grid gap-10 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Eyebrow>{github.ctaEyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-2xl font-medium sm:text-3xl">
                {github.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {github.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-self-end">
              <ButtonLink href={GITHUB_URL} external>
                {github.ctaGithub}
              </ButtonLink>
              <ButtonLink href={`/${locale}/projects`} variant="ghost">
                {github.ctaProjects}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
