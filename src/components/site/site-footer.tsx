import Link from "next/link";

import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const universe = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/journey`, label: dict.nav.journey },
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/github`, label: dict.nav.github },
    { href: `/${locale}/beyond`, label: dict.nav.beyond },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-line/60">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="max-w-md font-serif text-2xl italic leading-snug text-ink-dim sm:text-3xl">
              {dict.footer.tagline}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {dict.footer.legal}
            </p>
          </div>

          <nav aria-label={dict.footer.universe} className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              {dict.footer.universe}
            </p>
            <ul className="mt-5 space-y-2.5">
              {universe.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-dim transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              {dict.footer.elsewhere}
            </p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-dim transition-colors hover:text-accent"
                >
                  GitHub <span aria-hidden>↗</span>
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-dim transition-colors hover:text-accent"
                >
                  LinkedIn <span aria-hidden>↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Abdourahim. {dict.footer.rights}
          </p>
          <Link
            href="/admin/media"
            className="font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-accent"
          >
            {dict.common.openConsole} →
          </Link>
        </div>
      </Container>
    </footer>
  );
}
