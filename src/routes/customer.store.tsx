import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/common";
import { StoreInfoView } from "@/components/shopper/views";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/store")({
  head: () =>
    pageHead("Store information", "Fictional demo hours and address for the selected demo store."),
  component: () => (
    <div>
      <PageHeader
        title="Store information"
        description="Demo hours and address — fictional details for this prototype."
      />
      <StoreInfoView mode="customer" />
    </div>
  ),
});
