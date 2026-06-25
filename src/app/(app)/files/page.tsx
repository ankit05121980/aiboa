"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Grid3x3,
  List,
  MoreVertical,
  Search,
  Star,
  Lock,
  Download,
  Trash2,
  Eye,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { UploadZone } from "@/components/files/upload-zone";
import { FilePreviewDialog } from "@/components/files/file-preview-dialog";
import { FileTypeIcon, fileTypeLabel } from "@/components/dashboard/file-type-icon";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { businessFiles } from "@/services/mock-data";
import type { BusinessFile, FileStatus } from "@/types";
import { cn, formatBytes, timeAgo } from "@/lib/utils";

const statusStyles: Record<FileStatus, { variant: "success" | "warning" | "danger"; label: string }> = {
  ready: { variant: "success", label: "Ready" },
  processing: { variant: "warning", label: "Processing" },
  failed: { variant: "danger", label: "Failed" },
};

export default function FilesPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [preview, setPreview] = useState<BusinessFile | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    return businessFiles.filter((f) => {
      const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase());
      const matchesType = typeFilter === "all" || f.type === typeFilter;
      return matchesQuery && matchesType;
    });
  }, [query, typeFilter]);

  const openPreview = (file: BusinessFile) => {
    setPreview(file);
    setOpen(true);
  };

  return (
    <div className="space-y-7">
      <PageHeader
        title="My Files"
        description="Upload, organise and preview your business documents."
      />

      <UploadZone />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search files…"
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="xlsx">Excel</SelectItem>
              <SelectItem value="csv">CSV</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="docx">Word</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex rounded-xl border border-border p-0.5">
            <button
              onClick={() => setView("grid")}
              className={cn(
                "grid size-8 place-items-center rounded-lg transition-colors",
                view === "grid" ? "bg-muted text-foreground" : "text-muted-foreground"
              )}
              aria-label="Grid view"
            >
              <Grid3x3 className="size-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={cn(
                "grid size-8 place-items-center rounded-lg transition-colors",
                view === "list" ? "bg-muted text-foreground" : "text-muted-foreground"
              )}
              aria-label="List view"
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Files */}
      {view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((file, i) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="group relative cursor-pointer p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                <div className="flex items-start justify-between">
                  <button onClick={() => openPreview(file)}>
                    <FileTypeIcon type={file.type} size="lg" />
                  </button>
                  <div className="flex items-center gap-1">
                    {file.favorite && (
                      <Star className="size-4 fill-warning text-warning" />
                    )}
                    <FileActions file={file} onPreview={() => openPreview(file)} />
                  </div>
                </div>
                <button
                  onClick={() => openPreview(file)}
                  className="mt-4 block w-full text-left"
                >
                  <p className="truncate font-medium">{file.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {file.folder} · {formatBytes(file.size)}
                  </p>
                </button>
                <div className="mt-4 flex items-center justify-between">
                  <Badge variant={statusStyles[file.status].variant}>
                    {statusStyles[file.status].label}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {timeAgo(file.uploadedAt)}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold">Size</th>
                  <th className="px-5 py-3 font-semibold">Rows</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Uploaded</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((file) => (
                  <tr
                    key={file.id}
                    className="border-b border-border transition-colors last:border-0 hover:bg-muted/30"
                  >
                    <td className="px-5 py-3">
                      <button
                        onClick={() => openPreview(file)}
                        className="flex items-center gap-3 text-left"
                      >
                        <FileTypeIcon type={file.type} size="sm" />
                        <span className="flex items-center gap-1.5 font-medium">
                          {file.name}
                          {file.encrypted && (
                            <Lock className="size-3 text-muted-foreground" />
                          )}
                        </span>
                      </button>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {fileTypeLabel(file.type)}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {formatBytes(file.size)}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {file.rows?.toLocaleString() ?? `${file.pages}p`}
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={statusStyles[file.status].variant}>
                        {statusStyles[file.status].label}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {timeAgo(file.uploadedAt)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <FileActions file={file} onPreview={() => openPreview(file)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <FilePreviewDialog file={preview} open={open} onOpenChange={setOpen} />
    </div>
  );
}

function FileActions({
  onPreview,
}: {
  file: BusinessFile;
  onPreview: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="File actions">
          <MoreVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={onPreview}>
          <Eye /> Preview
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Star /> Add to favorites
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Download /> Download
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-danger">
          <Trash2 /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
