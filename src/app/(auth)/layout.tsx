import Link from "next/link";
import { Sparkles, MessagesSquare, ShieldCheck, BarChart3 } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { GradientOrbs } from "@/components/ui/gradient-orbs";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const highlights = [
  { icon: MessagesSquare, text: "Ask questions in plain English" },
  { icon: BarChart3, text: "Instant charts, KPIs & dashboards" },
  { icon: ShieldCheck, text: "Bank-grade, SOC 2 security" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden gradient-brand p-12 text-white lg:flex">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <GradientOrbs className="opacity-50 mix-blend-overlay" />
        <div className="relative">
          <Logo href="/" className="[&_span]:text-white" />
        </div>

        <div className="relative max-w-md">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium backdrop-blur">
            <Sparkles className="size-3.5" /> Ask your business anything.
          </div>
          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight">
            Turn scattered documents into conversational analytics.
          </h2>
          <ul className="mt-8 space-y-4">
            {highlights.map((item) => (
              <li key={item.text} className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-white/15 backdrop-blur">
                  <item.icon className="size-5" />
                </span>
                <span className="text-white/90">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-3 text-sm text-white/80">
          <div className="flex -space-x-2">
            {["NT", "AL", "BR", "GX"].map((i) => (
              <span
                key={i}
                className="grid size-8 place-items-center rounded-full border-2 border-white/30 bg-white/15 text-[11px] font-semibold backdrop-blur"
              >
                {i}
              </span>
            ))}
          </div>
          Trusted by 2,400+ modern teams
        </div>
      </div>

      {/* Form panel */}
      <div className="relative flex flex-col">
        <div className="flex items-center justify-between p-6 lg:justify-end">
          <Logo href="/" className="lg:hidden" />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Back to home
            </Link>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-12">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}
