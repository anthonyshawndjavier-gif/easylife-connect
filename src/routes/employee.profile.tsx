import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/profile")({
  head: () => pageHead("Profile", "Fictional demo employee profile."),
  component: () => <PendingPage title="Profile" description="Fictional demo employee profile." />,
});
