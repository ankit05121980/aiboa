"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CountUp } from "@/components/ui/count-up";
import type { KpiStat } from "@/types";
import { cn } from "@/lib/utils";

export function StatCard({ stat, index = 0 }: { stat: KpiStat; index?: number }) {
  const positive = stat.delta >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Card className="group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
        <div
          className="absolute -right-6 -top-6 size-24 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-20"
          style={{ background: stat.accent }}
        />
        <div className="relative flex items-start justify-between">
          <div
            className="grid size-11 place-items-center rounded-xl text-white shadow-soft"
            style={{
              backgroundImage: `linear-gradient(135deg, ${stat.accent}, ${stat.accent}bb)`,
            }}
          >
            <stat.icon className="size-5" />
          </div>
          <span
            className={cn(
              "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold",
              positive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
            )}
          >
            {positive ? (
              <ArrowUpRight className="size-3" />
            ) : (
              <ArrowDownRight className="size-3" />
            )}
            {Math.abs(stat.delta)}%
          </span>
        </div>
        <p className="relative mt-4 text-sm text-muted-foreground">{stat.label}</p>
        <p className="relative mt-1 text-2xl font-bold tracking-tight">
          <CountUp
            value={stat.value}
            prefix={stat.prefix}
            suffix={stat.suffix}
          />
        </p>
      </Card>
    </motion.div>
  );
}
