import { Outlet, createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/hr-admin")({
  component: () => (
    <AppShell workspace="hr-admin">
      <Outlet />
    </AppShell>
  ),
});
