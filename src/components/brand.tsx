import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/** Text-only wordmark. Intentionally not a logo: this prototype has no official brand mark. */
export function Brand({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="PRG EasyLife prototype launcher"
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="truncate font-display text-lg font-bold tracking-tight sm:text-xl">
        PRG <span className="font-medium">EasyLife</span>
      </span>
      <span
        className={cn(
          "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
          inverted
            ? "border-primary-foreground/30 text-primary-foreground/80"
            : "border-border bg-secondary text-muted-foreground",
        )}
      >
        Prototype
      </span>
    </Link>
  );
}
