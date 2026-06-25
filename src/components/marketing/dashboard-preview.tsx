"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";
import { AreaTrend, DonutSeries } from "@/components/charts/charts";
import { salesByMonthSeries, regionSeries } from "@/services/mock-data";

/**
 * The floating product mock shown in the hero. Built from the same chart
 * primitives the real app uses, so the preview is always on-brand.
 */
export function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="relative mx-auto w-full max-w-5xl [perspective:1600px]"
    >
      <div className="glass-strong overflow-hidden rounded-2xl border border-border shadow-glow">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-danger/70" />
          <span className="size-3 rounded-full bg-warning/70" />
          <span className="size-3 rounded-full bg-success/70" />
          <div className="ml-3 flex items-center gap-2 rounded-lg bg-muted px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="size-3 text-primary" /> insightos.app/dashboard
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-5">
          {/* KPI strip */}
          <div className="space-y-4 sm:col-span-2">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Revenue", value: "$501K", delta: "+16.6%" },
                { label: "Orders", value: "8,240", delta: "+12.1%" },
                { label: "AI Queries", value: "3,427", delta: "+23.6%" },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-border bg-card p-3"
                >
                  <p className="text-[11px] text-muted-foreground">{kpi.label}</p>
                  <p className="mt-1 text-lg font-bold">{kpi.value}</p>
                  <p className="flex items-center gap-0.5 text-[11px] font-medium text-success">
                    <TrendingUp className="size-3" />
                    {kpi.delta}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium">Revenue vs target</p>
                <span className="flex items-center gap-1 text-xs text-primary">
                  Details <ArrowUpRight className="size-3" />
                </span>
              </div>
              <AreaTrend
                height={180}
                data={salesByMonthSeries}
                categoryKey="month"
                valuePrefix="$"
                series={[
                  { key: "revenue", color: "#4F46E5", label: "Revenue" },
                  { key: "target", color: "#06B6D4", label: "Target" },
                ]}
              />
            </div>
          </div>

          {/* chat + donut */}
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="mb-2 text-sm font-medium">Sales by region</p>
              <DonutSeries data={regionSeries} height={150} showLegend={false} />
            </div>
            <div className="rounded-xl border border-border bg-card p-3">
              <div className="rounded-lg gradient-brand px-3 py-2 text-xs text-white">
                Which region grew the most?
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="mt-2 rounded-lg bg-muted px-3 py-2 text-xs text-foreground"
              >
                <span className="font-medium text-primary">North America</span> grew
                fastest at <span className="font-semibold">+38%</span> QoQ.
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute -right-3 -top-5 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-glow sm:block"
      >
        <p className="flex items-center gap-2 text-xs font-medium">
          <span className="grid size-7 place-items-center rounded-lg gradient-brand text-white">
            <Sparkles className="size-3.5" />
          </span>
          Answer in 1.2s
        </p>
      </motion.div>
    </motion.div>
  );
}
