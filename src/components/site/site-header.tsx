import Link from "next/link";

import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

import { LanguageSwitcher } from "./language-switcher";
import { NavLinks } from "./nav-links";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/journey`, label: dict.nav.journey },
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/github`, label: dict.nav.github },
    { href: `/${locale}/beyond`, label: dict.nav.beyond },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-canvas/75 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="group flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full border border-line font-mono text-[11px] text-accent transition-colors group-hover:border-accent/50">
            AN
          </span>
          <span className="text-sm font-medium tracking-tight">Abdourahim</span>
        </Link>

        <NavLinks items={items} label={dict.common.menu} />

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={dict.common.language} />

          <details className="relative md:hidden">
            <summary className="flex cursor-pointer list-none items-center rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted [&::-webkit-details-marker]:hidden">
              {dict.common.menu}
            </summary>
            <div className="absolute right-0 top-11 z-50 w-52 overflow-hidden rounded-xl border border-line bg-surface shadow-2xl">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block border-b border-line/60 px-4 py-3 text-sm text-ink-dim transition-colors last:border-b-0 hover:bg-surface-2 hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
