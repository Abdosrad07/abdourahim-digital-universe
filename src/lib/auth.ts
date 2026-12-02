import "server-only";

import type { User } from "@supabase/supabase-js";

import { isAdminEmail } from "@/lib/env";
import { createSessionClient } from "@/lib/supabase/server";

export async function getAdminUser(): Promise<User | null> {
  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isAdminEmail(user.email)) {
    return null;
  }
  return user;
}
