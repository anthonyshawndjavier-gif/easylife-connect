import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";
import { getServerUserRoles, hasWorkspaceAccess } from "@/lib/rbac";

export const Route = createFileRoute("/system-admin")({
  beforeLoad: async ({ location }) => {
    const { roles, userId } = await getServerUserRoles();
    if (!userId) throw redirect({ to: "/employee/login", search: { redirect: location.pathname } });
    if (!hasWorkspaceAccess(roles, "system-admin")) throw redirect({ to: "/employee" });
  },
  component: () => (
    <AppShell workspace="system-admin">
      <Outlet />
    </AppShell>
  ),
});
