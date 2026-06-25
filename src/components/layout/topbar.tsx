"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Check,
  ChevronsUpDown,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
  CreditCard,
  LifeBuoy,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { notifications, workspaces } from "@/services/mock-data";
import { timeAgo } from "@/lib/utils";

interface TopbarProps {
  onOpenMobileNav: () => void;
}

export function Topbar({ onOpenMobileNav }: TopbarProps) {
  const router = useRouter();
  const [activeWorkspace, setActiveWorkspace] = useState(workspaces[0]);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="border-border glass sticky top-0 z-30 flex h-16 items-center gap-2 border-b px-4 sm:gap-3 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onOpenMobileNav}
        aria-label="Open navigation"
      >
        <Menu />
      </Button>

      {/* Workspace switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="border-border bg-card hover:bg-muted flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-sm font-medium transition-colors">
            <span className="gradient-brand grid size-7 place-items-center rounded-lg text-xs font-semibold text-white">
              {activeWorkspace.initials}
            </span>
            <span className="hidden max-w-[140px] truncate sm:block">
              {activeWorkspace.name}
            </span>
            <ChevronsUpDown className="text-muted-foreground size-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64">
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
          {workspaces.map((ws) => (
            <DropdownMenuItem
              key={ws.id}
              onClick={() => setActiveWorkspace(ws)}
              className="gap-2.5"
            >
              <span className="gradient-brand grid size-7 place-items-center rounded-lg text-xs font-semibold text-white">
                {ws.initials}
              </span>
              <span className="flex-1">
                <span className="text-foreground block text-sm font-medium">
                  {ws.name}
                </span>
                <span className="text-muted-foreground block text-xs">
                  {ws.plan} plan
                </span>
              </span>
              {ws.id === activeWorkspace.id && (
                <Check className="text-primary size-4" />
              )}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-primary">
            <Plus className="size-4" /> Create workspace
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Search */}
      <div className="relative ml-1 hidden max-w-md flex-1 md:block">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <input
          placeholder="Search files, reports, conversations…"
          className="border-border bg-card placeholder:text-muted-foreground focus:border-primary focus:ring-primary/30 h-10 w-full rounded-xl border pr-16 pl-9 text-sm transition-all outline-none focus:ring-2"
        />
        <kbd className="border-border bg-muted text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2 rounded-md border px-1.5 py-0.5 text-[10px] font-medium">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search">
          <Search />
        </Button>
        <ThemeToggle />

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label="Notifications"
            >
              <Bell />
              {unread > 0 && (
                <span className="bg-danger absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full text-[9px] font-bold text-white">
                  {unread}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-sm font-semibold">Notifications</span>
              <Badge variant="muted">{unread} new</Badge>
            </div>
            <DropdownMenuSeparator />
            {notifications.map((n) => (
              <DropdownMenuItem
                key={n.id}
                className="flex flex-col items-start gap-0.5 py-2.5"
              >
                <div className="flex w-full items-center gap-2">
                  {!n.read && <span className="bg-primary size-1.5 rounded-full" />}
                  <span className="text-foreground text-sm font-medium">{n.title}</span>
                  <span className="text-muted-foreground ml-auto text-[11px]">
                    {timeAgo(n.timestamp)}
                  </span>
                </div>
                <span className="text-muted-foreground text-xs">{n.description}</span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="text-primary justify-center">
              <Link href="/activity">View all activity</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="hover:ring-primary/30 ml-1 rounded-full ring-2 ring-transparent transition-all"
            >
              <Avatar className="size-9">
                <AvatarFallback>AT</AvatarFallback>
              </Avatar>
            </motion.button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <div className="flex items-center gap-3 px-2.5 py-2">
              <Avatar className="size-10">
                <AvatarFallback>AT</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Ava Thompson</p>
                <p className="text-muted-foreground truncate text-xs">
                  ava@northwind.co
                </p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/profile">
                <User /> Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <Settings /> Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/subscription">
                <CreditCard /> Subscription
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/support">
                <LifeBuoy /> Support
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-danger"
              onClick={() => router.push("/login")}
            >
              <LogOut /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
