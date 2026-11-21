import { Spinner } from "@/shared/components/ui/spinner";

export function PageLoader({ label = "Yüklənir..." }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center gap-2 text-muted-foreground">
      <Spinner />
      <span className="text-sm">{label}</span>
    </div>
  );
}
