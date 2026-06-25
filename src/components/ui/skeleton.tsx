import { cn } from "@/lib/utils";

/** Animated shimmer placeholder used across loading states. */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("skeleton rounded-xl", className)} {...props} />;
}

export { Skeleton };
