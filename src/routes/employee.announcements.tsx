import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/announcements")({
  head: () => pageHead("Announcements", "Sample company updates."),
  component: () => <PendingPage title="Announcements" description="Sample company updates." />,
});
