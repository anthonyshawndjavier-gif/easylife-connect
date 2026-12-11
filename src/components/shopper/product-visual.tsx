import { Baby, Coffee, Gift, Headphones, Lamp, Package, Shirt, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Grocery: Coffee,
  "Home & Living": Lamp,
  Electronics: Headphones,
  "Women's Apparel": Shirt,
  "Men's Apparel": Shirt,
  "Kids & Toys": Baby,
  "Health & Beauty": Sparkles,
  Seasonal: Gift,
};

/** Placeholder artwork: the prototype has no real product photography. */
export function ProductVisual({ category, className }: { category: string; className?: string }) {
  const Icon = CATEGORY_ICONS[category] ?? Package;
  return (
    <div
      role="img"
      aria-label={`Sample image placeholder for a ${category} product`}
      className={cn(
        "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-secondary",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(var(--input) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <span className="relative flex size-[28%] min-h-14 min-w-14 items-center justify-center rounded-2xl bg-card shadow-card">
        <Icon aria-hidden className="size-1/2 text-foreground" strokeWidth={1.5} />
      </span>
      <span className="absolute right-3 bottom-2 text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
        Sample image
      </span>
    </div>
  );
}
