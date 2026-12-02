import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col justify-between px-6 py-10">
      <header className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-muted">
        <span>Abdourahim Digital Universe</span>
        <span className="rounded-full border border-line px-3 py-1 text-[10px] text-accent">
          Private console
        </span>
      </header>

      <section className="max-w-3xl py-24">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent">Média</p>
        <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-6xl">
          Console privée des photographies.
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted">
          Les photos sont stockées dans le bucket Supabase <code>photography</code>, privé. Les
          URLs signées sont générées côté serveur et expirent au bout de cinq minutes.
        </p>
        <Link
          href="/admin/media"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition hover:bg-accent/20"
        >
          ouvrir la console
          <span aria-hidden>→</span>
        </Link>
      </section>

      <footer className="text-xs text-muted">
        Aucune photo n'est publiée publiquement. La photo en salle télécom reste exclue.
      </footer>
    </main>
  );
}
