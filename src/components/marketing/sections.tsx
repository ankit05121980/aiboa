"use client";

import {
  Upload,
  MessagesSquare,
  LineChart,
  FileText,
  ShieldCheck,
  Zap,
  Brain,
  Layers,
  Lock,
  ServerCog,
  EyeOff,
  History,
} from "lucide-react";
import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { securityFeatures } from "@/services/mock-data";

/* ---- Section heading helper --------------------------------------------- */
function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="gradient-brand-text text-sm font-semibold tracking-wider uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      <p className="text-muted-foreground mt-4 text-lg text-balance">{description}</p>
    </div>
  );
}

/* ---- Features ------------------------------------------------------------ */
const features = [
  {
    icon: Brain,
    title: "Understands your documents",
    description:
      "InsightOS reads spreadsheets, PDFs and contracts, detects columns and context automatically.",
    accent: "#4F46E5",
  },
  {
    icon: MessagesSquare,
    title: "Ask in natural language",
    description:
      "No formulas, no SQL. Just ask “which invoices are overdue?” and get an instant answer.",
    accent: "#7C3AED",
  },
  {
    icon: LineChart,
    title: "Conversational analytics",
    description:
      "Every answer comes with beautiful charts, tables and KPIs you can drill into.",
    accent: "#06B6D4",
  },
  {
    icon: FileText,
    title: "One-click reports",
    description:
      "Generate executive summaries, financial and risk reports as polished PDF or DOCX.",
    accent: "#10B981",
  },
  {
    icon: Zap,
    title: "Real-time insights",
    description:
      "Anomaly detection surfaces issues — like a supplier slipping on delivery — before they cost you.",
    accent: "#F59E0B",
  },
  {
    icon: Layers,
    title: "Built to integrate",
    description:
      "A modular core ready for OpenAI, Claude, Gemini, Drive, Salesforce, Snowflake and more.",
    accent: "#EF4444",
  },
];

export function Features() {
  return (
    <section id="features" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to talk to your data"
          description="A premium analytics experience that feels effortless, from upload to insight."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.06}>
              <div className="group border-border bg-card shadow-soft hover:shadow-glow h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1">
                <div
                  className="shadow-soft grid size-12 place-items-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${feature.accent}, ${feature.accent}cc)`,
                  }}
                >
                  <feature.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- How it works -------------------------------------------------------- */
const steps = [
  {
    icon: Upload,
    title: "Upload your files",
    description:
      "Drag in Excel, CSV, PDF or Word documents. We process and index them securely in seconds.",
  },
  {
    icon: MessagesSquare,
    title: "Ask anything",
    description:
      "Chat naturally with your data. InsightOS understands intent and pulls the right numbers.",
  },
  {
    icon: LineChart,
    title: "Act on insights",
    description:
      "Get charts, dashboards and shareable reports — then export to PDF, DOCX or Excel.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative px-4 py-24">
      <div className="bg-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] opacity-60" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How it works"
          title="From scattered files to answers in 3 steps"
          description="No setup, no data team required. You could be asking questions in under a minute."
        />
        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="border-border bg-card shadow-soft relative h-full rounded-2xl border p-7">
                <span className="text-muted/60 absolute top-6 right-6 text-5xl font-bold">
                  {i + 1}
                </span>
                <div className="gradient-brand shadow-glow grid size-12 place-items-center rounded-xl text-white">
                  <step.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Enterprise security ------------------------------------------------- */
const enterpriseExtras = [
  { icon: Lock, label: "End-to-end encryption" },
  { icon: ServerCog, label: "VPC / on-prem deploy" },
  { icon: EyeOff, label: "Zero data training" },
  { icon: History, label: "Audit logs & versioning" },
];

export function Security() {
  return (
    <section id="security" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="gradient-brand-text text-sm font-semibold tracking-wider uppercase">
                Enterprise security
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Bank-grade security, built for the enterprise
              </h2>
              <p className="text-muted-foreground mt-4 text-lg">
                Your data never trains public models. InsightOS is engineered with
                encryption, granular access controls and full auditability so your
                security team can say yes.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {enterpriseExtras.map((item) => (
                  <div
                    key={item.label}
                    className="border-border bg-card flex items-center gap-3 rounded-xl border px-4 py-3"
                  >
                    <item.icon className="text-primary size-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {securityFeatures.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 0.08}>
                <div className="border-border bg-card shadow-soft h-full rounded-2xl border p-6">
                  <ShieldCheck className="text-success size-7" />
                  <h3 className="mt-4 font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground mt-1.5 text-sm">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Testimonials -------------------------------------------------------- */
const testimonials = [
  {
    quote:
      "InsightOS replaced three dashboards and a weekly analyst report. Our ops team just asks questions now.",
    name: "Ava Thompson",
    role: "COO, Northwind Trading",
  },
  {
    quote:
      "We found $128K in overdue invoices in the first hour. It paid for itself before lunch.",
    name: "Daniel Cho",
    role: "CFO, Acme Logistics",
  },
  {
    quote:
      "The supplier risk insights are scary good. It flagged a delivery problem we hadn't even noticed.",
    name: "Priya Nair",
    role: "Head of Procurement, Globex",
  },
];

export function Testimonials() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Loved by teams"
          title="Trusted by modern operators"
          description="From finance to operations, teams use InsightOS to make faster, smarter decisions."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="border-border bg-card shadow-soft flex h-full flex-col rounded-2xl border p-6">
                <div className="text-warning mb-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <span key={s}>★</span>
                  ))}
                </div>
                <blockquote className="text-foreground flex-1 text-sm leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarFallback>
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- FAQ ----------------------------------------------------------------- */
const faqs = [
  {
    q: "What file types can I upload?",
    a: "Excel (.xlsx), CSV, PDF and Word (.docx). InsightOS automatically detects structure, columns and context for each format.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "Never. Your documents are processed in an isolated workspace and are never used to train public or shared models.",
  },
  {
    q: "Which AI models power InsightOS?",
    a: "Our modular engine is provider-agnostic. It is ready to plug into OpenAI, Claude, Gemini, Llama and Azure OpenAI depending on your plan and residency needs.",
  },
  {
    q: "Can I export the insights?",
    a: "Yes. Charts and reports export to PNG, PDF, DOCX and Excel, and you can schedule recurring executive summaries.",
  },
  {
    q: "Do you offer SSO and role-based access?",
    a: "Enterprise plans include SSO, SCIM provisioning, granular role-based access control, audit logs and document versioning.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description="Everything you need to know before getting started."
        />
        <div className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

/* ---- Final CTA ----------------------------------------------------------- */
export function FinalCTA() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gradient-brand shadow-glow relative overflow-hidden rounded-3xl px-8 py-16 text-center"
        >
          <div className="bg-grid absolute inset-0 opacity-20" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
              Ask your business anything.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Join thousands of teams turning documents into decisions with InsightOS.
              Start free — no credit card required.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/signup"
                className="text-primary shadow-soft inline-flex h-12 items-center justify-center rounded-xl bg-white px-7 text-sm font-semibold transition-transform hover:scale-105"
              >
                Start Free
              </a>
              <a
                href="/login"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/30 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Sign in
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
