import { Outlet, createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/system-admin")({
  component: () => (
    <AppShell workspace="system-admin">
      <Outlet />
    </AppShell>
  ),
});
