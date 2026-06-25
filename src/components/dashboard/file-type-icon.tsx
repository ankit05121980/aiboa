import { FileSpreadsheet, FileText, FileType2, Sheet } from "lucide-react";
import type { FileType } from "@/types";
import { cn } from "@/lib/utils";

const config: Record<
  FileType,
  { icon: typeof FileText; color: string; label: string }
> = {
  xlsx: { icon: FileSpreadsheet, color: "#10B981", label: "Excel" },
  csv: { icon: Sheet, color: "#06B6D4", label: "CSV" },
  pdf: { icon: FileType2, color: "#EF4444", label: "PDF" },
  docx: { icon: FileText, color: "#4F46E5", label: "Word" },
};

export function fileTypeLabel(type: FileType) {
  return config[type].label;
}

export function FileTypeIcon({
  type,
  className,
  size = "md",
}: {
  type: FileType;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const { icon: Icon, color } = config[type];
  const dims =
    size === "sm"
      ? "size-8 rounded-lg"
      : size === "lg"
        ? "size-12 rounded-xl"
        : "size-10 rounded-xl";
  const iconDims = size === "sm" ? "size-4" : size === "lg" ? "size-6" : "size-5";
  return (
    <span
      className={cn("grid shrink-0 place-items-center", dims, className)}
      style={{
        backgroundColor: `${color}1a`,
        color,
      }}
    >
      <Icon className={iconDims} />
    </span>
  );
}
