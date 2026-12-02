import Link from "next/link";
import { redirect } from "next/navigation";

import { getAdminUser } from "@/lib/auth";
import { listPhotos, signPhoto, type PhotoObject } from "@/lib/photography";

export const dynamic = "force-dynamic";

const FOLDER_META: Record<string, string> = {
  portraits: "Portraits",
  "academic-lab": "Laboratoire académique",
  racine: "Autres",
};

type SignedPhoto = PhotoObject & { url: string };

function formatSize(bytes: number | null): string {
  if (bytes === null) return "taille inconnue";
  if (bytes < 1024) return `${bytes} o`;
  return `${Math.round(bytes / 1024)} Ko`;
}

export default async function MediaPage() {
  const user = await getAdminUser();
  if (!user) {
    redirect("/admin/login");
  }

  let photos: SignedPhoto[] = [];
  let loadError: string | null = null;

  try {
    const objects = await listPhotos();
    photos = await Promise.all(
      objects.map(async (photo) => ({ ...photo, url: await signPhoto(photo.path) })),
    );
  } catch {
    loadError = "Impossible de charger le bucket photography pour le moment.";
  }

  const groups = new Map<string, SignedPhoto[]>();
  for (const photo of photos) {
    const list = groups.get(photo.folder) ?? [];
    list.push(photo);
    groups.set(photo.folder, list);
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Console média</p>
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Photographies privées</h1>
          <p className="mt-2 text-sm text-muted">
            Connecté en tant que <span className="text-ink">{user.email}</span>
          </p>
        </div>
        <form action="/api/auth/logout" method="post">
          <button
            type="submit"
            className="rounded-lg border border-line px-4 py-2 text-sm text-muted transition hover:border-danger/40 hover:text-danger"
          >
            Se déconnecter
          </button>
        </form>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span className="rounded-full border border-line bg-surface px-3 py-1">
          {photos.length} photo{photos.length > 1 ? "s" : ""}
        </span>
        <span className="rounded-full border border-line bg-surface px-3 py-1">
          bucket privé · URLs signées 5 min
        </span>
        <span className="rounded-full border border-line bg-surface px-3 py-1">
          salle télécom exclue
        </span>
      </div>

      {loadError ? (
        <p
          role="alert"
          className="mt-8 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {loadError}
        </p>
      ) : null}

      {!loadError && photos.length === 0 ? (
        <p className="mt-12 rounded-lg border border-dashed border-line px-4 py-10 text-center text-sm text-muted">
          Aucune photo dans le bucket.
        </p>
      ) : null}

      <div className="mt-10 space-y-12">
        {[...groups.entries()].map(([folder, items]) => (
          <section key={folder}>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-lg font-medium">{FOLDER_META[folder] ?? folder}</h2>
              <span className="text-xs text-muted">{items.length} fichier(s)</span>
            </div>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {items.map((photo) => (
                <li
                  key={photo.path}
                  className="group overflow-hidden rounded-xl border border-line bg-surface"
                >
                  <a
                    href={photo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block aspect-[3/4] overflow-hidden bg-surface-2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={photo.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
                  <div className="space-y-1 px-3 py-3">
                    <p className="truncate text-xs font-medium" title={photo.name}>
                      {photo.name}
                    </p>
                    <p className="text-[11px] text-muted">
                      {formatSize(photo.size)} · {photo.folder}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-12 text-xs text-muted">
        URLs renouvelées à chaque rechargement.{" "}
        <Link href="/" className="text-accent underline-offset-4 hover:underline">
          Retour à l&apos;accueil
        </Link>
      </p>
    </main>
  );
}
