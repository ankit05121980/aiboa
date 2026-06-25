"use client";

import { cn } from "@/lib/utils";

interface HeatmapProps {
  rows: string[];
  cols: string[];
  values: number[][];
}

/** Color a cell from danger → warning → success based on its 0–100 value. */
function cellColor(value: number) {
  if (value >= 90) return "#10B981";
  if (value >= 80) return "#22d3ee";
  if (value >= 70) return "#F59E0B";
  if (value >= 60) return "#fb923c";
  return "#EF4444";
}

/** Simple, dependency-free heatmap grid for the analytics page. */
export function Heatmap({ rows, cols, values }: HeatmapProps) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[420px]">
        <div
          className="grid items-center gap-1.5"
          style={{ gridTemplateColumns: `120px repeat(${cols.length}, 1fr)` }}
        >
          <span />
          {cols.map((c) => (
            <span
              key={c}
              className="text-muted-foreground text-center text-xs font-medium"
            >
              {c}
            </span>
          ))}
          {rows.map((row, ri) => (
            <FragmentRow key={row} label={row} values={values[ri]} />
          ))}
        </div>
        <div className="text-muted-foreground mt-4 flex items-center justify-end gap-2 text-xs">
          <span>Low</span>
          {["#EF4444", "#fb923c", "#F59E0B", "#22d3ee", "#10B981"].map((c) => (
            <span key={c} className="size-3.5 rounded" style={{ background: c }} />
          ))}
          <span>High</span>
        </div>
      </div>
    </div>
  );
}

function FragmentRow({ label, values }: { label: string; values: number[] }) {
  return (
    <>
      <span className="truncate text-sm font-medium">{label}</span>
      {values.map((v, i) => (
        <div
          key={i}
          className={cn(
            "grid h-10 place-items-center rounded-lg text-xs font-semibold text-white transition-transform hover:scale-105"
          )}
          style={{ backgroundColor: cellColor(v) }}
          title={`${label} · ${v}% on-time`}
        >
          {v}
        </div>
      ))}
    </>
  );
}
