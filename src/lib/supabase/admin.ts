import "server-only";

import { createClient } from "@supabase/supabase-js";

import { getServiceRoleKey, SUPABASE_URL } from "@/lib/env";

export function createAdminClient() {
  return createClient(SUPABASE_URL, getServiceRoleKey(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
