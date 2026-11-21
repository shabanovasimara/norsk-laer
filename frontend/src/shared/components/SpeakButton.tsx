import { Volume2 } from "lucide-react";
import type { MouseEvent } from "react";

import { speak } from "@/shared/lib/speak";
import { cn } from "@/shared/lib/utils";

type SpeakButtonProps = { text: string; className?: string; label?: string };

// Bildetema-dakı kimi dinamik ikonu: sözü norveçcə səsləndirir
export function SpeakButton({ text, className, label }: SpeakButtonProps) {
  const onClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    speak(text);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? `"${text}" sözünü dinlə`}
      title="Dinlə"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-brand",
        className,
      )}
    >
      <Volume2 className="size-4" />
    </button>
  );
}
