const ERRORS: Record<string, string> = {
  missing: "Renseigne ton email et ton mot de passe.",
  invalid: "Identifiants invalides.",
  forbidden: "Ce compte n'est pas autorisé à administrer la plateforme.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const message = error ? (ERRORS[error] ?? "Connexion impossible.") : null;

  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-accent">Accès restreint</p>
        <h1 className="text-2xl font-semibold">Console administrateur</h1>
        <p className="mt-2 text-sm text-muted">
          Authentification Supabase. Aucune inscription n'est disponible.
        </p>

        {message ? (
          <p
            role="alert"
            className="mt-6 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
          >
            {message}
          </p>
        ) : null}

        <form action="/api/auth/login" method="post" className="mt-8 space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium">
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent transition hover:bg-accent/90"
          >
            Se connecter
          </button>
        </form>
      </div>
    </main>
  );
}
