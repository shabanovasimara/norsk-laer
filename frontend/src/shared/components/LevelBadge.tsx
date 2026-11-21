import { LEVEL_INFO, type Level } from "@/shared/constants/levels";
import { cn } from "@/shared/lib/utils";

export function LevelBadge({ level, className }: { level: Level; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold",
        LEVEL_INFO[level]?.tone,
        className,
      )}
    >
      {level}
      <span className="font-normal opacity-80">· {LEVEL_INFO[level]?.name}</span>
    </span>
  );
}
