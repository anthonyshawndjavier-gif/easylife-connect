import { Outlet, createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/employee")({
  component: () => (
    <AppShell workspace="employee">
      <Outlet />
    </AppShell>
  ),
});
