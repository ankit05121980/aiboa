"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Download, MessagesSquare, Upload } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { FileTypeIcon, fileTypeLabel } from "@/components/dashboard/file-type-icon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AreaTrend, BarSeries, DonutSeries } from "@/components/charts/charts";
import {
  dashboardKpis,
  filesUploadedSeries,
  weeklyActivitySeries,
  documentTypeSeries,
  businessFiles,
  conversations,
} from "@/services/mock-data";
import { formatBytes, timeAgo } from "@/lib/utils";

export default function DashboardPage() {
  const latestFiles = businessFiles.slice(0, 5);
  const recentQuestions = conversations.slice(0, 4);

  return (
    <div className="space-y-7">
      <PageHeader
        title="Good morning, Ava 👋"
        description="Here's what's happening across Northwind Trading today."
        actions={
          <>
            <Button variant="secondary" asChild>
              <Link href="/files">
                <Upload className="size-4" /> Upload
              </Link>
            </Button>
            <Button asChild>
              <Link href="/chat">
                <MessagesSquare className="size-4" /> Ask AI
              </Link>
            </Button>
          </>
        }
      />

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {dashboardKpis.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Files uploaded</CardTitle>
              <CardDescription>Uploads vs processed, last 8 months</CardDescription>
            </div>
            <Badge variant="success">+12.4%</Badge>
          </CardHeader>
          <CardContent>
            <AreaTrend
              data={filesUploadedSeries}
              categoryKey="month"
              series={[
                { key: "files", color: "#4F46E5", label: "Uploaded" },
                { key: "processed", color: "#06B6D4", label: "Processed" },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Document types</CardTitle>
            <CardDescription>Distribution across your library</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutSeries data={documentTypeSeries} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Weekly activity</CardTitle>
            <CardDescription>Uploads & AI queries this week</CardDescription>
          </CardHeader>
          <CardContent>
            <BarSeries
              data={weeklyActivitySeries}
              categoryKey="day"
              height={260}
              series={[
                { key: "uploads", color: "#7C3AED", label: "Uploads" },
                { key: "queries", color: "#06B6D4", label: "Queries" },
              ]}
            />
          </CardContent>
        </Card>

        {/* Latest uploads */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Latest uploads</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/files">
                View all <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-1">
            {latestFiles.map((file, i) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-muted flex items-center gap-3 rounded-xl p-2 transition-colors"
              >
                <FileTypeIcon type={file.type} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="text-muted-foreground text-xs">
                    {fileTypeLabel(file.type)} · {formatBytes(file.size)}
                  </p>
                </div>
                <span className="text-muted-foreground text-xs">
                  {timeAgo(file.uploadedAt)}
                </span>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        {/* Recent AI questions */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Recent AI questions</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/chat">
                Open chat <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-1">
            {recentQuestions.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href="/chat"
                  className="hover:bg-muted flex items-start gap-3 rounded-xl p-2 transition-colors"
                >
                  <span className="bg-primary/10 text-primary mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg">
                    <MessagesSquare className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{c.title}</p>
                    <p className="text-muted-foreground truncate text-xs">
                      {c.preview}
                    </p>
                  </div>
                  <span className="text-muted-foreground text-xs">
                    {timeAgo(c.updatedAt)}
                  </span>
                </Link>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions banner */}
      <Card className="gradient-brand relative overflow-hidden border-none text-white">
        <div className="bg-grid absolute inset-0 opacity-20" />
        <CardContent className="relative flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-semibold">Generate an executive summary</h3>
            <p className="mt-1 text-sm text-white/85">
              Let InsightOS turn your latest data into a board-ready report in seconds.
            </p>
          </div>
          <div className="flex gap-2">
            <Button className="text-primary bg-white hover:bg-white/90" asChild>
              <Link href="/reports">
                <Download className="size-4" /> Generate report
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
