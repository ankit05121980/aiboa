"use client";

import { Download } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PricingCards } from "@/components/marketing/pricing-cards";

const usage = [
  { label: "AI questions", used: 6420, total: 10000 },
  { label: "Documents", used: 1284, total: 5000 },
  { label: "Reports generated", used: 246, total: 500 },
  { label: "Storage", used: 64, total: 100, unit: " GB" },
];

const invoices = [
  { id: "INV-2026-006", date: "Jun 25, 2026", amount: "$49.00", status: "Paid" },
  { id: "INV-2026-005", date: "May 25, 2026", amount: "$49.00", status: "Paid" },
  { id: "INV-2026-004", date: "Apr 25, 2026", amount: "$49.00", status: "Paid" },
];

export default function SubscriptionPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        title="Subscription"
        description="Manage your plan, usage and billing history."
      />

      {/* Current plan + usage */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="gradient-brand relative overflow-hidden border-none text-white">
          <div className="bg-grid absolute inset-0 opacity-20" />
          <CardContent className="relative p-6">
            <Badge className="bg-white/20 text-white">Current plan</Badge>
            <p className="mt-3 text-3xl font-bold">Pro</p>
            <p className="text-white/80">$49 / month</p>
            <p className="mt-4 text-sm text-white/80">Renews on Jul 25, 2026</p>
            <Button className="text-primary mt-4 w-full bg-white hover:bg-white/90">
              Upgrade to Enterprise
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Usage this cycle</CardTitle>
            <CardDescription>Resets on Jul 25, 2026</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            {usage.map((u) => (
              <div key={u.label}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium">{u.label}</span>
                  <span className="text-muted-foreground">
                    {u.used.toLocaleString()}
                    {u.unit ?? ""} / {u.total.toLocaleString()}
                    {u.unit ?? ""}
                  </span>
                </div>
                <Progress value={(u.used / u.total) * 100} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Plans */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Available plans</h2>
        <PricingCards ctaHref="/subscription" currentPlan="Pro" />
      </div>

      {/* Billing history */}
      <Card>
        <CardHeader>
          <CardTitle>Billing history</CardTitle>
          <CardDescription>Download past invoices.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              className="border-border flex items-center gap-3 rounded-xl border p-3"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{inv.id}</p>
                <p className="text-muted-foreground text-xs">{inv.date}</p>
              </div>
              <span className="text-sm font-medium">{inv.amount}</span>
              <Badge variant="success">{inv.status}</Badge>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => toast.success(`Downloading ${inv.id}.pdf`)}
                aria-label="Download invoice"
              >
                <Download className="size-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
