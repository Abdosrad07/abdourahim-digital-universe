import "server-only";

import { createAdminClient } from "@/lib/supabase/admin";

export const PHOTO_BUCKET = "photography";

const ALLOWED_PREFIXES = ["portraits/", "academic-lab/"] as const;
const BLOCKED_PREFIXES = ["professional-telecom/"] as const;

export type PhotoObject = {
  path: string;
  name: string;
  folder: string;
  size: number | null;
  updatedAt: string | null;
};

export function isBlockedPhoto(path: string): boolean {
  return BLOCKED_PREFIXES.some((prefix) => path.startsWith(prefix));
}

export function isAllowedPhoto(path: string): boolean {
  if (!path || path.includes("..") || path.startsWith("/") || path.includes("\\")) {
    return false;
  }
  return ALLOWED_PREFIXES.some((prefix) => path.startsWith(prefix)) && !isBlockedPhoto(path);
}

export async function listPhotos(): Promise<PhotoObject[]> {
  const supabase = createAdminClient();
  const { data: entries, error } = await supabase.storage
    .from(PHOTO_BUCKET)
    .list("", { limit: 100, sortBy: { column: "name", order: "asc" } });

  if (error) {
    throw new Error(error.message);
  }

  const photos: PhotoObject[] = [];

  for (const entry of entries ?? []) {
    if (entry.id !== null) {
      if (isAllowedPhoto(entry.name)) {
        photos.push(toPhoto(entry.name, "", entry));
      }
      continue;
    }

    const { data: files, error: folderError } = await supabase.storage
      .from(PHOTO_BUCKET)
      .list(entry.name, { limit: 100, sortBy: { column: "name", order: "asc" } });

    if (folderError) {
      throw new Error(folderError.message);
    }

    for (const file of files ?? []) {
      const path = `${entry.name}/${file.name}`;
      if (file.id !== null && isAllowedPhoto(path)) {
        photos.push(toPhoto(file.name, entry.name, file));
      }
    }
  }

  return photos;
}

function toPhoto(
  name: string,
  folder: string,
  entry: { metadata?: Record<string, unknown> | null; updated_at?: string | null },
): PhotoObject {
  const size = entry.metadata?.size;
  return {
    path: folder ? `${folder}/${name}` : name,
    name,
    folder: folder || "racine",
    size: typeof size === "number" ? size : null,
    updatedAt: entry.updated_at ?? null,
  };
}

export async function signPhoto(path: string, expiresInSeconds = 300): Promise<string> {
  if (!isAllowedPhoto(path)) {
    throw new Error("Photo non autorisée");
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase.storage
    .from(PHOTO_BUCKET)
    .createSignedUrl(path, expiresInSeconds);

  if (error || !data?.signedUrl) {
    throw new Error(error?.message ?? "Signature impossible");
  }
  return data.signedUrl;
}
