import { cn } from "@/lib/utils";

/**
 * Decorative floating gradient blobs that sit behind hero and auth surfaces.
 * Pure CSS + the global `aurora`/`float` keyframes — no layout cost.
 */
export function GradientOrbs({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className
      )}
    >
      <div className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[#4F46E5]/30 blur-[120px] animate-aurora" />
      <div className="absolute right-[-10%] top-1/4 h-[26rem] w-[26rem] rounded-full bg-[#7C3AED]/25 blur-[120px] animate-aurora [animation-delay:-6s]" />
      <div className="absolute bottom-[-10%] left-1/3 h-[24rem] w-[24rem] rounded-full bg-[#06B6D4]/25 blur-[120px] animate-aurora [animation-delay:-12s]" />
    </div>
  );
}
