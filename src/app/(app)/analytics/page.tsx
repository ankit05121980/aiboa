"use client";

import { motion } from "motion/react";
import {
  Calendar,
  Download,
  FileSpreadsheet,
  FileText,
  ImageIcon,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AreaTrend,
  BarSeries,
  DonutSeries,
  LineSeries,
} from "@/components/charts/charts";
import { Heatmap } from "@/components/charts/heatmap";
import {
  salesByMonthSeries,
  topProductsSeries,
  regionSeries,
  documentTypeSeries,
  weeklyActivitySeries,
  heatmapMatrix,
} from "@/services/mock-data";

const kpis = [
  {
    label: "Total Revenue",
    value: 501400,
    prefix: "$",
    delta: 16.6,
    icon: DollarSign,
    accent: "#4F46E5",
  },
  {
    label: "Total Orders",
    value: 8240,
    delta: 12.1,
    icon: ShoppingCart,
    accent: "#06B6D4",
  },
  {
    label: "Avg. Order Value",
    value: 61,
    prefix: "$",
    delta: 4.2,
    icon: TrendingUp,
    accent: "#7C3AED",
  },
  {
    label: "Active Customers",
    value: 3187,
    delta: 9.4,
    icon: Users,
    accent: "#10B981",
  },
];

const filters = [
  {
    label: "Category",
    options: ["All categories", "Electronics", "Accessories", "Peripherals"],
  },
  {
    label: "Region",
    options: ["All regions", "North America", "Europe", "Asia Pacific", "LATAM"],
  },
  {
    label: "Supplier",
    options: ["All suppliers", "Globex", "Initech", "Umbrella", "Soylent", "Hooli"],
  },
];

export default function AnalyticsPage() {
  const exportAs = (format: string) =>
    toast.success(`Exporting analytics as ${format}…`);

  return (
    <div className="space-y-7">
      <PageHeader
        title="Analytics"
        description="Interactive dashboards generated from your uploaded data."
        actions={
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>
                <Download className="size-4" /> Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => exportAs("PNG")}>
                <ImageIcon /> Export as PNG
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => exportAs("PDF")}>
                <FileText /> Export as PDF
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => exportAs("Excel")}>
                <FileSpreadsheet /> Export as Excel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        }
      />

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
            <Calendar className="size-4" /> Filters
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
            <Select defaultValue="last30">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last7">Last 7 days</SelectItem>
                <SelectItem value="last30">Last 30 days</SelectItem>
                <SelectItem value="quarter">This quarter</SelectItem>
                <SelectItem value="year">This year</SelectItem>
              </SelectContent>
            </Select>
            {filters.map((filter) => (
              <Select key={filter.label} defaultValue={filter.options[0]}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {filter.options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
          </div>
        </div>
      </Card>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <div
                  className="grid size-10 place-items-center rounded-xl text-white"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${kpi.accent}, ${kpi.accent}bb)`,
                  }}
                >
                  <kpi.icon className="size-5" />
                </div>
                <Badge variant="success">+{kpi.delta}%</Badge>
              </div>
              <p className="text-muted-foreground mt-4 text-sm">{kpi.label}</p>
              <p className="mt-1 text-2xl font-bold">
                <CountUp value={kpi.value} prefix={kpi.prefix} />
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue trend</CardTitle>
            <CardDescription>Monthly revenue vs target</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaTrend
              data={salesByMonthSeries}
              categoryKey="month"
              valuePrefix="$"
              series={[
                { key: "revenue", color: "#4F46E5", label: "Revenue" },
                { key: "target", color: "#06B6D4", label: "Target" },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order volume</CardTitle>
            <CardDescription>Uploads & queries by day</CardDescription>
          </CardHeader>
          <CardContent>
            <LineSeries
              data={weeklyActivitySeries}
              categoryKey="day"
              series={[
                { key: "queries", color: "#7C3AED", label: "Queries" },
                { key: "uploads", color: "#10B981", label: "Uploads" },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top products</CardTitle>
            <CardDescription>By units sold this quarter</CardDescription>
          </CardHeader>
          <CardContent>
            <BarSeries
              data={topProductsSeries}
              categoryKey="product"
              layout="vertical"
              series={[{ key: "units", color: "#4F46E5", label: "Units" }]}
            />
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>By region</CardTitle>
              <CardDescription>Revenue share</CardDescription>
            </CardHeader>
            <CardContent>
              <DonutSeries data={regionSeries} height={220} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Doc types</CardTitle>
              <CardDescription>Library mix</CardDescription>
            </CardHeader>
            <CardContent>
              <DonutSeries data={documentTypeSeries} donut={false} height={220} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Supplier on-time delivery</CardTitle>
          <CardDescription>
            Weekly on-time delivery rate (%) by supplier — spot risk at a glance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Heatmap
            rows={heatmapMatrix.rows}
            cols={heatmapMatrix.cols}
            values={heatmapMatrix.values}
          />
        </CardContent>
      </Card>
    </div>
  );
}
