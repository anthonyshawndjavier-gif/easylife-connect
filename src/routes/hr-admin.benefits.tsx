import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/hr-admin/benefits")({
  head: () => pageHead("Manage benefits", "Add, edit and archive sample benefits."),
  component: () => (
    <PendingPage title="Manage benefits" description="Add, edit and archive sample benefits." />
  ),
});
