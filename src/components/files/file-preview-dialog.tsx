"use client";

import { Download, Lock, MessagesSquare } from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/files/data-table";
import { FileTypeIcon, fileTypeLabel } from "@/components/dashboard/file-type-icon";
import { previewTable } from "@/services/mock-data";
import type { BusinessFile } from "@/types";
import { formatBytes } from "@/lib/utils";

export function FilePreviewDialog({
  file,
  open,
  onOpenChange,
}: {
  file: BusinessFile | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!file) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <FileTypeIcon type={file.type} size="lg" />
            <div className="min-w-0 flex-1">
              <DialogTitle className="truncate pr-6">{file.name}</DialogTitle>
              <DialogDescription className="mt-1 flex flex-wrap items-center gap-2">
                <span>{fileTypeLabel(file.type)}</span>
                <span>·</span>
                <span>{formatBytes(file.size)}</span>
                {file.rows && (
                  <>
                    <span>·</span>
                    <span>{file.rows.toLocaleString()} rows</span>
                  </>
                )}
                {file.pages && (
                  <>
                    <span>·</span>
                    <span>{file.pages} pages</span>
                  </>
                )}
                {file.encrypted && (
                  <Badge variant="success" className="ml-1">
                    <Lock className="size-3" /> Encrypted
                  </Badge>
                )}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="max-h-[55vh] overflow-y-auto pr-1">
          {file.type === "xlsx" || file.type === "csv" ? (
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                {previewTable.columns.map((col) => (
                  <Badge key={col} variant="muted" className="font-mono text-[11px]">
                    {col}
                  </Badge>
                ))}
              </div>
              <DataTable
                columns={previewTable.columns}
                rows={previewTable.rows}
                pageSize={6}
              />
            </div>
          ) : file.type === "pdf" ? (
            <div className="space-y-4">
              {[1, 2].map((p) => (
                <div
                  key={p}
                  className="border-border shadow-soft mx-auto aspect-[1/1.3] w-full max-w-md rounded-lg border bg-white p-8"
                >
                  <div className="h-3 w-1/3 rounded bg-slate-200" />
                  <div className="mt-5 space-y-2.5">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-2.5 rounded bg-slate-100"
                        style={{ width: `${70 + Math.random() * 28}%` }}
                      />
                    ))}
                  </div>
                  <p className="mt-6 text-center text-xs text-slate-400">Page {p}</p>
                </div>
              ))}
            </div>
          ) : (
            <article className="prose-sm border-border bg-card rounded-lg border p-6">
              <h2 className="text-lg font-bold">Annual Strategy Brief</h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                This document outlines the strategic priorities for the upcoming fiscal
                year, including market expansion, operational efficiency and product
                investment.
              </p>
              <h3 className="mt-4 text-sm font-semibold">1. Executive overview</h3>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                Revenue grew 16.6% quarter over quarter, led by the North America
                region. The leadership team recommends doubling down on the top three
                performing product lines.
              </p>
              <h3 className="mt-4 text-sm font-semibold">2. Key initiatives</h3>
              <ul className="text-muted-foreground mt-1.5 list-disc space-y-1 pl-5 text-sm">
                <li>Expand supplier base to reduce delivery risk.</li>
                <li>Automate invoice reconciliation to cut overdue balances.</li>
                <li>Invest in conversational analytics across all teams.</li>
              </ul>
            </article>
          )}
        </div>

        <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <span className="text-muted-foreground text-xs">
            Uploaded by {file.owner} · v{file.version}
          </span>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">
              <Download className="size-4" /> Export
            </Button>
            <Button size="sm" asChild>
              <Link href="/chat">
                <MessagesSquare className="size-4" /> Ask about this
              </Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
