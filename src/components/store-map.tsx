import type { KeyboardEvent } from "react";

import { FACILITY_ICONS } from "@/components/facility-icon";
import { FACILITY_LABELS } from "@/lib/demo-data";
import type { Facility, Section } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export type MapSelection = { kind: "section" | "facility"; id: string } | null;

const CELL = 100;
const COLS = 12;
const ROWS = 8;

function wrapLabel(name: string, widthCells: number): string[] {
  const max = Math.max(7, Math.floor((widthCells * CELL) / 19));
  const lines: string[] = [];
  let line = "";
  for (const word of name.split(" ")) {
    if (line && `${line} ${word}`.length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

const activate = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

/** Schematic floor map drawn on a 12 x 8 grid. Illustrative only. */
export function StoreMap({
  sections,
  facilities,
  selection,
  onSelect,
  title,
}: {
  sections: Section[];
  facilities: Facility[];
  selection: MapSelection;
  onSelect: (selection: MapSelection) => void;
  title: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface p-3">
      <svg
        viewBox={`-10 -10 ${COLS * CELL + 20} ${ROWS * CELL + 20}`}
        role="group"
        aria-label={title}
        className="block h-auto w-full min-w-[620px] select-none"
      >
        <rect
          x={0}
          y={0}
          width={COLS * CELL}
          height={ROWS * CELL}
          rx={28}
          className="fill-card stroke-border"
          strokeWidth={3}
        />

        {sections.map((s) => {
          const selected = selection?.kind === "section" && selection.id === s.id;
          const lines = wrapLabel(s.name, s.w);
          const cx = (s.x + s.w / 2) * CELL;
          const cy = (s.y + s.h / 2) * CELL;
          const pick = () => onSelect({ kind: "section", id: s.id });
          return (
            <g
              key={s.id}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={`Section: ${s.name}`}
              onClick={pick}
              onKeyDown={activate(pick)}
              className="group cursor-pointer outline-hidden"
            >
              <rect
                x={s.x * CELL + 10}
                y={s.y * CELL + 10}
                width={s.w * CELL - 20}
                height={s.h * CELL - 20}
                rx={20}
                strokeWidth={selected ? 5 : 2}
                className={cn(
                  "transition-colors group-focus-visible:stroke-ring",
                  selected
                    ? "fill-brand-soft stroke-brand"
                    : "fill-secondary stroke-border group-hover:fill-accent group-hover:stroke-muted-foreground",
                )}
              />
              <text
                x={cx}
                y={cy - (lines.length - 1) * 16}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={27}
                fontWeight={600}
                className={cn("pointer-events-none", selected ? "fill-brand" : "fill-foreground")}
              >
                {lines.map((line, i) => (
                  <tspan key={line + i} x={cx} dy={i === 0 ? 0 : 32}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}

        {facilities.map((f) => {
          const selected = selection?.kind === "facility" && selection.id === f.id;
          const Icon = FACILITY_ICONS[f.type];
          const cx = f.x * CELL;
          const cy = f.y * CELL;
          const pick = () => onSelect({ kind: "facility", id: f.id });
          return (
            <g
              key={f.id}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={`Facility: ${f.name} (${FACILITY_LABELS[f.type]})`}
              onClick={pick}
              onKeyDown={activate(pick)}
              className="group cursor-pointer outline-hidden"
            >
              <circle
                cx={cx}
                cy={cy}
                r={selected ? 40 : 34}
                strokeWidth={5}
                className={cn(
                  "stroke-card transition-all group-focus-visible:stroke-ring",
                  selected ? "fill-brand" : "fill-primary group-hover:fill-brand",
                )}
              />
              <Icon
                x={cx - 17}
                y={cy - 17}
                width={34}
                height={34}
                strokeWidth={2}
                className="pointer-events-none text-primary-foreground"
                aria-hidden
              />
              <text
                x={cx}
                y={cy + 62}
                textAnchor="middle"
                fontSize={20}
                fontWeight={600}
                strokeWidth={6}
                paintOrder="stroke"
                className="pointer-events-none fill-foreground stroke-card"
              >
                {FACILITY_LABELS[f.type]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
