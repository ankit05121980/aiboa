import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { box: "h-7 w-7 rounded-lg", text: "text-base", icon: "text-sm" },
  md: { box: "h-9 w-9 rounded-xl", text: "text-lg", icon: "text-base" },
  lg: { box: "h-11 w-11 rounded-2xl", text: "text-2xl", icon: "text-xl" },
};

/** The InsightOS lockup — a glowing gradient glyph plus optional wordmark. */
export function Logo({
  href = "/",
  className,
  showWordmark = true,
  size = "md",
}: LogoProps) {
  const s = sizeMap[size];
  const content = (
    <span className={cn("group flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "gradient-brand shadow-glow relative grid place-items-center text-white transition-transform duration-300 group-hover:scale-105",
          s.box
        )}
      >
        <span className={cn("font-bold", s.icon)}>iO</span>
        <span className="absolute inset-0 rounded-[inherit] ring-1 ring-white/20 ring-inset" />
      </span>
      {showWordmark && (
        <span className={cn("font-semibold tracking-tight", s.text)}>
          Insight<span className="gradient-brand-text">OS</span>
        </span>
      )}
    </span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  return content;
}
