import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`border-b border-line/50 py-20 sm:py-28 ${className}`}>
      {children}
    </section>
  );
}
