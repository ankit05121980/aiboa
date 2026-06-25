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
      <div className="glass-strong border-border shadow-glow overflow-hidden rounded-2xl border">
        {/* window chrome */}
        <div className="border-border flex items-center gap-2 border-b px-4 py-3">
          <span className="bg-danger/70 size-3 rounded-full" />
          <span className="bg-warning/70 size-3 rounded-full" />
          <span className="bg-success/70 size-3 rounded-full" />
          <div className="bg-muted text-muted-foreground ml-3 flex items-center gap-2 rounded-lg px-3 py-1 text-xs">
            <Sparkles className="text-primary size-3" /> insightos.app/dashboard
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
                  className="border-border bg-card rounded-xl border p-3"
                >
                  <p className="text-muted-foreground text-[11px]">{kpi.label}</p>
                  <p className="mt-1 text-lg font-bold">{kpi.value}</p>
                  <p className="text-success flex items-center gap-0.5 text-[11px] font-medium">
                    <TrendingUp className="size-3" />
                    {kpi.delta}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-border bg-card rounded-xl border p-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium">Revenue vs target</p>
                <span className="text-primary flex items-center gap-1 text-xs">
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
            <div className="border-border bg-card rounded-xl border p-4">
              <p className="mb-2 text-sm font-medium">Sales by region</p>
              <DonutSeries data={regionSeries} height={150} showLegend={false} />
            </div>
            <div className="border-border bg-card rounded-xl border p-3">
              <div className="gradient-brand rounded-lg px-3 py-2 text-xs text-white">
                Which region grew the most?
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="bg-muted text-foreground mt-2 rounded-lg px-3 py-2 text-xs"
              >
                <span className="text-primary font-medium">North America</span> grew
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
        className="border-border bg-card shadow-glow absolute -top-5 -right-3 hidden rounded-2xl border px-4 py-3 sm:block"
      >
        <p className="flex items-center gap-2 text-xs font-medium">
          <span className="gradient-brand grid size-7 place-items-center rounded-lg text-white">
            <Sparkles className="size-3.5" />
          </span>
          Answer in 1.2s
        </p>
      </motion.div>
    </motion.div>
  );
}
