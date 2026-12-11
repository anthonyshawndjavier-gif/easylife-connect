import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/store-admin/facilities")({
  head: () => pageHead("Manage facilities", "Edit the sample store facilities."),
  component: () => (
    <PendingPage title="Manage facilities" description="Edit the sample store facilities." />
  ),
});
