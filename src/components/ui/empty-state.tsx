"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

/** Professional, animated empty state used wherever data is absent. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "border-border bg-card/50 flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-16 text-center",
        className
      )}
    >
      <div className="relative mb-5">
        <div className="bg-primary/20 absolute inset-0 rounded-2xl blur-xl" />
        <div className="border-border bg-card shadow-soft relative grid h-16 w-16 place-items-center rounded-2xl border">
          <Icon className="text-primary size-7" />
        </div>
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-muted-foreground mt-1.5 max-w-sm text-sm">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
}
