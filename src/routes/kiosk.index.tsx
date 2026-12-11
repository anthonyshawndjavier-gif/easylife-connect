import { createFileRoute } from "@tanstack/react-router";

import { QuickActions } from "@/components/shopper/quick-actions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/kiosk/")({
  head: () =>
    pageHead(
      "Kiosk",
      "Touchscreen self-service: find products, browse the store map and facilities.",
    ),
  component: () => (
    <div>
      <h1 className="text-5xl font-semibold text-balance sm:text-6xl">
        How can we help you today?
      </h1>
      <p className="mt-3 mb-10 text-xl text-muted-foreground">Touch an option to begin.</p>
      <QuickActions mode="kiosk" />
    </div>
  ),
});
