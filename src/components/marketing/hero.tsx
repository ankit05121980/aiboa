"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GradientOrbs } from "@/components/ui/gradient-orbs";
import { DashboardPreview } from "./dashboard-preview";

const fileBadges = ["Excel", "CSV", "PDF", "Word"];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:pt-40">
      <GradientOrbs />
      <div className="absolute inset-0 -z-10 bg-grid opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-sm text-muted-foreground shadow-soft backdrop-blur"
        >
          <span className="flex items-center gap-1 font-medium text-primary">
            <Sparkles className="size-3.5" /> New
          </span>
          AI business operations assistant
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-balance mt-6 text-4xl font-bold tracking-tight sm:text-6xl"
        >
          Your business data has answers.{" "}
          <span className="gradient-brand-text">AI helps you find them.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="text-balance mx-auto mt-6 max-w-xl text-lg text-muted-foreground"
        >
          Upload Excel, CSV, PDF or Word files and instantly ask questions in
          plain English. InsightOS turns scattered documents into conversational
          analytics.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button size="lg" className="w-full sm:w-auto" asChild>
            <Link href="/signup">
              Start Free <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto" asChild>
            <Link href="#how">
              <PlayCircle className="size-4" /> Watch Demo
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground"
        >
          <span>Works with</span>
          {fileBadges.map((b) => (
            <span
              key={b}
              className="rounded-full border border-border bg-card px-2.5 py-1 font-medium text-foreground"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mt-16">
        <DashboardPreview />
      </div>
    </section>
  );
}
