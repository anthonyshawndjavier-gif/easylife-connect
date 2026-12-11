import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PageHeader } from "@/components/common";
import { MapExplorer } from "@/components/shopper/map-explorer";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/customer/map")({
  validateSearch: z.object({ focus: z.string().optional() }),
  head: () => pageHead("Store map", "Illustrative sample floor map with sections and facilities."),
  component: MapPage,
});

function MapPage() {
  const { focus } = Route.useSearch();
  return (
    <div>
      <PageHeader
        title="Store map"
        description="Tap a section or a facility pin to see what is there."
      />
      <MapExplorer mode="customer" focus={focus} />
    </div>
  );
}
