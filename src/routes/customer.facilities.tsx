import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/common";
import { FacilitiesView } from "@/components/shopper/views";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/facilities")({
  head: () =>
    pageHead(
      "Store facilities",
      "Cashiers, fitting rooms, customer service, restrooms and entrances in the demo store.",
    ),
  component: () => (
    <div>
      <PageHeader
        title="Find facilities"
        description="Cashiers, fitting rooms, customer service, restrooms and entrances."
      />
      <FacilitiesView mode="customer" />
    </div>
  ),
});
