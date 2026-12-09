import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/")({
  head: () => pageHead("Employee dashboard", "Tasks, benefit highlights and announcements at a glance."),
  component: () => <PendingPage title="Employee dashboard" description="Tasks, benefit highlights and announcements at a glance." />,
});
