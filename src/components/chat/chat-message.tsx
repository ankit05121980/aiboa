"use client";

import { motion } from "motion/react";
import { Copy, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/chat/markdown";
import {
  AreaTrend,
  BarSeries,
  DonutSeries,
  LineSeries,
} from "@/components/charts/charts";
import type { ChatMessage as ChatMessageType } from "@/types";
import { cn } from "@/lib/utils";

const brandColors = ["#4F46E5", "#06B6D4", "#7C3AED", "#10B981", "#F59E0B"];

function ChartBlock({ chart }: { chart: NonNullable<ChatMessageType["chart"]> }) {
  const series = chart.dataKeys.map((key, i) => ({
    key,
    color: brandColors[i % brandColors.length],
    label: key.charAt(0).toUpperCase() + key.slice(1),
  }));

  return (
    <div className="border-border bg-card mt-3 rounded-xl border p-4">
      <p className="text-muted-foreground mb-2 text-xs font-medium">{chart.title}</p>
      {chart.type === "bar" && (
        <BarSeries
          data={chart.data}
          categoryKey={chart.categoryKey}
          series={series}
          height={240}
          layout="vertical"
        />
      )}
      {chart.type === "line" && (
        <LineSeries
          data={chart.data}
          categoryKey={chart.categoryKey}
          series={series}
          valuePrefix="$"
          height={240}
        />
      )}
      {chart.type === "area" && (
        <AreaTrend
          data={chart.data}
          categoryKey={chart.categoryKey}
          series={series}
          height={240}
        />
      )}
      {chart.type === "pie" && (
        <DonutSeries
          data={chart.data.map((d, i) => ({
            name: String(d[chart.categoryKey]),
            value: Number(d[chart.dataKeys[0]]),
            color: (d.color as string) ?? brandColors[i % brandColors.length],
          }))}
          height={240}
        />
      )}
    </div>
  );
}

export function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("flex gap-3", isUser && "flex-row-reverse")}
    >
      <Avatar className="size-9 shrink-0">
        {isUser ? (
          <AvatarFallback>AT</AvatarFallback>
        ) : (
          <AvatarFallback className="gradient-brand">
            <Sparkles className="size-4" />
          </AvatarFallback>
        )}
      </Avatar>

      <div
        className={cn(
          "max-w-[85%] min-w-0 space-y-1",
          isUser && "flex flex-col items-end"
        )}
      >
        <div
          className={cn(
            "shadow-soft rounded-2xl px-4 py-3",
            isUser
              ? "gradient-brand text-white"
              : "border-border bg-card text-card-foreground border"
          )}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed">{message.content}</p>
          ) : (
            <Markdown>{message.content}</Markdown>
          )}

          {message.chart && <ChartBlock chart={message.chart} />}

          {message.table && (
            <div className="border-border mt-3 overflow-x-auto rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-muted-foreground text-left">
                  <tr>
                    {message.table.columns.map((c) => (
                      <th key={c} className="px-3 py-2 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {message.table.rows.map((row, i) => (
                    <tr key={i} className="border-border border-t">
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={cn(
                            "px-3 py-2",
                            j === 0
                              ? "text-foreground font-medium"
                              : "text-muted-foreground"
                          )}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {!isUser && (
          <div className="flex items-center gap-2 px-1">
            {message.sources?.map((src) => (
              <Badge key={src} variant="muted" className="gap-1 text-[10px]">
                <FileText className="size-3" /> {src}
              </Badge>
            ))}
            <button
              onClick={() => {
                navigator.clipboard.writeText(message.content);
                toast.success("Copied to clipboard");
              }}
              className="text-muted-foreground hover:text-foreground ml-auto transition-colors"
              aria-label="Copy"
            >
              <Copy className="size-3.5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/** Animated three-dot typing indicator shown while the assistant "thinks". */
export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3"
    >
      <Avatar className="size-9 shrink-0">
        <AvatarFallback className="gradient-brand">
          <Sparkles className="size-4" />
        </AvatarFallback>
      </Avatar>
      <div className="border-border bg-card flex items-center gap-1.5 rounded-2xl border px-4 py-4">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="bg-muted-foreground size-2 rounded-full"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
