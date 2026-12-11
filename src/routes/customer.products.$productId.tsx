import { createFileRoute } from "@tanstack/react-router";

import { ProductDetailView } from "@/components/shopper/views";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/products/$productId")({
  head: () =>
    pageHead("Product location", "Where to find this sample product in the selected demo store."),
  component: ProductPage,
});

function ProductPage() {
  const { productId } = Route.useParams();
  return <ProductDetailView mode="customer" productId={productId} />;
}
