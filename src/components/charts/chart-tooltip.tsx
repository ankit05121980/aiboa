"use client";

interface TooltipEntry {
  name?: string | number;
  value?: string | number;
  color?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  valuePrefix?: string;
  valueSuffix?: string;
}

/** Shared glassmorphic tooltip for every Recharts surface. */
export function ChartTooltip({
  active,
  payload,
  label,
  valuePrefix = "",
  valueSuffix = "",
}: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong border-border shadow-soft rounded-xl border px-3 py-2 text-xs">
      {label != null && <p className="text-foreground mb-1 font-medium">{label}</p>}
      <div className="space-y-0.5">
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="size-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-muted-foreground capitalize">{entry.name}</span>
            <span className="text-foreground ml-auto font-semibold">
              {valuePrefix}
              {typeof entry.value === "number"
                ? entry.value.toLocaleString("en-US")
                : entry.value}
              {valueSuffix}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
