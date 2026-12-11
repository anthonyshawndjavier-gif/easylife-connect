import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/hr-admin/announcements")({
  head: () => pageHead("Manage announcements", "Add, edit and archive sample announcements."),
  component: () => (
    <PendingPage
      title="Manage announcements"
      description="Add, edit and archive sample announcements."
    />
  ),
});
