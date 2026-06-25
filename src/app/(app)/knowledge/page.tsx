"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Folder, Search, Star, Tag, Lock } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileTypeIcon, fileTypeLabel } from "@/components/dashboard/file-type-icon";
import { EmptyState } from "@/components/ui/empty-state";
import { businessFiles } from "@/services/mock-data";
import { cn, formatBytes, timeAgo } from "@/lib/utils";

const allTags = Array.from(new Set(businessFiles.flatMap((f) => f.tags)));

export default function KnowledgeBasePage() {
  const [query, setQuery] = useState("");
  const [activeFolder, setActiveFolder] = useState<string>("All");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const folders = useMemo(() => {
    const map = new Map<string, number>();
    businessFiles.forEach((f) => map.set(f.folder, (map.get(f.folder) ?? 0) + 1));
    return [
      { name: "All", count: businessFiles.length },
      ...Array.from(map.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filtered = useMemo(() => {
    return businessFiles.filter((f) => {
      const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase());
      const matchesFolder = activeFolder === "All" || f.folder === activeFolder;
      const matchesTag = !activeTag || f.tags.includes(activeTag);
      const matchesFav = !favoritesOnly || f.favorite;
      return matchesQuery && matchesFolder && matchesTag && matchesFav;
    });
  }, [query, activeFolder, activeTag, favoritesOnly]);

  return (
    <div className="space-y-7">
      <PageHeader
        title="Knowledge Base"
        description="Every document your team has uploaded, organised and searchable."
      />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <div className="space-y-5">
          <Card className="p-3">
            <p className="text-muted-foreground px-2 pb-2 text-[11px] font-semibold tracking-wider uppercase">
              Folders
            </p>
            <div className="space-y-0.5">
              {folders.map((folder) => (
                <button
                  key={folder.name}
                  onClick={() => setActiveFolder(folder.name)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                    activeFolder === folder.name
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Folder className="size-4" />
                  <span className="flex-1 text-left">{folder.name}</span>
                  <span className="text-xs">{folder.count}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-3">
            <p className="text-muted-foreground px-2 pb-2 text-[11px] font-semibold tracking-wider uppercase">
              Tags
            </p>
            <div className="flex flex-wrap gap-1.5 px-1">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                >
                  <Badge
                    variant={activeTag === tag ? "default" : "muted"}
                    className="cursor-pointer"
                  >
                    <Tag className="size-3" /> {tag}
                  </Badge>
                </button>
              ))}
            </div>
          </Card>

          <Button
            variant={favoritesOnly ? "default" : "secondary"}
            className="w-full"
            onClick={() => setFavoritesOnly((v) => !v)}
          >
            <Star className={cn("size-4", favoritesOnly && "fill-current")} /> Favorites
          </Button>
        </div>

        {/* Documents */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the knowledge base…"
              className="pl-9"
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No documents found"
              description="Try a different search, folder or tag to find what you're looking for."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filtered.map((file, i) => (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Card className="hover:shadow-soft flex items-start gap-3 p-4 transition-all hover:-translate-y-0.5">
                    <FileTypeIcon type={file.type} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-sm font-medium">{file.name}</p>
                        {file.favorite && (
                          <Star className="fill-warning text-warning size-3.5 shrink-0" />
                        )}
                        {file.encrypted && (
                          <Lock className="text-muted-foreground size-3 shrink-0" />
                        )}
                      </div>
                      <p className="text-muted-foreground mt-0.5 text-xs">
                        {fileTypeLabel(file.type)} · {formatBytes(file.size)} ·{" "}
                        {timeAgo(file.uploadedAt)}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {file.tags.map((tag) => (
                          <Badge key={tag} variant="muted" className="text-[10px]">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
