import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/store-admin/sections")({
  head: () => pageHead("Manage sections", "Edit the sample store sections."),
  component: () => (
    <PendingPage title="Manage sections" description="Edit the sample store sections." />
  ),
});
