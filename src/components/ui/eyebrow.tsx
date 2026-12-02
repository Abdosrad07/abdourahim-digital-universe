import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-accent ${className}`}
    >
      <span aria-hidden className="h-px w-6 bg-accent/60" />
      {children}
    </p>
  );
}
