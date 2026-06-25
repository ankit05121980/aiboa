"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Upload,
  MessagesSquare,
  Download,
  FileText,
  UserPlus,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { activityEvents } from "@/services/mock-data";
import type { ActivityType } from "@/types";
import { getInitials, timeAgo } from "@/lib/utils";

const config: Record<ActivityType, { icon: LucideIcon; color: string; label: string }> =
  {
    upload: { icon: Upload, color: "#4F46E5", label: "Upload" },
    query: { icon: MessagesSquare, color: "#06B6D4", label: "AI Query" },
    download: { icon: Download, color: "#10B981", label: "Download" },
    report: { icon: FileText, color: "#7C3AED", label: "Report" },
    member: { icon: UserPlus, color: "#F59E0B", label: "Member" },
    security: { icon: ShieldCheck, color: "#EF4444", label: "Security" },
  };

const filters: { value: string; label: string }[] = [
  { value: "all", label: "All" },
  { value: "upload", label: "Uploads" },
  { value: "query", label: "AI Queries" },
  { value: "download", label: "Downloads" },
  { value: "report", label: "Reports" },
  { value: "security", label: "Security" },
];

export default function ActivityPage() {
  const [filter, setFilter] = useState("all");
  const events = activityEvents.filter((e) => filter === "all" || e.type === filter);

  return (
    <div className="space-y-7">
      <PageHeader
        title="Recent Activity"
        description="A complete, auditable timeline of everything happening in your workspace."
      />

      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="flex h-auto flex-wrap">
          {filters.map((f) => (
            <TabsTrigger key={f.value} value={f.value}>
              {f.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Card className="p-6">
        <ol className="before:bg-border relative space-y-6 before:absolute before:top-2 before:left-[19px] before:h-[calc(100%-1rem)] before:w-px">
          {events.map((event, i) => {
            const meta = config[event.type];
            return (
              <motion.li
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative flex gap-4"
              >
                <span
                  className="shadow-soft ring-card z-10 grid size-10 shrink-0 place-items-center rounded-full text-white ring-4"
                  style={{ backgroundColor: meta.color }}
                >
                  <meta.icon className="size-5" />
                </span>
                <div className="border-border bg-background-subtle/50 flex-1 rounded-xl border p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium">{event.title}</p>
                    <span className="text-muted-foreground text-xs">
                      {timeAgo(event.timestamp)}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {event.description}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <Avatar className="size-6">
                      <AvatarFallback className="text-[10px]">
                        {getInitials(event.actor)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-muted-foreground text-xs">{event.actor}</span>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
