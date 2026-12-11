import { Link } from "@tanstack/react-router";
import { Info, MapPinned, Search, Map as MapIcon } from "lucide-react";

import { SHOP_PATHS } from "@/components/shopper/paths";
import type { ShopMode } from "@/components/shopper/paths";
import { cn } from "@/lib/utils";

export function QuickActions({ mode }: { mode: ShopMode }) {
  const p = SHOP_PATHS[mode];
  const kiosk = mode === "kiosk";
  const actions = [
    { to: p.products, label: "Find a Product", hint: "Search and see its section", icon: Search },
    {
      to: p.map,
      label: kiosk ? "Browse Store Map" : "Store Map",
      hint: "Sections and facility pins",
      icon: MapIcon,
    },
    {
      to: p.facilities,
      label: "Find Facilities",
      hint: "Cashier, fitting room, restroom",
      icon: MapPinned,
    },
    { to: p.store, label: "Store Information", hint: "Demo hours and address", icon: Info },
  ];
  return (
    <ul className={cn("grid gap-4", kiosk ? "sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-4")}>
      {actions.map((a) => (
        <li key={a.label}>
          <Link
            to={a.to}
            className={cn(
              "flex h-full flex-col rounded-2xl border border-border bg-card shadow-card transition-colors hover:border-foreground/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
              kiosk ? "min-h-48 p-8" : "p-5",
            )}
          >
            <span
              className={cn(
                "flex items-center justify-center rounded-full bg-primary text-primary-foreground",
                kiosk ? "size-16" : "size-11",
              )}
            >
              <a.icon aria-hidden className={kiosk ? "size-7" : "size-5"} />
            </span>
            <span className={cn("mt-4 font-display font-semibold", kiosk ? "text-3xl" : "text-lg")}>
              {a.label}
            </span>
            <span className={cn("mt-1 text-muted-foreground", kiosk ? "text-lg" : "text-sm")}>
              {a.hint}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
