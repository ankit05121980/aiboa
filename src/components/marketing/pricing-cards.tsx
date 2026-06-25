"use client";

import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { pricingPlans } from "@/services/mock-data";
import { cn } from "@/lib/utils";

interface PricingCardsProps {
  /** When embedded in the dashboard we link buttons elsewhere. */
  ctaHref?: string;
  currentPlan?: string;
}

export function PricingCards({ ctaHref = "/signup", currentPlan }: PricingCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {pricingPlans.map((plan, i) => {
        const isCurrent = currentPlan === plan.name;
        return (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={cn(
              "relative flex flex-col rounded-2xl border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1",
              plan.highlighted
                ? "border-primary/40 shadow-glow ring-1 ring-primary/20"
                : "border-border"
            )}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="gradient-brand text-white">
                  <Sparkles className="size-3" /> Most popular
                </Badge>
              </div>
            )}

            <div className="space-y-1">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
            </div>

            <div className="mt-5 flex items-end gap-1">
              {typeof plan.price === "number" ? (
                <>
                  <span className="text-4xl font-bold tracking-tight">
                    ${plan.price}
                  </span>
                  <span className="pb-1 text-sm text-muted-foreground">
                    {plan.cadence}
                  </span>
                </>
              ) : (
                <span className="text-4xl font-bold tracking-tight">
                  {plan.price}
                </span>
              )}
            </div>

            <Button
              className="mt-5 w-full"
              variant={plan.highlighted ? "default" : "secondary"}
              disabled={isCurrent}
              asChild={!isCurrent}
            >
              {isCurrent ? (
                <span>Current plan</span>
              ) : (
                <Link href={ctaHref}>{plan.cta}</Link>
              )}
            </Button>

            <ul className="mt-6 space-y-3 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                    <Check className="size-3" />
                  </span>
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}
