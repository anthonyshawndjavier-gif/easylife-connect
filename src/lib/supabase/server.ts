import { createServerClient } from "@supabase/ssr";

import { getSupabaseEnv } from "./env";

export function createSupabaseServerClient(
  getCookies: () => string,
  setCookie: (name: string, value: string) => void,
) {
  const { VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY } = getSupabaseEnv();
  return createServerClient(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return getCookies()
          .split(";")
          .map((c) => c.trim())
          .filter(Boolean)
          .map((c) => {
            const [name, ...rest] = c.split("=");
            return { name, value: rest.join("=") };
          });
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => setCookie(name, value));
      },
    },
  });
}
