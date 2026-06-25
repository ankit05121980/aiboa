"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, CloudUpload, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FileTypeIcon } from "@/components/dashboard/file-type-icon";
import type { FileType } from "@/types";
import { cn, formatBytes } from "@/lib/utils";

interface UploadItem {
  id: string;
  name: string;
  size: number;
  type: FileType;
  progress: number;
  status: "uploading" | "processing" | "done";
}

const accepted: Record<string, FileType> = {
  xlsx: "xlsx",
  xls: "xlsx",
  csv: "csv",
  pdf: "pdf",
  docx: "docx",
  doc: "docx",
};

function detectType(name: string): FileType | null {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return accepted[ext] ?? null;
}

export function UploadZone({ onComplete }: { onComplete?: (name: string) => void }) {
  const [dragging, setDragging] = useState(false);
  const [items, setItems] = useState<UploadItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const simulate = useCallback(
    (item: UploadItem) => {
      const interval = setInterval(() => {
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== item.id) return it;
            if (it.status === "uploading") {
              const next = Math.min(it.progress + Math.random() * 22, 100);
              if (next >= 100) return { ...it, progress: 100, status: "processing" };
              return { ...it, progress: next };
            }
            return it;
          })
        );
      }, 220);

      // Move from processing -> done after a short delay.
      const timeout = setTimeout(() => {
        clearInterval(interval);
        setItems((prev) =>
          prev.map((it) =>
            it.id === item.id ? { ...it, progress: 100, status: "done" } : it
          )
        );
        toast.success(`${item.name} processed and ready to query`);
        onComplete?.(item.name);
      }, 3200);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    },
    [onComplete]
  );

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const newItems: UploadItem[] = [];
      Array.from(fileList).forEach((file) => {
        const type = detectType(file.name);
        if (!type) {
          toast.error(`${file.name}: unsupported format`);
          return;
        }
        newItems.push({
          id: crypto.randomUUID(),
          name: file.name,
          size: file.size || Math.floor(Math.random() * 4_000_000) + 200_000,
          type,
          progress: 0,
          status: "uploading",
        });
      });
      if (newItems.length) {
        setItems((prev) => [...newItems, ...prev]);
        newItems.forEach(simulate);
      }
    },
    [simulate]
  );

  return (
    <div className="space-y-4">
      <motion.div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        whileHover={{ scale: 1.005 }}
        className={cn(
          "relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors",
          dragging
            ? "border-primary bg-primary/5"
            : "border-border bg-card/50 hover:border-primary/50"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".xlsx,.xls,.csv,.pdf,.docx,.doc"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <motion.div
          animate={dragging ? { y: -6 } : { y: 0 }}
          className="relative grid size-16 place-items-center rounded-2xl gradient-brand text-white shadow-glow"
        >
          <CloudUpload className="size-7" />
          <span className="absolute inset-0 animate-ping rounded-2xl bg-primary/20" />
        </motion.div>
        <h3 className="mt-5 text-base font-semibold">
          {dragging ? "Drop to upload" : "Drag & drop your files here"}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          or <span className="font-medium text-primary">browse</span> from your computer
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
          {["Excel", "CSV", "PDF", "Word"].map((f) => (
            <span
              key={f}
              className="rounded-full border border-border bg-card px-2.5 py-1 font-medium"
            >
              {f}
            </span>
          ))}
          <span>· up to 50MB each</span>
        </div>
      </motion.div>

      <AnimatePresence>
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2"
          >
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
              >
                <FileTypeIcon type={item.type} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {formatBytes(item.size)}
                    </span>
                  </div>
                  {item.status === "done" ? (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-success">
                      <CheckCircle2 className="size-3.5" /> Ready to query
                    </p>
                  ) : item.status === "processing" ? (
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-primary">
                      <Loader2 className="size-3.5 animate-spin" /> Processing &
                      indexing…
                    </p>
                  ) : (
                    <div className="mt-1.5">
                      <Progress value={item.progress} className="h-1.5" />
                    </div>
                  )}
                </div>
                {item.status === "done" && (
                  <button
                    onClick={() =>
                      setItems((prev) => prev.filter((it) => it.id !== item.id))
                    }
                    className="text-muted-foreground hover:text-foreground"
                    aria-label="Dismiss"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
