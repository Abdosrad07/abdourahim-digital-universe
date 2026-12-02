import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function NotFoundContent({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <Container className="relative flex min-h-[70vh] flex-col justify-center py-24">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-6 text-balance text-4xl font-medium tracking-tight sm:text-6xl">
          {dict.notFound.title}
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
          {dict.notFound.body}
        </p>
        <div className="mt-10">
          <ButtonLink href={`/${locale}`}>{dict.notFound.cta}</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
