import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/system-admin/")({
  head: () => pageHead("System overview", "Demo counts, roles, branches and activity."),
  component: () => (
    <PendingPage title="System overview" description="Demo counts, roles, branches and activity." />
  ),
});
