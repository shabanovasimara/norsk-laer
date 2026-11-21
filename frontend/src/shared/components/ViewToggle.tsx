import { LayoutGrid, List } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/app/store";
import { setViewMode } from "@/app/uiSlice";
import { cn } from "@/shared/lib/utils";

// Bildetema-dakı kimi grid / siyahı görünüş düymələri (Redux-da saxlanılır)
export function ViewToggle() {
  const viewMode = useAppSelector((s) => s.ui.viewMode);
  const dispatch = useAppDispatch();

  const item = (mode: "grid" | "list", label: string, Icon: typeof List) => (
    <button
      type="button"
      onClick={() => dispatch(setViewMode(mode))}
      aria-pressed={viewMode === mode}
      aria-label={label}
      title={label}
      className={cn(
        "flex size-9 items-center justify-center rounded-lg transition-colors",
        viewMode === mode ? "bg-brand text-white" : "bg-secondary text-foreground hover:bg-accent",
      )}
    >
      <Icon className="size-4" />
    </button>
  );

  return (
    <div className="flex items-center gap-1.5">
      {item("grid", "Şəbəkə görünüşü", LayoutGrid)}
      {item("list", "Siyahı görünüşü", List)}
    </div>
  );
}
