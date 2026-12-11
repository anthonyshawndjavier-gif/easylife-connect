import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { BranchPicker } from "@/components/shopper/branch-picker";
import { QuickActions } from "@/components/shopper/quick-actions";
import { ProductCard } from "@/components/shopper/views";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/demo-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/")({
  head: () =>
    pageHead("Customer home", "Find products, sections and facilities in the selected demo store."),
  component: CustomerHome,
});

function CustomerHome() {
  const { state } = useDemo();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10">
        <p className="text-sm font-medium text-muted-foreground">Hello, Alex (demo customer)</p>
        <h1 className="mt-2 max-w-2xl text-4xl font-semibold text-balance sm:text-5xl">
          What are you looking for today?
        </h1>
        <form
          role="search"
          className="mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            void navigate({ to: "/customer/products", search: q.trim() ? { q: q.trim() } : {} });
          }}
        >
          <div className="relative min-w-0 flex-1">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search for a product"
              placeholder="Try “coffee”, “earbuds” or “towel”"
              className="h-14 w-full rounded-full border border-input bg-background pr-5 pl-13 text-base outline-hidden placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </div>
          <Button type="submit" size="lg" className="h-14 rounded-full px-8 text-base">
            Search
          </Button>
        </form>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">Your store</span>
          <BranchPicker />
        </div>
      </section>

      <section aria-labelledby="quick-actions">
        <h2 id="quick-actions" className="mb-4 text-xl font-semibold">
          Quick actions
        </h2>
        <QuickActions mode="customer" />
      </section>

      <section aria-labelledby="popular">
        <h2 id="popular" className="mb-4 text-xl font-semibold">
          Popular lookups
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {state.products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} mode="customer" />
          ))}
        </div>
      </section>
    </div>
  );
}
