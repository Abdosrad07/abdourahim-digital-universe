import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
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
    path: "/contact",
    title: dict.nav.contact,
    description: dict.contact.lead,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);

  const channels = [
    {
      name: "GitHub",
      handle: "@Abdosrad07",
      href: GITHUB_URL,
      note: dict.contact.githubNote,
    },
    {
      name: "LinkedIn",
      handle: "Abdourahim Njimongba Fochivé",
      href: LINKEDIN_URL,
      note: dict.contact.linkedinNote,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        lead={dict.contact.lead}
      />

      <Section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((channel) => (
              <a
                key={channel.name}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40 hover:bg-surface-2 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium">{channel.name}</h2>
                  <span
                    aria-hidden
                    className="text-muted transition-colors group-hover:text-accent"
                  >
                    ↗
                  </span>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-muted">{channel.note}</p>
                  <p className="mt-5 font-mono text-[11px] text-ink-dim">{channel.handle}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-dashed border-line px-6 py-5">
            <p className="text-sm text-muted">{dict.contact.formNote}</p>
            <Badge>{dict.common.comingSoon}</Badge>
          </div>
        </Container>
      </Section>
    </>
  );
}
