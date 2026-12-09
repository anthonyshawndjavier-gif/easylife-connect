import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/employee/benefits")({
  head: () => pageHead("Benefits", "Sample benefits directory. Demo content — requires HR validation."),
  component: () => <PendingPage title="Benefits" description="Sample benefits directory. Demo content — requires HR validation." />,
});
