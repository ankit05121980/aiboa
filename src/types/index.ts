import type { LucideIcon } from "lucide-react";

export type FileType = "xlsx" | "csv" | "pdf" | "docx";
export type FileStatus = "processing" | "ready" | "failed";

export interface BusinessFile {
  id: string;
  name: string;
  type: FileType;
  size: number;
  rows?: number;
  pages?: number;
  status: FileStatus;
  uploadedAt: string;
  folder: string;
  tags: string[];
  favorite: boolean;
  owner: string;
  encrypted: boolean;
  version: number;
}

export type MessageRole = "user" | "assistant";

export interface ChatChartPayload {
  type: "bar" | "line" | "pie" | "area";
  title: string;
  data: Record<string, string | number>[];
  dataKeys: string[];
  categoryKey: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  chart?: ChatChartPayload;
  table?: { columns: string[]; rows: (string | number)[][] };
  sources?: string[];
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  preview: string;
  messages: ChatMessage[];
}

export type ActivityType =
  | "upload"
  | "query"
  | "download"
  | "report"
  | "member"
  | "security";

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  actor: string;
  timestamp: string;
}

export interface ReportTemplate {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  estPages: number;
  category: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: ActivityType;
}

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface PricingPlan {
  name: string;
  price: number | "Custom";
  cadence?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface Workspace {
  id: string;
  name: string;
  plan: "Free" | "Pro" | "Enterprise";
  initials: string;
}

export interface KpiStat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: number;
  icon: LucideIcon;
  accent: string;
}
