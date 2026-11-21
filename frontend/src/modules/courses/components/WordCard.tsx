import { Check } from "lucide-react";

import { SpeakButton } from "@/shared/components/SpeakButton";
import { speak } from "@/shared/lib/speak";
import { cn } from "@/shared/lib/utils";
import type { Word } from "../types";

type WordCardProps = {
  word: Word;
  showWritten: boolean;
  variant: "grid" | "list";
  learned?: boolean;
  onToggleLearned?: () => void; // yalnız kursa yazılmış istifadəçi üçün
};

// Bildetema-dakı söz kartı: böyük şəkil (emoji), altında söz və dinamik ikonu
export function WordCard({ word, showWritten, variant, learned, onToggleLearned }: WordCardProps) {
  const learnButton = onToggleLearned && (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggleLearned();
      }}
      aria-pressed={learned}
      title={learned ? "Öyrənildi (geri al)" : "Öyrəndim kimi işarələ"}
      aria-label={learned ? "Öyrənildi işarəsini götür" : "Öyrəndim kimi işarələ"}
      className={cn(
        "flex size-8 items-center justify-center rounded-full border shadow-sm transition-colors",
        learned ? "border-emerald-600 bg-emerald-600 text-white" : "border-border bg-white text-muted-foreground hover:text-emerald-600",
      )}
    >
      <Check className="size-4" />
    </button>
  );

  if (variant === "list") {
    return (
      <div className="flex items-center gap-4 rounded-xl bg-secondary p-3">
        <button
          type="button"
          onClick={() => speak(word.word)}
          className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-white text-3xl"
          aria-label={`"${word.word}" sözünü dinlə`}
        >
          {word.emoji || "🔤"}
        </button>
        <div className="min-w-0 flex-1">
          {showWritten && <p className="font-semibold">{word.word}</p>}
          <p className="text-sm text-muted-foreground">{word.translation}</p>
          {showWritten && word.example && (
            <p className="mt-0.5 truncate text-xs text-muted-foreground italic">„{word.example}"</p>
          )}
        </div>
        <SpeakButton text={word.word} />
        {learnButton}
      </div>
    );
  }

  return (
    <div className="group flex flex-col">
      <div
        role="button"
        tabIndex={0}
        onClick={() => speak(word.word)}
        onKeyDown={(e) => e.key === "Enter" && speak(word.word)}
        className={cn(
          "relative flex aspect-[4/3] cursor-pointer items-center justify-center rounded-xl bg-secondary text-6xl transition-colors hover:bg-accent sm:text-7xl",
          learned && "ring-2 ring-emerald-500",
        )}
        aria-label={`"${word.word}" sözünü dinlə`}
      >
        <span className="transition-transform group-hover:scale-110">{word.emoji || "🔤"}</span>
        {learnButton && <span className="absolute top-2 right-2">{learnButton}</span>}
      </div>
      <div className="mt-2 flex items-start justify-center gap-1 text-center">
        <div className="min-w-0">
          {showWritten && <p className="font-semibold">{word.word}</p>}
          <p className="text-sm text-muted-foreground">{word.translation}</p>
        </div>
        <SpeakButton text={word.word} className="-mt-1" />
      </div>
    </div>
  );
}
