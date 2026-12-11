import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseEnv } from "./env";

export function createSupabaseBrowserClient() {
  const { VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY } = getSupabaseEnv();
  return createBrowserClient(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY);
}
