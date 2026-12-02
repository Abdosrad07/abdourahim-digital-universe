import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "accent";
}) {
  const styles =
    tone === "accent"
      ? "border-accent/30 bg-accent/10 text-accent"
      : "border-line text-muted";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${styles}`}
    >
      {children}
    </span>
  );
}
