import { Skeleton } from "@/shared/components/ui/skeleton";

export function CourseCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-secondary">
      <Skeleton className="aspect-[16/10] rounded-none" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
      </div>
    </div>
  );
}
