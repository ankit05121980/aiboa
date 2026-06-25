"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Loader2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { reportTemplates } from "@/services/mock-data";
import type { ReportTemplate } from "@/types";
import { timeAgo } from "@/lib/utils";

const generationSteps = [
  "Reading source documents",
  "Extracting key metrics",
  "Detecting trends & anomalies",
  "Composing narrative",
  "Formatting & branding",
];

const recentReports = [
  {
    name: "Q3 Executive Summary",
    template: "Executive Summary",
    date: "2026-06-24T19:30:00Z",
    format: "PDF",
  },
  {
    name: "June Financial Summary",
    template: "Financial Summary",
    date: "2026-06-22T10:05:00Z",
    format: "DOCX",
  },
  {
    name: "Supplier Risk Review",
    template: "Supplier Report",
    date: "2026-06-20T14:12:00Z",
    format: "PDF",
  },
];

export default function ReportsPage() {
  const [selected, setSelected] = useState<ReportTemplate | null>(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return;
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= generationSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 600);
          return prev;
        }
        return prev + 1;
      });
    }, 750);
    return () => clearInterval(interval);
  }, [open]);

  const generate = (template: ReportTemplate) => {
    setStep(0);
    setDone(false);
    setSelected(template);
    setOpen(true);
  };

  const progress = done ? 100 : ((step + 1) / generationSteps.length) * 100;

  return (
    <div className="space-y-7">
      <PageHeader
        title="Report Generator"
        description="Turn your data into polished, board-ready reports in seconds."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reportTemplates.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card className="group hover:shadow-glow flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1">
              <div
                className="shadow-soft grid size-12 place-items-center rounded-xl text-white transition-transform group-hover:scale-110"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${template.accent}, ${template.accent}bb)`,
                }}
              >
                <template.icon className="size-6" />
              </div>
              <div className="mt-4 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{template.title}</h3>
                  <Badge variant="muted">{template.category}</Badge>
                </div>
                <p className="text-muted-foreground mt-1.5 text-sm">
                  {template.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-muted-foreground text-xs">
                  ~{template.estPages} pages
                </span>
                <Button size="sm" onClick={() => generate(template)}>
                  <Sparkles className="size-4" /> Generate
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent reports */}
      <Card>
        <CardContent className="p-0">
          <div className="border-border flex items-center justify-between border-b p-5">
            <h3 className="font-semibold">Recent reports</h3>
            <Badge variant="muted">{recentReports.length}</Badge>
          </div>
          <div className="divide-border divide-y">
            {recentReports.map((report) => (
              <div
                key={report.name}
                className="hover:bg-muted/40 flex items-center gap-3 p-4 transition-colors"
              >
                <span className="bg-primary/10 text-primary grid size-10 place-items-center rounded-xl">
                  <FileText className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{report.name}</p>
                  <p className="text-muted-foreground text-xs">
                    {report.template} · {timeAgo(report.date)}
                  </p>
                </div>
                <Badge variant="outline">{report.format}</Badge>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => toast.success(`Downloading ${report.name}…`)}
                  aria-label="Download"
                >
                  <Download className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Generation dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selected && (
                <span
                  className="grid size-8 place-items-center rounded-lg text-white"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${selected.accent}, ${selected.accent}bb)`,
                  }}
                >
                  <selected.icon className="size-4" />
                </span>
              )}
              {done ? "Report ready" : `Generating ${selected?.title}`}
            </DialogTitle>
            <DialogDescription>
              {done
                ? "Your report has been generated and is ready to download."
                : "InsightOS is analysing your documents and composing the report."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <Progress value={progress} />
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-2 text-center"
                >
                  <div className="bg-success/15 text-success grid size-14 place-items-center rounded-2xl">
                    <CheckCircle2 className="size-7" />
                  </div>
                  <p className="text-muted-foreground mt-3 text-sm">
                    {selected?.estPages}-page {selected?.title} generated successfully.
                  </p>
                </motion.div>
              ) : (
                <motion.ul key="steps" className="space-y-2.5">
                  {generationSteps.map((label, i) => (
                    <li key={label} className="flex items-center gap-3 text-sm">
                      {i < step ? (
                        <CheckCircle2 className="text-success size-4" />
                      ) : i === step ? (
                        <Loader2 className="text-primary size-4 animate-spin" />
                      ) : (
                        <Clock className="text-muted-foreground/50 size-4" />
                      )}
                      <span
                        className={
                          i <= step ? "text-foreground" : "text-muted-foreground/60"
                        }
                      >
                        {label}
                      </span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {done && (
            <div className="flex gap-2">
              <Button
                className="flex-1"
                onClick={() => {
                  toast.success(`Downloading ${selected?.title}.pdf`);
                  setOpen(false);
                }}
              >
                <Download className="size-4" /> Download PDF
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  toast.success(`Downloading ${selected?.title}.docx`);
                  setOpen(false);
                }}
              >
                <Download className="size-4" /> Download DOCX
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
