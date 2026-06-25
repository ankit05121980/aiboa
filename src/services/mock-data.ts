import { Files, FileCheck2, MessagesSquare, FileText, HardDrive } from "lucide-react";
import {
  BadgeDollarSign,
  ShieldCheck,
  PackageSearch,
  TriangleAlert,
  ClipboardList,
  Truck,
} from "lucide-react";
import type {
  ActivityEvent,
  BusinessFile,
  Conversation,
  KpiStat,
  NotificationItem,
  PricingPlan,
  ReportTemplate,
  Workspace,
} from "@/types";

/* -------------------------------------------------------------------------- */
/*  Workspaces                                                                */
/* -------------------------------------------------------------------------- */
export const workspaces: Workspace[] = [
  { id: "ws-1", name: "Northwind Trading", plan: "Pro", initials: "NT" },
  { id: "ws-2", name: "Acme Logistics", plan: "Enterprise", initials: "AL" },
  { id: "ws-3", name: "Bright Retail Co.", plan: "Free", initials: "BR" },
];

/* -------------------------------------------------------------------------- */
/*  Home dashboard KPIs                                                       */
/* -------------------------------------------------------------------------- */
export const dashboardKpis: KpiStat[] = [
  { label: "Total Files", value: 1284, delta: 12.4, icon: Files, accent: "#4F46E5" },
  {
    label: "Documents Processed",
    value: 1192,
    delta: 8.1,
    icon: FileCheck2,
    accent: "#06B6D4",
  },
  {
    label: "AI Conversations",
    value: 3427,
    delta: 23.6,
    icon: MessagesSquare,
    accent: "#7C3AED",
  },
  {
    label: "Generated Reports",
    value: 246,
    delta: 5.2,
    icon: FileText,
    accent: "#10B981",
  },
  {
    label: "Storage Used",
    value: 64,
    suffix: " GB",
    delta: 3.4,
    icon: HardDrive,
    accent: "#F59E0B",
  },
];

/* -------------------------------------------------------------------------- */
/*  Chart datasets                                                            */
/* -------------------------------------------------------------------------- */
export const filesUploadedSeries = [
  { month: "Jan", files: 64, processed: 58 },
  { month: "Feb", files: 88, processed: 80 },
  { month: "Mar", files: 121, processed: 110 },
  { month: "Apr", files: 96, processed: 92 },
  { month: "May", files: 142, processed: 138 },
  { month: "Jun", files: 178, processed: 170 },
  { month: "Jul", files: 203, processed: 192 },
  { month: "Aug", files: 188, processed: 181 },
];

export const weeklyActivitySeries = [
  { day: "Mon", uploads: 18, queries: 42 },
  { day: "Tue", uploads: 24, queries: 58 },
  { day: "Wed", uploads: 31, queries: 73 },
  { day: "Thu", uploads: 22, queries: 64 },
  { day: "Fri", uploads: 38, queries: 89 },
  { day: "Sat", uploads: 12, queries: 28 },
  { day: "Sun", uploads: 9, queries: 19 },
];

export const documentTypeSeries = [
  { name: "Excel", value: 486, color: "#10B981" },
  { name: "CSV", value: 312, color: "#06B6D4" },
  { name: "PDF", value: 298, color: "#EF4444" },
  { name: "Word", value: 188, color: "#4F46E5" },
];

export const salesByMonthSeries = [
  { month: "Jan", revenue: 42000, target: 40000 },
  { month: "Feb", revenue: 38500, target: 41000 },
  { month: "Mar", revenue: 51200, target: 44000 },
  { month: "Apr", revenue: 47800, target: 46000 },
  { month: "May", revenue: 62400, target: 50000 },
  { month: "Jun", revenue: 71800, target: 55000 },
  { month: "Jul", revenue: 68200, target: 60000 },
  { month: "Aug", revenue: 79500, target: 65000 },
];

export const topProductsSeries = [
  { product: "Aurora Headset", units: 1240 },
  { product: "Nimbus Keyboard", units: 980 },
  { product: "Pulse Monitor", units: 870 },
  { product: "Vertex Mouse", units: 760 },
  { product: "Halo Webcam", units: 540 },
];

export const regionSeries = [
  { name: "North America", value: 38, color: "#4F46E5" },
  { name: "Europe", value: 27, color: "#7C3AED" },
  { name: "Asia Pacific", value: 22, color: "#06B6D4" },
  { name: "LATAM", value: 13, color: "#10B981" },
];

export const supplierHeatmap = [
  { supplier: "Globex", onTime: 96, delayed: 4, risk: "low" },
  { supplier: "Initech", onTime: 81, delayed: 19, risk: "medium" },
  { supplier: "Umbrella", onTime: 68, delayed: 32, risk: "high" },
  { supplier: "Soylent", onTime: 92, delayed: 8, risk: "low" },
  { supplier: "Hooli", onTime: 74, delayed: 26, risk: "medium" },
];

/** Supplier on-time delivery rate by week — drives the analytics heatmap. */
export const heatmapMatrix = {
  rows: ["Globex", "Initech", "Umbrella", "Soylent", "Hooli"],
  cols: ["W1", "W2", "W3", "W4", "W5", "W6"],
  values: [
    [98, 95, 97, 96, 99, 94],
    [88, 76, 81, 70, 84, 79],
    [72, 61, 55, 68, 49, 64],
    [94, 90, 93, 96, 91, 95],
    [80, 74, 69, 77, 71, 73],
  ],
};

/* -------------------------------------------------------------------------- */
/*  Files                                                                     */
/* -------------------------------------------------------------------------- */
export const businessFiles: BusinessFile[] = [
  {
    id: "f-1",
    name: "Q3-Sales-Performance.xlsx",
    type: "xlsx",
    size: 2_412_544,
    rows: 4820,
    status: "ready",
    uploadedAt: "2026-06-24T09:24:00Z",
    folder: "Sales",
    tags: ["sales", "quarterly"],
    favorite: true,
    owner: "Ava Thompson",
    encrypted: true,
    version: 3,
  },
  {
    id: "f-2",
    name: "Supplier-Delivery-Log.csv",
    type: "csv",
    size: 845_201,
    rows: 12940,
    status: "ready",
    uploadedAt: "2026-06-23T14:10:00Z",
    folder: "Operations",
    tags: ["suppliers", "logistics"],
    favorite: false,
    owner: "Marcus Lee",
    encrypted: true,
    version: 1,
  },
  {
    id: "f-3",
    name: "Vendor-Master-Agreement.pdf",
    type: "pdf",
    size: 4_120_998,
    pages: 38,
    status: "ready",
    uploadedAt: "2026-06-22T11:02:00Z",
    folder: "Legal",
    tags: ["contracts", "legal"],
    favorite: true,
    owner: "Priya Nair",
    encrypted: true,
    version: 2,
  },
  {
    id: "f-4",
    name: "Overdue-Invoices-June.xlsx",
    type: "xlsx",
    size: 1_204_223,
    rows: 1820,
    status: "processing",
    uploadedAt: "2026-06-25T08:40:00Z",
    folder: "Finance",
    tags: ["invoices", "finance"],
    favorite: false,
    owner: "Ava Thompson",
    encrypted: true,
    version: 1,
  },
  {
    id: "f-5",
    name: "Inventory-Snapshot.csv",
    type: "csv",
    size: 622_010,
    rows: 8200,
    status: "ready",
    uploadedAt: "2026-06-21T16:30:00Z",
    folder: "Operations",
    tags: ["inventory"],
    favorite: false,
    owner: "Marcus Lee",
    encrypted: true,
    version: 5,
  },
  {
    id: "f-6",
    name: "Annual-Strategy-Brief.docx",
    type: "docx",
    size: 988_120,
    pages: 14,
    status: "ready",
    uploadedAt: "2026-06-20T10:15:00Z",
    folder: "Executive",
    tags: ["strategy", "executive"],
    favorite: true,
    owner: "Daniel Cho",
    encrypted: true,
    version: 4,
  },
  {
    id: "f-7",
    name: "Marketing-Spend-2026.xlsx",
    type: "xlsx",
    size: 1_788_004,
    rows: 3120,
    status: "ready",
    uploadedAt: "2026-06-19T13:45:00Z",
    folder: "Marketing",
    tags: ["marketing", "budget"],
    favorite: false,
    owner: "Sofia Reyes",
    encrypted: true,
    version: 2,
  },
  {
    id: "f-8",
    name: "Risk-Assessment-H1.pdf",
    type: "pdf",
    size: 3_004_777,
    pages: 26,
    status: "failed",
    uploadedAt: "2026-06-18T09:05:00Z",
    folder: "Compliance",
    tags: ["risk", "compliance"],
    favorite: false,
    owner: "Priya Nair",
    encrypted: true,
    version: 1,
  },
];

/** Example spreadsheet preview rows used by the file preview screen. */
export const previewTable = {
  columns: ["Order ID", "Product", "Region", "Units", "Revenue", "Status"],
  rows: [
    ["#10241", "Aurora Headset", "North America", 120, "$14,400", "Fulfilled"],
    ["#10242", "Nimbus Keyboard", "Europe", 88, "$7,920", "Fulfilled"],
    ["#10243", "Pulse Monitor", "Asia Pacific", 64, "$19,200", "Pending"],
    ["#10244", "Vertex Mouse", "North America", 210, "$8,400", "Fulfilled"],
    ["#10245", "Halo Webcam", "LATAM", 54, "$5,940", "Backorder"],
    ["#10246", "Aurora Headset", "Europe", 96, "$11,520", "Fulfilled"],
    ["#10247", "Pulse Monitor", "North America", 38, "$11,400", "Pending"],
    ["#10248", "Nimbus Keyboard", "Asia Pacific", 142, "$12,780", "Fulfilled"],
    ["#10249", "Halo Webcam", "Europe", 71, "$7,810", "Fulfilled"],
    ["#10250", "Vertex Mouse", "LATAM", 60, "$2,400", "Backorder"],
  ] as (string | number)[][],
};

/* -------------------------------------------------------------------------- */
/*  Conversations                                                             */
/* -------------------------------------------------------------------------- */
export const conversations: Conversation[] = [
  {
    id: "c-1",
    title: "Top selling products Q3",
    updatedAt: "2026-06-25T08:10:00Z",
    preview: "Aurora Headset leads with 1,240 units sold...",
    messages: [
      {
        id: "m-1",
        role: "user",
        content: "Show me the top selling products this quarter.",
        createdAt: "2026-06-25T08:09:00Z",
      },
      {
        id: "m-2",
        role: "assistant",
        createdAt: "2026-06-25T08:10:00Z",
        content:
          "Here are your **top 5 products by units sold** in Q3, based on `Q3-Sales-Performance.xlsx`. The **Aurora Headset** is your clear leader, accounting for **27%** of unit volume.",
        chart: {
          type: "bar",
          title: "Top products by units sold",
          categoryKey: "product",
          dataKeys: ["units"],
          data: topProductsSeries,
        },
        sources: ["Q3-Sales-Performance.xlsx"],
      },
    ],
  },
  {
    id: "c-2",
    title: "Supplier delivery delays",
    updatedAt: "2026-06-24T17:42:00Z",
    preview: "Umbrella has the highest delay rate at 32%...",
    messages: [],
  },
  {
    id: "c-3",
    title: "Overdue invoices summary",
    updatedAt: "2026-06-24T11:18:00Z",
    preview: "There are 42 overdue invoices totalling $128,400...",
    messages: [],
  },
  {
    id: "c-4",
    title: "Monthly revenue comparison",
    updatedAt: "2026-06-23T15:05:00Z",
    preview: "Revenue grew 16.6% month over month in August...",
    messages: [],
  },
];

export const suggestedPrompts = [
  "Show me top selling products.",
  "Which supplier delayed deliveries?",
  "Compare sales by month.",
  "Which invoices are overdue?",
  "Generate an executive summary.",
  "Find anomalies in revenue.",
];

/* -------------------------------------------------------------------------- */
/*  Activity & notifications                                                  */
/* -------------------------------------------------------------------------- */
export const activityEvents: ActivityEvent[] = [
  {
    id: "a-1",
    type: "upload",
    title: "Uploaded Overdue-Invoices-June.xlsx",
    description: "1,820 rows · Finance folder",
    actor: "Ava Thompson",
    timestamp: "2026-06-25T08:40:00Z",
  },
  {
    id: "a-2",
    type: "query",
    title: "Asked: Which supplier delayed deliveries?",
    description: "InsightOS analysed Supplier-Delivery-Log.csv",
    actor: "Marcus Lee",
    timestamp: "2026-06-25T08:12:00Z",
  },
  {
    id: "a-3",
    type: "report",
    title: "Generated Executive Summary",
    description: "Exported as PDF · 6 pages",
    actor: "Daniel Cho",
    timestamp: "2026-06-24T19:30:00Z",
  },
  {
    id: "a-4",
    type: "download",
    title: "Downloaded Q3-Sales-Performance insights",
    description: "Excel export · 4,820 rows",
    actor: "Sofia Reyes",
    timestamp: "2026-06-24T16:02:00Z",
  },
  {
    id: "a-5",
    type: "security",
    title: "Enabled SSO enforcement",
    description: "All members now require Google SSO",
    actor: "Priya Nair",
    timestamp: "2026-06-24T10:48:00Z",
  },
  {
    id: "a-6",
    type: "member",
    title: "Invited new analyst",
    description: "jordan@northwind.co joined as Editor",
    actor: "Daniel Cho",
    timestamp: "2026-06-23T14:20:00Z",
  },
];

export const notifications: NotificationItem[] = [
  {
    id: "n-1",
    title: "Processing complete",
    description: "Overdue-Invoices-June.xlsx is ready to query.",
    timestamp: "2026-06-25T08:46:00Z",
    read: false,
    type: "upload",
  },
  {
    id: "n-2",
    title: "Anomaly detected",
    description: "Revenue dropped 18% for the LATAM region last week.",
    timestamp: "2026-06-25T07:30:00Z",
    read: false,
    type: "query",
  },
  {
    id: "n-3",
    title: "Report shared",
    description: "Daniel shared the Q3 Executive Summary with you.",
    timestamp: "2026-06-24T19:32:00Z",
    read: true,
    type: "report",
  },
];

/* -------------------------------------------------------------------------- */
/*  Report templates                                                          */
/* -------------------------------------------------------------------------- */
export const reportTemplates: ReportTemplate[] = [
  {
    id: "r-exec",
    title: "Executive Summary",
    description: "A board-ready overview of performance, risks and momentum.",
    icon: ClipboardList,
    accent: "#4F46E5",
    estPages: 6,
    category: "Leadership",
  },
  {
    id: "r-business",
    title: "Business Report",
    description: "Operational deep-dive across sales, ops and marketing.",
    icon: FileText,
    accent: "#7C3AED",
    estPages: 12,
    category: "Operations",
  },
  {
    id: "r-financial",
    title: "Financial Summary",
    description: "Revenue, margins, cash flow and outstanding invoices.",
    icon: BadgeDollarSign,
    accent: "#10B981",
    estPages: 8,
    category: "Finance",
  },
  {
    id: "r-inventory",
    title: "Inventory Report",
    description: "Stock levels, turnover and reorder recommendations.",
    icon: PackageSearch,
    accent: "#06B6D4",
    estPages: 7,
    category: "Operations",
  },
  {
    id: "r-supplier",
    title: "Supplier Report",
    description: "On-time delivery, reliability scoring and risk flags.",
    icon: Truck,
    accent: "#F59E0B",
    estPages: 9,
    category: "Procurement",
  },
  {
    id: "r-risk",
    title: "Risk Report",
    description: "Compliance, financial and operational risk assessment.",
    icon: TriangleAlert,
    accent: "#EF4444",
    estPages: 10,
    category: "Compliance",
  },
];

/* -------------------------------------------------------------------------- */
/*  Pricing                                                                   */
/* -------------------------------------------------------------------------- */
export const pricingPlans: PricingPlan[] = [
  {
    name: "Free",
    price: 0,
    cadence: "/mo",
    description: "For individuals exploring conversational analytics.",
    cta: "Start Free",
    features: [
      "5 documents / month",
      "100 AI questions / month",
      "Basic charts & dashboards",
      "1 workspace",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: 49,
    cadence: "/mo",
    description: "For growing teams that live in their data.",
    cta: "Start 14-day trial",
    highlighted: true,
    features: [
      "Unlimited documents",
      "10,000 AI questions / month",
      "Advanced analytics & exports",
      "5 workspaces",
      "Report generator (PDF / DOCX)",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organisations with security & scale requirements.",
    cta: "Talk to sales",
    features: [
      "Everything in Pro",
      "SSO, SCIM & RBAC",
      "Audit logs & versioning",
      "Dedicated encryption keys",
      "On-prem / VPC deployment",
      "24/7 white-glove support",
    ],
  },
];

export const securityFeatures = [
  {
    icon: ShieldCheck,
    title: "SOC 2 Type II",
    description: "Independently audited security controls and processes.",
  },
  {
    icon: ShieldCheck,
    title: "AES-256 Encryption",
    description: "Data encrypted at rest and in transit, always.",
  },
  {
    icon: ShieldCheck,
    title: "GDPR & HIPAA ready",
    description: "Regional data residency and compliance controls.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based access",
    description: "Granular permissions, SSO and SCIM provisioning.",
  },
];
