"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");

  return (
    <nav
      aria-label={label}
      className="flex items-center rounded-full border border-line p-1"
    >
      {locales.map((item) => {
        const active = item === locale;

        return (
          <Link
            key={item}
            href={`/${item}${rest}`}
            hrefLang={item}
            aria-current={active ? "page" : undefined}
            className={`relative rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
              active ? "text-on-accent" : "text-muted hover:text-ink"
            }`}
          >
            {active ? (
              <motion.span
                layoutId="language-pill"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            ) : null}
            <span className="relative z-10">{item}</span>
          </Link>
        );
      })}
    </nav>
  );
}
