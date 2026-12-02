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
    path: "/projects",
    title: dict.nav.projects,
    description: dict.projects.lead,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const projects = dict.projects;

  return (
    <>
      <PageHeader
        eyebrow={projects.eyebrow}
        title={projects.title}
        accent={projects.accent}
        lead={projects.lead}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>{projects.featuredEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {projects.featuredTitle}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
                {projects.featuredIntro}
              </p>
            </div>
            <aside className="lg:col-span-5 lg:justify-self-end">
              <div className="max-w-md rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {projects.statusLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                  {projects.statusNote}
                </p>
              </div>
            </aside>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line/60 lg:grid-cols-2">
            {projects.items.map((project) => (
              <article
                key={project.name}
                className="group flex flex-col justify-between gap-10 bg-surface/80 p-6 transition-colors hover:bg-surface-2 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Badge tone="accent">{project.tag}</Badge>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-medium tracking-tight sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-muted">{project.stack}</span>
                  <div className="flex items-center gap-5">
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
                      >
                        {projects.demoLabel} ↗
                      </a>
                    ) : null}
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-ink transition-colors group-hover:text-accent"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-surface/20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{projects.moreEyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                {projects.moreTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {projects.moreIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.more.map((project) => (
              <article
                key={project.name}
                className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40 hover:bg-surface-2"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {project.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-medium">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
                    >
                      {projects.demoLabel} ↗
                    </a>
                  ) : null}
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-ink transition-colors hover:text-accent"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Eyebrow>{projects.ctaEyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-2xl font-medium sm:text-3xl">
                {projects.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {projects.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-self-end">
              <ButtonLink href={GITHUB_URL} external>
                {projects.ctaGithub}
              </ButtonLink>
              <ButtonLink href={`/${locale}/contact`} variant="ghost">
                {projects.ctaContact}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
