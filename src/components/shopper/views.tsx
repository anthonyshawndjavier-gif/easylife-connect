import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  PackageSearch,
  Phone,
  Search,
  Unplug,
  X,
} from "lucide-react";

import { BACK_LINK_CLASS, DemoTag, EmptyState, Panel } from "@/components/common";
import { FACILITY_ICONS } from "@/components/facility-icon";
import { BranchPicker } from "@/components/shopper/branch-picker";
import { SHOP_PATHS, fixedBranchFor } from "@/components/shopper/paths";
import type { ShopMode } from "@/components/shopper/paths";
import { ProductVisual } from "@/components/shopper/product-visual";
import { Button } from "@/components/ui/button";
import { FACILITY_LABELS } from "@/lib/demo-data";
import type { Product } from "@/lib/demo-data";
import { categoriesOf, findProductSection, searchProducts } from "@/lib/demo-logic";
import { useBranch, useDemo } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product, mode }: { product: Product; mode: ShopMode }) {
  const { branch, sections } = useBranch(fixedBranchFor(mode));
  const section = branch ? findProductSection(product, branch.id, sections) : null;
  const kiosk = mode === "kiosk";
  return (
    <Link
      to={SHOP_PATHS[mode].product}
      params={{ productId: product.id }}
      className="group flex flex-col rounded-2xl border border-border bg-card p-3 shadow-card transition-colors hover:border-foreground/30 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ProductVisual category={product.category} />
      <div className="flex flex-1 flex-col px-1.5 pt-4 pb-2">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {product.category}
        </p>
        <h3
          className={cn(
            "mt-1 font-sans font-semibold tracking-normal",
            kiosk ? "text-xl" : "text-base",
          )}
        >
          {product.name}
        </h3>
        <p
          className={cn(
            "mt-auto flex items-center gap-1.5 pt-3 text-muted-foreground",
            kiosk ? "text-base" : "text-sm",
          )}
        >
          <MapPin aria-hidden className="size-4 shrink-0 text-brand" />
          <span className="truncate">
            {section ? section.name : "Location not set for this branch"}
          </span>
        </p>
      </div>
    </Link>
  );
}

export function ProductSearchView({
  mode,
  q,
  category,
  onChange,
}: {
  mode: ShopMode;
  q: string;
  category: string;
  onChange: (next: { q: string; category: string }) => void;
}) {
  const { state } = useDemo();
  const kiosk = mode === "kiosk";
  const categories = categoriesOf(state.products);
  const results = searchProducts(state.products, q, category || undefined);
  const filtered = q !== "" || category !== "";

  return (
    <div>
      <div className="relative">
        <Search
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
            kiosk ? "left-6 size-7" : "left-5 size-5",
          )}
        />
        <input
          type="search"
          value={q}
          onChange={(e) => onChange({ q: e.target.value, category })}
          placeholder="Search by product, brand or category"
          aria-label="Search products"
          className={cn(
            "w-full rounded-full border border-input bg-card shadow-card outline-hidden placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-ring/30",
            kiosk ? "h-20 pr-8 pl-16 text-2xl" : "h-14 pr-6 pl-13 text-base",
          )}
        />
      </div>

      <div role="group" aria-label="Filter by category" className="mt-4 flex flex-wrap gap-2">
        {["", ...categories].map((c) => {
          const active = c === category;
          return (
            <button
              key={c || "all"}
              type="button"
              aria-pressed={active}
              onClick={() => onChange({ q, category: c })}
              className={cn(
                "cursor-pointer rounded-full border font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                kiosk ? "px-6 py-3.5 text-lg" : "px-4 py-2 text-sm",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {c || "All categories"}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p
          className={cn("text-muted-foreground", kiosk ? "text-lg" : "text-sm")}
          aria-live="polite"
        >
          {results.length} {results.length === 1 ? "product" : "products"} found
        </p>
        {filtered ? (
          <Button
            variant="ghost"
            size={kiosk ? "lg" : "sm"}
            onClick={() => onChange({ q: "", category: "" })}
          >
            <X aria-hidden /> Clear search
          </Button>
        ) : null}
      </div>

      {results.length === 0 ? (
        <EmptyState
          className="mt-4"
          icon={PackageSearch}
          title="No products match your search"
          description="Try a shorter word, a brand name or a different category. This prototype has a small sample catalogue."
          action={
            <Button variant="outline" onClick={() => onChange({ q: "", category: "" })}>
              Show all products
            </Button>
          }
        />
      ) : (
        <div
          className={cn(
            "mt-4 grid gap-4",
            kiosk ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-2 lg:grid-cols-4",
          )}
        >
          {results.map((p) => (
            <ProductCard key={p.id} product={p} mode={mode} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ProductDetailView({ mode, productId }: { mode: ShopMode; productId: string }) {
  const { state } = useDemo();
  const { branch, sections } = useBranch(fixedBranchFor(mode));
  const paths = SHOP_PATHS[mode];
  const kiosk = mode === "kiosk";
  const product = state.products.find((p) => p.id === productId);

  if (!product) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="Product not found"
        description="This sample product may have been removed in the Store Admin demo."
        action={
          <Button asChild>
            <Link to={paths.products}>Back to product search</Link>
          </Button>
        }
      />
    );
  }

  const section = branch ? findProductSection(product, branch.id, sections) : null;

  return (
    <div>
      {kiosk ? null : (
        <Link to={paths.products} className={BACK_LINK_CLASS}>
          <ArrowLeft aria-hidden className="size-4" /> Back to search
        </Link>
      )}
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <ProductVisual category={product.category} className="rounded-2xl border border-border" />
        <div className="min-w-0">
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            {product.category}
          </p>
          <h1
            className={cn(
              "mt-2 font-semibold text-balance",
              kiosk ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
            )}
          >
            {product.name}
          </h1>
          <p className={cn("mt-2 text-muted-foreground", kiosk ? "text-lg" : "text-sm")}>
            {product.brand} · Sample code {product.sku}
          </p>
          <p className={cn("mt-4", kiosk ? "text-xl" : "text-base")}>{product.description}</p>

          <section
            aria-label="Product location"
            className={cn(
              "mt-6 rounded-2xl border p-5 sm:p-6",
              section ? "border-brand/30 bg-brand-soft" : "border-dashed border-border bg-card",
            )}
          >
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MapPin aria-hidden className="size-4 text-brand" />
              Where to find it · {branch?.name ?? "No branch selected"}
            </p>
            {section ? (
              <>
                <p
                  className={cn(
                    "mt-2 font-display font-semibold text-brand",
                    kiosk ? "text-4xl" : "text-3xl",
                  )}
                >
                  {section.name}
                </p>
                <p className={cn("mt-1", kiosk ? "text-lg" : "text-sm")}>{product.shelfHint}</p>
                <Button
                  asChild
                  size="lg"
                  className={cn("mt-5 rounded-full", kiosk && "h-16 px-8 text-lg")}
                >
                  <Link to={paths.map} search={{ focus: section.id }}>
                    Show on store map <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <p className="mt-2 text-xl font-semibold">Location not set for this branch</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  This sample product has no section assigned here yet. Please ask a team member at
                  Customer Service.
                </p>
              </>
            )}
          </section>

          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
            <Unplug aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            <div className="min-w-0 text-sm">
              <p className="font-medium">
                Stock availability:{" "}
                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold">
                  Not connected
                </span>
              </p>
              <p className="mt-1 text-muted-foreground">
                This prototype is not linked to inventory, so it cannot show whether the item is in
                stock.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FacilitiesView({ mode }: { mode: ShopMode }) {
  const { branch, facilities } = useBranch(fixedBranchFor(mode));
  const kiosk = mode === "kiosk";

  if (facilities.length === 0) {
    return (
      <EmptyState
        icon={MapPin}
        title="No facilities listed yet"
        description={`${branch?.name ?? "This branch"} has no sample facilities set up in this prototype.`}
      />
    );
  }

  return (
    <ul className={cn("grid gap-4", kiosk ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}>
      {facilities.map((f) => {
        const Icon = FACILITY_ICONS[f.type];
        return (
          <li
            key={f.id}
            className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground",
                  kiosk ? "size-14" : "size-11",
                )}
              >
                <Icon aria-hidden className={kiosk ? "size-6" : "size-5"} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {FACILITY_LABELS[f.type]}
                </p>
                <h2
                  className={cn(
                    "truncate font-sans font-semibold tracking-normal",
                    kiosk ? "text-2xl" : "text-lg",
                  )}
                >
                  {f.name}
                </h2>
              </div>
            </div>
            <p className={cn("mt-4 flex-1 text-muted-foreground", kiosk ? "text-lg" : "text-sm")}>
              {f.description}
            </p>
            <Button
              asChild
              variant="outline"
              className={cn("mt-5 self-start rounded-full", kiosk && "h-14 px-6 text-lg")}
            >
              <Link
                to={SHOP_PATHS[mode].map}
                search={{ focus: f.id }}
                aria-label={`Show ${f.name} on the map`}
              >
                Show on map <ArrowRight aria-hidden />
              </Link>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

export function StoreInfoView({ mode }: { mode: ShopMode }) {
  const { branch } = useBranch(fixedBranchFor(mode));
  const kiosk = mode === "kiosk";
  if (!branch) return null;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <Panel>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className={cn("font-semibold", kiosk ? "text-3xl" : "text-2xl")}>{branch.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{branch.city}</p>
          </div>
          <DemoTag>Fictional store details</DemoTag>
        </div>
        <dl className={cn("mt-6 space-y-5", kiosk ? "text-lg" : "text-sm")}>
          <div className="flex gap-3">
            <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            <div>
              <dt className="font-semibold">Address</dt>
              <dd className="text-muted-foreground">{branch.address}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd className="text-muted-foreground">{branch.phone}</dd>
            </div>
          </div>
        </dl>
        {mode === "customer" ? (
          <div className="mt-6 border-t border-border pt-5">
            <p className="mb-2 text-sm font-medium">Shopping somewhere else?</p>
            <BranchPicker />
          </div>
        ) : null}
      </Panel>

      <Panel>
        <h2 className={cn("flex items-center gap-2 font-semibold", kiosk ? "text-2xl" : "text-xl")}>
          <Clock aria-hidden className="size-5 text-muted-foreground" /> Demo store hours
        </h2>
        <table className={cn("mt-4 w-full", kiosk ? "text-lg" : "text-sm")}>
          <tbody>
            {branch.hours.map((h) => (
              <tr key={h.days} className="border-b border-border last:border-0">
                <th scope="row" className="py-3 pr-4 text-left font-medium">
                  {h.days}
                </th>
                <td className="py-3 text-right text-muted-foreground tabular-nums">{h.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs text-muted-foreground">
          Hours are sample values for this prototype
          {branch.status === "Setup pending" ? "; this branch is still being set up" : ""}.
        </p>
      </Panel>
    </div>
  );
}
