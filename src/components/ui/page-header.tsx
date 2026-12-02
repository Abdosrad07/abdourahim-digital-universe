import { Container } from "./container";
import { Eyebrow } from "./eyebrow";

export function PageHeader({
  eyebrow,
  title,
  accent,
  lead,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line/60">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <Container className="relative py-20 sm:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl">
          {title}
          {accent ? (
            <span className="mt-3 block font-serif text-[0.72em] italic text-ink-dim">
              {accent}
            </span>
          ) : null}
        </h1>
        {lead ? (
          <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {lead}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
