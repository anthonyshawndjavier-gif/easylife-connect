import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/tasks")({
  head: () => pageHead("My tasks", "Personal tasks and reminders."),
  component: () => <PendingPage title="My tasks" description="Personal tasks and reminders." />,
});
