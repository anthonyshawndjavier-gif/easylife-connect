import { createServerFn } from "@tanstack/react-start";
import { getCookies, setCookie } from "@tanstack/start-server-core";
import { createServerClient } from "@supabase/ssr";

import { getSupabaseEnv } from "@/lib/supabase/env";
import type { WorkspaceId } from "@/lib/workspaces";

export type AppRole = "employee" | "store_admin" | "hr_admin" | "system_admin";

const ROLE_WORKSPACES: Record<AppRole, WorkspaceId[]> = {
  employee: ["employee"],
  store_admin: ["employee", "store-admin"],
  hr_admin: ["employee", "hr-admin"],
  system_admin: ["employee", "store-admin", "hr-admin", "system-admin"],
};

export const PUBLIC_WORKSPACES: WorkspaceId[] = ["customer", "kiosk"];

export function isAppRole(value: unknown): value is AppRole {
  return (
    value === "employee" ||
    value === "store_admin" ||
    value === "hr_admin" ||
    value === "system_admin"
  );
}

export function hasWorkspaceAccess(roles: AppRole[], workspace: WorkspaceId): boolean {
  if (PUBLIC_WORKSPACES.includes(workspace)) return true;
  return roles.some((role) => ROLE_WORKSPACES[role].includes(workspace));
}

export function accessibleWorkspaces(roles: AppRole[] | AppRole | null): WorkspaceId[] {
  const roleList = Array.isArray(roles) ? roles : roles ? [roles] : [];
  return [...new Set([...PUBLIC_WORKSPACES, ...roleList.flatMap((role) => ROLE_WORKSPACES[role])])];
}

export function rolesFromRows(rows: unknown): AppRole[] {
  if (!Array.isArray(rows)) return [];
  const roles: AppRole[] = [];
  for (const row of rows) {
    const roleName = (row as { roles?: { name?: unknown } | null })?.roles?.name;
    if (typeof roleName === "string" && isAppRole(roleName) && !roles.includes(roleName)) {
      roles.push(roleName);
    }
  }
  return roles;
}

export async function fetchClientRoles(supabase: {
  auth: { getUser: () => Promise<{ data: { user: { id: string } | null } }> };
  from: (table: string) => {
    select: (columns: string) => {
      eq: (column: string, value: string) => Promise<{ data: unknown }>;
    };
  };
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { userId: null, roles: [] as AppRole[] };

  const { data } = await supabase.from("user_roles").select("roles(name)").eq("user_id", user.id);
  return { userId: user.id, roles: rolesFromRows(data) };
}

export const getServerUserRoles = createServerFn({ method: "GET" }).handler(async () => {
  const { VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY } = getSupabaseEnv();
  const cookies = getCookies();

  const supabase = createServerClient(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return Object.entries(cookies).map(([name, value]) => ({ name, value }));
      },
      setAll(cookieList) {
        cookieList.forEach(({ name, value, options }) => {
          setCookie(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { userId: null, roles: [] as AppRole[] };

  const { data } = await supabase.from("user_roles").select("roles(name)").eq("user_id", user.id);
  return { userId: user.id, roles: rolesFromRows(data) };
});
