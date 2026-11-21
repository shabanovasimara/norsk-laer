import { Bookmark } from "lucide-react";
import type { MouseEvent } from "react";
import { toast } from "sonner";

import { useAuth } from "@/modules/auth/useAuth";
import { getErrorMessage } from "@/shared/api/errors";
import { cn } from "@/shared/lib/utils";
import { useToggleSaveMutation } from "../coursesApi";

type SaveButtonProps = { courseId: string; className?: string };

// Kurs kartının hover-ində görünən "yadda saxla" ikonu.
// Qonaq istifadəçi kliklədikdə qeydiyyat səhifəsinə yönləndirilir.
export function SaveButton({ courseId, className }: SaveButtonProps) {
  const { user, requireAuth } = useAuth();
  const [toggleSave, { isLoading }] = useToggleSaveMutation();
  const saved = Boolean(user?.savedCourses?.includes(courseId));

  const onClick = async (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!requireAuth("Kursu yadda saxlamaq üçün qeydiyyatdan keçin")) return;
    try {
      const res = await toggleSave(courseId).unwrap();
      toast.success(res.saved ? "Kolleksiyaya əlavə olundu" : "Kolleksiyadan silindi");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      aria-pressed={saved}
      aria-label={saved ? "Kolleksiyadan sil" : "Kolleksiyaya əlavə et"}
      title={saved ? "Kolleksiyadan sil" : "Yadda saxla"}
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition-all hover:scale-105 disabled:opacity-60",
        saved ? "text-brand" : "text-foreground",
        className,
      )}
    >
      <Bookmark className={cn("size-4", saved && "fill-current")} />
    </button>
  );
}
