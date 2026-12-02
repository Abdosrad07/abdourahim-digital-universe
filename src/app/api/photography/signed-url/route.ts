import { NextResponse } from "next/server";

import { getAdminUser } from "@/lib/auth";
import { signPhoto } from "@/lib/photography";

export async function POST(request: Request) {
  const user = await getAdminUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  const path =
    typeof payload === "object" && payload !== null && "path" in payload
      ? String((payload as { path: unknown }).path)
      : "";

  if (!path) {
    return NextResponse.json({ error: "Chemin manquant" }, { status: 400 });
  }

  try {
    const signedUrl = await signPhoto(path, 300);
    return NextResponse.json({ signedUrl, expiresIn: 300 });
  } catch {
    return NextResponse.json({ error: "Photo non autorisée" }, { status: 403 });
  }
}
