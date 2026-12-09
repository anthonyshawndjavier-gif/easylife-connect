import { Outlet, createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/store-admin")({
  component: () => (
    <AppShell workspace="store-admin">
      <Outlet />
    </AppShell>
  ),
});
