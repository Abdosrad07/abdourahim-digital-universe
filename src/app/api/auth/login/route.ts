import { NextResponse } from "next/server";

import { isAdminEmail } from "@/lib/env";
import { createSessionClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");

  const loginUrl = new URL("/admin/login", request.url);
  if (!email || !password) {
    loginUrl.searchParams.set("error", "missing");
    return NextResponse.redirect(loginUrl, 303);
  }

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    loginUrl.searchParams.set("error", "invalid");
    return NextResponse.redirect(loginUrl, 303);
  }

  if (!isAdminEmail(email)) {
    await supabase.auth.signOut();
    loginUrl.searchParams.set("error", "forbidden");
    return NextResponse.redirect(loginUrl, 303);
  }

  return NextResponse.redirect(new URL("/admin/media", request.url), 303);
}
