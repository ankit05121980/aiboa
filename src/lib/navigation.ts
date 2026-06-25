import {
  LayoutDashboard,
  Files,
  MessagesSquare,
  BarChart3,
  FileText,
  Activity,
  BookOpen,
  Settings,
  User,
  CreditCard,
  LifeBuoy,
} from "lucide-react";
import type { NavItem } from "@/types";

/** Primary product navigation rendered in the dashboard sidebar. */
export const primaryNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Files", href: "/files", icon: Files },
  { label: "AI Chat", href: "/chat", icon: MessagesSquare, badge: "New" },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Recent Activity", href: "/activity", icon: Activity },
  { label: "Knowledge Base", href: "/knowledge", icon: BookOpen },
];

/** Account-level navigation shown lower in the sidebar. */
export const secondaryNav: NavItem[] = [
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Subscription", href: "/subscription", icon: CreditCard },
  { label: "Support", href: "/support", icon: LifeBuoy },
];
