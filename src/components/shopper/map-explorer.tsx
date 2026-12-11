import { Link } from "@tanstack/react-router";
import { ArrowRight, Hand, Map as MapIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { EmptyState } from "@/components/common";
import { FACILITY_ICONS } from "@/components/facility-icon";
import { SHOP_PATHS, fixedBranchFor } from "@/components/shopper/paths";
import type { ShopMode } from "@/components/shopper/paths";
import { StoreMap } from "@/components/store-map";
import type { MapSelection } from "@/components/store-map";
import { FACILITY_LABELS } from "@/lib/demo-data";
import { useBranch, useDemo } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

export function MapExplorer({ mode, focus }: { mode: ShopMode; focus?: string | undefined }) {
  const { state } = useDemo();
  const { branch, sections, facilities } = useBranch(fixedBranchFor(mode));
  const kiosk = mode === "kiosk";

  const fromFocus = (id: string | undefined): MapSelection => {
    if (!id) return null;
    if (sections.some((s) => s.id === id)) return { kind: "section", id };
    if (facilities.some((f) => f.id === id)) return { kind: "facility", id };
    return null;
  };
  const [selection, setSelection] = useState<MapSelection>(() => fromFocus(focus));
  useEffect(() => {
    setSelection(fromFocus(focus));
    // Re-sync only when the link target or branch changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus, branch?.id]);

  if (!branch || (sections.length === 0 && facilities.length === 0)) {
    return (
      <EmptyState
        icon={MapIcon}
        title="No map for this branch yet"
        description={`${branch?.name ?? "This branch"} is still being set up in the prototype. Choose another demo branch to see a sample map.`}
      />
    );
  }

  const section =
    selection?.kind === "section" ? sections.find((s) => s.id === selection.id) : undefined;
  const facility =
    selection?.kind === "facility" ? facilities.find((f) => f.id === selection.id) : undefined;
  const sectionProducts = section
    ? state.products.filter((p) => p.placements[branch.id] === section.id)
    : [];
  const FacilityIcon = facility ? FACILITY_ICONS[facility.type] : null;

  const chip = (active: boolean) =>
    cn(
      "inline-flex cursor-pointer items-center gap-2 rounded-full border font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
      kiosk ? "px-5 py-3 text-lg" : "px-3.5 py-2 text-sm",
      active
        ? "border-brand bg-brand-soft text-brand"
        : "border-border bg-card hover:border-foreground/30",
    );

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0">
        <StoreMap
          title={`Illustrative floor map of ${branch.name}`}
          sections={sections}
          facilities={facilities}
          selection={selection}
          onSelect={setSelection}
        />
        <p className="mt-3 text-xs text-muted-foreground">
          Illustrative sample map — a schematic for this prototype, not a real store floor plan and
          not to scale.
        </p>
      </div>

      <aside
        aria-live="polite"
        className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6 lg:self-start"
      >
        {section ? (
          <>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Section
            </p>
            <h2 className={cn("mt-1 font-semibold", kiosk ? "text-3xl" : "text-2xl")}>
              {section.name}
            </h2>
            <p className={cn("mt-2 text-muted-foreground", kiosk ? "text-lg" : "text-sm")}>
              {section.description}
            </p>
            <h3 className="mt-5 font-sans text-sm font-semibold tracking-normal">
              Sample products here
            </h3>
            {sectionProducts.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                No sample products are assigned to this section.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-border">
                {sectionProducts.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={SHOP_PATHS[mode].product}
                      params={{ productId: p.id }}
                      className={cn(
                        "flex items-center justify-between gap-3 py-3 font-medium hover:text-brand",
                        kiosk ? "text-lg" : "text-sm",
                      )}
                    >
                      <span className="min-w-0 truncate">{p.name}</span>
                      <ArrowRight aria-hidden className="size-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : facility && FacilityIcon ? (
          <>
            <span className="flex size-12 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <FacilityIcon aria-hidden className="size-5" />
            </span>
            <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Facility · {FACILITY_LABELS[facility.type]}
            </p>
            <h2 className={cn("mt-1 font-semibold", kiosk ? "text-3xl" : "text-2xl")}>
              {facility.name}
            </h2>
            <p className={cn("mt-2 text-muted-foreground", kiosk ? "text-lg" : "text-sm")}>
              {facility.description}
            </p>
          </>
        ) : (
          <div className="flex flex-col items-start">
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <Hand aria-hidden className="size-5" />
            </span>
            <h2 className={cn("mt-4 font-semibold", kiosk ? "text-2xl" : "text-xl")}>
              Tap a section or pin
            </h2>
            <p className={cn("mt-1 text-muted-foreground", kiosk ? "text-lg" : "text-sm")}>
              Select any area on the map, or use the lists below, to see what is there.
            </p>
          </div>
        )}
      </aside>

      <div className="space-y-5 lg:col-span-2">
        <div>
          <h2 className="mb-2 font-sans text-sm font-semibold tracking-normal">Sections</h2>
          <div className="flex flex-wrap gap-2">
            {sections.map((s) => {
              const active = selection?.kind === "section" && selection.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  className={chip(active)}
                  onClick={() => setSelection({ kind: "section", id: s.id })}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <h2 className="mb-2 font-sans text-sm font-semibold tracking-normal">Facilities</h2>
          <div className="flex flex-wrap gap-2">
            {facilities.map((f) => {
              const active = selection?.kind === "facility" && selection.id === f.id;
              const Icon = FACILITY_ICONS[f.type];
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  className={chip(active)}
                  onClick={() => setSelection({ kind: "facility", id: f.id })}
                >
                  <Icon aria-hidden className="size-4" />
                  {f.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
