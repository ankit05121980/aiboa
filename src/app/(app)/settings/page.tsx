"use client";

import { useState } from "react";
import {
  Building2,
  Users,
  Bell,
  KeyRound,
  HardDrive,
  CreditCard,
  Palette,
  Languages,
  Copy,
  RefreshCw,
  Plus,
  Check,
  Monitor,
  Moon,
  Sun,
  ShieldCheck,
} from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getInitials, cn } from "@/lib/utils";

const tabs = [
  { value: "workspace", label: "Workspace", icon: Building2 },
  { value: "users", label: "Users", icon: Users },
  { value: "notifications", label: "Notifications", icon: Bell },
  { value: "api", label: "API Keys", icon: KeyRound },
  { value: "storage", label: "Storage", icon: HardDrive },
  { value: "billing", label: "Billing", icon: CreditCard },
  { value: "appearance", label: "Theme", icon: Palette },
  { value: "language", label: "Language", icon: Languages },
];

const members = [
  { name: "Ava Thompson", email: "ava@northwind.co", role: "Owner", status: "Active" },
  {
    name: "Marcus Lee",
    email: "marcus@northwind.co",
    role: "Editor",
    status: "Active",
  },
  { name: "Priya Nair", email: "priya@northwind.co", role: "Admin", status: "Active" },
  {
    name: "Sofia Reyes",
    email: "sofia@northwind.co",
    role: "Viewer",
    status: "Invited",
  },
];

const apiKeys = [
  { name: "Production", key: "sk_live_•••••••••••••4f2a", created: "Apr 2, 2026" },
  { name: "Development", key: "sk_test_•••••••••••••9c1b", created: "May 18, 2026" },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [notif, setNotif] = useState({
    uploads: true,
    anomalies: true,
    reports: true,
    weekly: false,
    product: true,
  });

  return (
    <div className="space-y-7">
      <PageHeader
        title="Settings"
        description="Manage your workspace, team, security and preferences."
      />

      <Tabs defaultValue="workspace">
        <TabsList className="flex h-auto flex-wrap">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              <tab.icon className="size-4" /> {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Workspace */}
        <TabsContent value="workspace">
          <Card>
            <CardHeader>
              <CardTitle>Workspace details</CardTitle>
              <CardDescription>Update your organisation profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="gradient-brand grid size-16 place-items-center rounded-2xl text-xl font-bold text-white">
                  NT
                </span>
                <Button variant="secondary">Change logo</Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Workspace name</Label>
                  <Input defaultValue="Northwind Trading" />
                </div>
                <div className="space-y-2">
                  <Label>Industry</Label>
                  <Input defaultValue="Wholesale & Distribution" />
                </div>
                <div className="space-y-2">
                  <Label>Company size</Label>
                  <Select defaultValue="51-200">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10</SelectItem>
                      <SelectItem value="11-50">11-50</SelectItem>
                      <SelectItem value="51-200">51-200</SelectItem>
                      <SelectItem value="200+">200+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Website</Label>
                  <Input defaultValue="northwind.co" />
                </div>
              </div>
              <SecurityRow />
              <div className="flex justify-end">
                <Button onClick={() => toast.success("Workspace updated")}>
                  Save changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users */}
        <TabsContent value="users">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Team members</CardTitle>
                <CardDescription>Manage access and roles (RBAC).</CardDescription>
              </div>
              <Button onClick={() => toast.success("Invite sent")}>
                <Plus className="size-4" /> Invite
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {members.map((m) => (
                <div
                  key={m.email}
                  className="border-border flex items-center gap-3 rounded-xl border p-3"
                >
                  <Avatar className="size-9">
                    <AvatarFallback>{getInitials(m.name)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{m.name}</p>
                    <p className="text-muted-foreground truncate text-xs">{m.email}</p>
                  </div>
                  <Badge variant={m.status === "Active" ? "success" : "warning"}>
                    {m.status}
                  </Badge>
                  <Select defaultValue={m.role}>
                    <SelectTrigger className="w-[110px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Owner">Owner</SelectItem>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification preferences</CardTitle>
              <CardDescription>Choose what InsightOS alerts you about.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-1">
              {[
                {
                  key: "uploads",
                  label: "Document processing complete",
                  desc: "When an uploaded file finishes processing.",
                },
                {
                  key: "anomalies",
                  label: "Anomaly detection",
                  desc: "When InsightOS spots an unusual trend.",
                },
                {
                  key: "reports",
                  label: "Report shared with me",
                  desc: "When a teammate shares a report.",
                },
                {
                  key: "weekly",
                  label: "Weekly digest",
                  desc: "A summary of your key metrics every Monday.",
                },
                {
                  key: "product",
                  label: "Product updates",
                  desc: "New features and improvements.",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="hover:bg-muted/40 flex items-center justify-between rounded-xl p-3 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-muted-foreground text-xs">{item.desc}</p>
                  </div>
                  <Switch
                    checked={notif[item.key as keyof typeof notif]}
                    onCheckedChange={(v) => setNotif((p) => ({ ...p, [item.key]: v }))}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Keys */}
        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>API keys</CardTitle>
              <CardDescription>
                Use these keys to integrate InsightOS with your stack.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {apiKeys.map((k) => (
                <div
                  key={k.name}
                  className="border-border flex flex-wrap items-center gap-3 rounded-xl border p-4"
                >
                  <KeyRound className="text-primary size-5" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{k.name}</p>
                    <p className="text-muted-foreground font-mono text-xs">{k.key}</p>
                  </div>
                  <span className="text-muted-foreground text-xs">
                    Created {k.created}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => toast.success("Key copied")}
                    aria-label="Copy"
                  >
                    <Copy className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => toast.success("Key rotated")}
                    aria-label="Rotate"
                  >
                    <RefreshCw className="size-4" />
                  </Button>
                </div>
              ))}
              <Button
                variant="secondary"
                onClick={() => toast.success("New API key created")}
              >
                <Plus className="size-4" /> Create new key
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Storage */}
        <TabsContent value="storage">
          <Card>
            <CardHeader>
              <CardTitle>Storage</CardTitle>
              <CardDescription>64 GB of 100 GB used on the Pro plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium">64 GB used</span>
                  <span className="text-muted-foreground">100 GB</span>
                </div>
                <Progress value={64} />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Documents", value: "42 GB", color: "#4F46E5" },
                  { label: "Reports", value: "14 GB", color: "#7C3AED" },
                  { label: "Exports", value: "8 GB", color: "#06B6D4" },
                ].map((s) => (
                  <div key={s.label} className="border-border rounded-xl border p-4">
                    <span
                      className="size-3 rounded-full"
                      style={{ background: s.color, display: "inline-block" }}
                    />
                    <p className="text-muted-foreground mt-2 text-sm">{s.label}</p>
                    <p className="text-lg font-bold">{s.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Billing</CardTitle>
              <CardDescription>Manage your plan and payment method.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="gradient-brand flex items-center justify-between rounded-xl p-5 text-white">
                <div>
                  <p className="text-sm text-white/80">Current plan</p>
                  <p className="text-2xl font-bold">Pro · $49/mo</p>
                  <p className="text-sm text-white/80">Renews on Jul 25, 2026</p>
                </div>
                <Button className="text-primary bg-white hover:bg-white/90" asChild>
                  <a href="/subscription">Manage</a>
                </Button>
              </div>
              <div className="border-border rounded-xl border p-4">
                <p className="text-sm font-medium">Payment method</p>
                <p className="text-muted-foreground mt-1 text-sm">
                  Visa ending in 4242
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance */}
        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customise how InsightOS looks for you.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { value: "light", label: "Light", icon: Sun },
                  { value: "dark", label: "Dark", icon: Moon },
                  { value: "system", label: "System", icon: Monitor },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setTheme(opt.value)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 p-5 transition-colors",
                      theme === opt.value
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/40"
                    )}
                  >
                    <opt.icon className="size-6" />
                    <span className="text-sm font-medium">{opt.label}</span>
                    {theme === opt.value && <Check className="text-primary size-4" />}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language */}
        <TabsContent value="language">
          <Card>
            <CardHeader>
              <CardTitle>Language & region</CardTitle>
              <CardDescription>
                Set your language, timezone and formats.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Language</Label>
                <Select defaultValue="en">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English (US)</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="ja">日本語</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select defaultValue="pst">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pst">(GMT-8) Pacific Time</SelectItem>
                    <SelectItem value="est">(GMT-5) Eastern Time</SelectItem>
                    <SelectItem value="gmt">(GMT+0) London</SelectItem>
                    <SelectItem value="cet">(GMT+1) Central Europe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SecurityRow() {
  return (
    <div className="border-success/30 bg-success/5 flex items-center gap-3 rounded-xl border p-4">
      <ShieldCheck className="text-success size-5" />
      <div className="flex-1">
        <p className="text-sm font-medium">Encryption at rest enabled</p>
        <p className="text-muted-foreground text-xs">
          All documents are encrypted with AES-256. Audit logs & versioning active.
        </p>
      </div>
      <Badge variant="success">Secure</Badge>
    </div>
  );
}
