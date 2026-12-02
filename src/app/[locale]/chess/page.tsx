import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { getChessStats } from "@/lib/chess";
import { pageMetadata } from "@/lib/seo";

function countryFlag(code: string) {
  return code.replace(
    /[A-Z]/g,
    (letter) => String.fromCodePoint(127397 + letter.charCodeAt(0)),
  );
}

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
    path: "/chess",
    title: dict.sections.chess.title,
    description: dict.chess.lead,
  });
}

export default async function ChessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "fr";
  const dict = getDictionary(locale);
  const chess = dict.chess;

  const stats = await getChessStats();
  const dateFormatter = new Intl.DateTimeFormat(
    locale === "fr" ? "fr-FR" : "en-US",
    { dateStyle: "medium" },
  );

  const countryLabel =
    stats?.countryCode && /^[A-Z]{2}$/.test(stats.countryCode)
      ? `${countryFlag(stats.countryCode)} ${stats.countryCode}`
      : "—";

  const totalCards = stats
    ? [
        { label: chess.totalGames, value: stats.totals.games },
        { label: chess.totalWins, value: stats.totals.wins },
        { label: chess.totalLosses, value: stats.totals.losses },
        { label: chess.totalDraws, value: stats.totals.draws },
      ]
    : [];

  return (
    <>
      <PageHeader
        eyebrow={chess.eyebrow}
        title={chess.title}
        accent={chess.accent}
        lead={chess.lead}
      />

      <Section>
        <Container>
          {stats ? (
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <aside className="lg:col-span-4">
                <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-3xl leading-none text-accent"
                    >
                      ♞
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        {chess.profileLabel}
                      </p>
                      <a
                        href={stats.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block truncate text-lg font-medium transition-colors hover:text-accent"
                      >
                        {stats.username} ↗
                      </a>
                    </div>
                  </div>

                  <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-line/70 pt-5">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        {chess.countryLabel}
                      </dt>
                      <dd className="mt-1.5 text-sm text-ink">{countryLabel}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        {chess.followersLabel}
                      </dt>
                      <dd className="mt-1.5 text-sm text-ink">
                        {stats.followers ?? "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        {chess.joinedLabel}
                      </dt>
                      <dd className="mt-1.5 text-sm text-ink">
                        {stats.joinedAt
                          ? dateFormatter.format(new Date(stats.joinedAt))
                          : "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        {chess.lastOnlineLabel}
                      </dt>
                      <dd className="mt-1.5 text-sm text-ink">
                        {stats.lastOnlineAt
                          ? dateFormatter.format(new Date(stats.lastOnlineAt))
                          : "—"}
                      </dd>
                    </div>
                  </dl>
                </div>
              </aside>

              <div className="lg:col-span-8">
                <Eyebrow>{chess.totalsEyebrow}</Eyebrow>
                <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                  {chess.totalsTitle}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                  {chess.totalsIntro}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line/60 sm:grid-cols-4">
                  {totalCards.map((card) => (
                    <div key={card.label} className="bg-surface/80 p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        {card.label}
                      </p>
                      <p className="mt-3 font-mono text-3xl tracking-tight text-ink">
                        {card.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-xl rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
              <h2 className="text-lg font-medium">{chess.emptyTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {chess.emptyBody}
              </p>
              <div className="mt-6">
                <ButtonLink href="https://www.chess.com/member/abdosrad07" external>
                  {chess.ctaProfile}
                </ButtonLink>
              </div>
            </div>
          )}
        </Container>
      </Section>

      {stats ? (
        <Section className="bg-surface/20">
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow>{chess.ratingsEyebrow}</Eyebrow>
                <h2 className="mt-5 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl">
                  {chess.ratingsTitle}
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                {chess.ratingsIntro}
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stats.ratings.map((rating) => {
                const games = rating.wins + rating.losses + rating.draws;

                return (
                  <article
                    key={rating.mode}
                    className="rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40 hover:bg-surface-2"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-medium">
                        {chess.modes[rating.mode]}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        {games} {chess.gamesLabel}
                      </span>
                    </div>

                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="font-mono text-4xl tracking-tight text-ink">
                        {rating.rating}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        {chess.ratingLabel}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-4 text-xs text-muted">
                      <span>
                        {chess.bestLabel}: {rating.best ?? "—"}
                      </span>
                      <span className="font-mono">
                        {chess.winsShort} {rating.wins} · {chess.lossesShort}{" "}
                        {rating.losses} · {chess.drawsShort} {rating.draws}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section>
        <Container>
          <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-7">
            <h2 className="text-lg font-medium">{chess.noteTitle}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {chess.noteBody}
            </p>
          </div>

          <div className="mt-6 grid gap-10 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Eyebrow>{chess.ctaEyebrow}</Eyebrow>
              <h2 className="mt-5 text-balance text-2xl font-medium sm:text-3xl">
                {chess.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {chess.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-self-end">
              <ButtonLink href="https://www.chess.com/member/abdosrad07" external>
                {chess.ctaProfile}
              </ButtonLink>
              <ButtonLink href={`/${locale}/contact`} variant="ghost">
                {chess.ctaContact}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
