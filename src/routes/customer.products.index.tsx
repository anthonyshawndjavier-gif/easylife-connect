import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PageHeader } from "@/components/common";
import { ProductSearchView } from "@/components/shopper/views";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/products/")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () =>
    pageHead(
      "Find a product",
      "Search the sample catalogue and see which store section each product is in.",
    ),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <div>
      <PageHeader
        title="Find a product"
        description="Search the sample catalogue to see which section a product is in."
      />
      <ProductSearchView
        mode="customer"
        q={search.q ?? ""}
        category={search.category ?? ""}
        onChange={(next) =>
          navigate({
            to: ".",
            replace: true,
            search: {
              ...(next.q ? { q: next.q } : {}),
              ...(next.category ? { category: next.category } : {}),
            },
          })
        }
      />
    </div>
  );
}
