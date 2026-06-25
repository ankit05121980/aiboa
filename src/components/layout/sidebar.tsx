"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ChevronLeft, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { primaryNav, secondaryNav } from "@/lib/navigation";
import type { NavItem } from "@/types";
import { cn } from "@/lib/utils";

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate?: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse, onNavigate }: SidebarProps) {
  const pathname = usePathname();

  const renderItem = (item: NavItem) => {
    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
    const link = (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        className={cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
          active
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
          collapsed && "justify-center px-0"
        )}
      >
        {active && (
          <motion.span
            layoutId="sidebar-active"
            className="gradient-brand absolute left-0 h-6 w-1 rounded-r-full"
          />
        )}
        <item.icon className="size-5 shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge && (
              <Badge variant="accent" className="px-1.5 py-0 text-[10px]">
                {item.badge}
              </Badge>
            )}
          </>
        )}
      </Link>
    );

    if (collapsed) {
      return (
        <Tooltip key={item.href} delayDuration={0}>
          <TooltipTrigger asChild>{link}</TooltipTrigger>
          <TooltipContent side="right">{item.label}</TooltipContent>
        </Tooltip>
      );
    }
    return link;
  };

  return (
    <TooltipProvider>
      <aside
        className={cn(
          "border-border bg-sidebar flex h-full flex-col border-r transition-[width] duration-300",
          collapsed ? "w-[76px]" : "w-64"
        )}
      >
        <div
          className={cn(
            "border-border flex h-16 items-center border-b px-4",
            collapsed && "justify-center px-0"
          )}
        >
          {collapsed ? (
            <Logo href="/dashboard" showWordmark={false} />
          ) : (
            <Logo href="/dashboard" />
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {!collapsed && (
            <p className="text-muted-foreground px-3 pt-2 pb-1.5 text-[11px] font-semibold tracking-wider uppercase">
              Workspace
            </p>
          )}
          {primaryNav.map(renderItem)}

          <div className="bg-border my-3 h-px" />

          {!collapsed && (
            <p className="text-muted-foreground px-3 pb-1.5 text-[11px] font-semibold tracking-wider uppercase">
              Account
            </p>
          )}
          {secondaryNav.map(renderItem)}
        </nav>

        {!collapsed && (
          <div className="p-3">
            <div className="gradient-brand shadow-glow relative overflow-hidden rounded-2xl p-4 text-white">
              <div className="bg-grid absolute inset-0 opacity-20" />
              <div className="relative">
                <Sparkles className="size-5" />
                <p className="mt-2 text-sm font-semibold">Upgrade to Pro</p>
                <p className="mt-1 text-xs text-white/80">
                  Unlock unlimited documents and reports.
                </p>
                <Button
                  size="sm"
                  className="text-primary mt-3 w-full bg-white hover:bg-white/90"
                  asChild
                >
                  <Link href="/subscription">Upgrade</Link>
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="border-border border-t p-3">
          <Button
            variant="ghost"
            size={collapsed ? "icon" : "sm"}
            onClick={onToggleCollapse}
            className={cn(
              "text-muted-foreground w-full",
              !collapsed && "justify-start"
            )}
          >
            <ChevronLeft
              className={cn("size-4 transition-transform", collapsed && "rotate-180")}
            />
            {!collapsed && "Collapse"}
          </Button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
