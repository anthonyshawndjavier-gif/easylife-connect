import { createFileRoute } from "@tanstack/react-router";

import { PendingPage } from "@/components/pending-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/store-admin/products")({
  head: () => pageHead("Manage products", "Add, edit and remove sample products."),
  component: () => (
    <PendingPage title="Manage products" description="Add, edit and remove sample products." />
  ),
});
