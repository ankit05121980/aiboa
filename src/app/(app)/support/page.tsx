"use client";

import { BookOpen, MessageCircle, Mail, Send, LifeBuoy, Video } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const channels = [
  {
    icon: MessageCircle,
    title: "Live chat",
    desc: "Average reply in 2 minutes",
    accent: "#4F46E5",
    action: "Start chat",
  },
  {
    icon: BookOpen,
    title: "Documentation",
    desc: "Guides, API & tutorials",
    accent: "#06B6D4",
    action: "Browse docs",
  },
  {
    icon: Video,
    title: "Book a demo",
    desc: "1:1 walkthrough with an expert",
    accent: "#7C3AED",
    action: "Schedule",
  },
  {
    icon: Mail,
    title: "Email support",
    desc: "support@insightos.app",
    accent: "#10B981",
    action: "Send email",
  },
];

const faqs = [
  {
    q: "How do I upload my first document?",
    a: "Head to My Files and drag your Excel, CSV, PDF or Word file into the upload area. InsightOS processes and indexes it automatically.",
  },
  {
    q: "Why is my file still processing?",
    a: "Large files with many rows or pages can take up to a minute. You'll get a notification the moment it's ready to query.",
  },
  {
    q: "Can I export my charts and reports?",
    a: "Yes — charts export to PNG, and reports to PDF, DOCX and Excel from the Analytics and Reports pages.",
  },
  {
    q: "How do I invite my team?",
    a: "Go to Settings → Users and click Invite. Assign roles like Admin, Editor or Viewer for role-based access.",
  },
];

export default function SupportPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        title="Support"
        description="We're here to help you get the most out of InsightOS."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map((c) => (
          <Card
            key={c.title}
            className="group hover:shadow-glow p-5 transition-all hover:-translate-y-1"
          >
            <div
              className="shadow-soft grid size-11 place-items-center rounded-xl text-white transition-transform group-hover:scale-110"
              style={{
                backgroundImage: `linear-gradient(135deg, ${c.accent}, ${c.accent}bb)`,
              }}
            >
              <c.icon className="size-5" />
            </div>
            <h3 className="mt-4 font-semibold">{c.title}</h3>
            <p className="text-muted-foreground mt-1 text-sm">{c.desc}</p>
            <Button
              variant="link"
              className="mt-2 h-auto p-0"
              onClick={() => toast.info(`${c.title} is a placeholder in this preview.`)}
            >
              {c.action} →
            </Button>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ticket form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LifeBuoy className="text-primary size-5" /> Submit a request
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Support request submitted — we'll be in touch!");
              }}
            >
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input placeholder="How can we help?" required />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select defaultValue="general">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General question</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="bug">Report a bug</SelectItem>
                    <SelectItem value="feature">Feature request</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <Textarea
                  rows={5}
                  placeholder="Describe your issue in detail…"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                <Send className="size-4" /> Submit request
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* FAQ */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently asked</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`s-${i}`} className="px-4">
                  <AccordionTrigger className="py-3.5 text-sm">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
