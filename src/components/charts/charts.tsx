"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./chart-tooltip";

const axisProps = {
  stroke: "var(--muted-foreground)",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
} as const;

const gridProps = {
  strokeDasharray: "4 4",
  stroke: "color-mix(in srgb, var(--border) 70%, transparent)",
  vertical: false,
} as const;

interface SeriesConfig {
  key: string;
  color: string;
  label?: string;
}

/* ---- Area chart ---------------------------------------------------------- */
export function AreaTrend({
  data,
  categoryKey,
  series,
  valuePrefix,
  valueSuffix,
  height = 280,
}: {
  data: Record<string, string | number>[];
  categoryKey: string;
  series: SeriesConfig[];
  valuePrefix?: string;
  valueSuffix?: string;
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
        <defs>
          {series.map((s) => (
            <linearGradient
              key={s.key}
              id={`area-${s.key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor={s.color} stopOpacity={0.35} />
              <stop offset="95%" stopColor={s.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid {...gridProps} />
        <XAxis dataKey={categoryKey} {...axisProps} />
        <YAxis {...axisProps} width={48} />
        <Tooltip
          content={<ChartTooltip valuePrefix={valuePrefix} valueSuffix={valueSuffix} />}
          cursor={{ stroke: "var(--border)" }}
        />
        {series.map((s) => (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label ?? s.key}
            stroke={s.color}
            strokeWidth={2.5}
            fill={`url(#area-${s.key})`}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

/* ---- Line chart ---------------------------------------------------------- */
export function LineSeries({
  data,
  categoryKey,
  series,
  valuePrefix,
  height = 280,
}: {
  data: Record<string, string | number>[];
  categoryKey: string;
  series: SeriesConfig[];
  valuePrefix?: string;
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid {...gridProps} />
        <XAxis dataKey={categoryKey} {...axisProps} />
        <YAxis {...axisProps} width={48} />
        <Tooltip
          content={<ChartTooltip valuePrefix={valuePrefix} />}
          cursor={{ stroke: "var(--border)" }}
        />
        {series.map((s) => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label ?? s.key}
            stroke={s.color}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

/* ---- Bar chart ----------------------------------------------------------- */
export function BarSeries({
  data,
  categoryKey,
  series,
  valuePrefix,
  height = 280,
  layout = "horizontal",
}: {
  data: Record<string, string | number>[];
  categoryKey: string;
  series: SeriesConfig[];
  valuePrefix?: string;
  height?: number;
  layout?: "horizontal" | "vertical";
}) {
  const vertical = layout === "vertical";
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout={layout}
        margin={{ top: 10, right: 8, left: vertical ? 8 : -16, bottom: 0 }}
        barCategoryGap={vertical ? 10 : "28%"}
      >
        <CartesianGrid {...gridProps} horizontal={!vertical} vertical={vertical} />
        {vertical ? (
          <>
            <XAxis type="number" {...axisProps} />
            <YAxis type="category" dataKey={categoryKey} {...axisProps} width={120} />
          </>
        ) : (
          <>
            <XAxis dataKey={categoryKey} {...axisProps} />
            <YAxis {...axisProps} width={48} />
          </>
        )}
        <Tooltip
          content={<ChartTooltip valuePrefix={valuePrefix} />}
          cursor={{ fill: "color-mix(in srgb, var(--muted) 60%, transparent)" }}
        />
        {series.map((s) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.label ?? s.key}
            fill={s.color}
            radius={vertical ? [0, 8, 8, 0] : [8, 8, 0, 0]}
            maxBarSize={48}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

/* ---- Donut / pie chart --------------------------------------------------- */
export function DonutSeries({
  data,
  donut = true,
  height = 280,
  showLegend = true,
}: {
  data: { name: string; value: number; color: string }[];
  donut?: boolean;
  height?: number;
  showLegend?: boolean;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Tooltip content={<ChartTooltip />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={donut ? "58%" : 0}
          outerRadius="82%"
          paddingAngle={donut ? 3 : 0}
          stroke="var(--card)"
          strokeWidth={3}
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        {showLegend && (
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={9}
            formatter={(value) => (
              <span className="text-muted-foreground text-xs">{value}</span>
            )}
          />
        )}
      </PieChart>
    </ResponsiveContainer>
  );
}
