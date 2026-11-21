import { SlidersHorizontal, SearchX } from "lucide-react";
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { useAppSelector } from "@/app/store";
import { PageBanner } from "@/layouts/components/PageBanner";
import { Pager } from "@/shared/components/Pager";
import { ViewToggle } from "@/shared/components/ViewToggle";
import { Button } from "@/shared/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/components/ui/sheet";
import { cn } from "@/shared/lib/utils";
import { useGetCoursesQuery } from "../coursesApi";
import { CourseCard } from "../components/CourseCard";
import { CourseCardSkeleton } from "../components/CourseCardSkeleton";
import { CourseFilters, type FilterValues } from "../components/CourseFilters";
import type { CourseSort } from "../types";

const PAGE_SIZE = 9;
const split = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

export function CoursesPage() {
  const [params, setParams] = useSearchParams();
  const viewMode = useAppSelector((s) => s.ui.viewMode);

  // Filterlər URL-də saxlanılır ki, link paylaşmaq və geri qayıtmaq mümkün olsun
  const filters: FilterValues = useMemo(
    () => ({
      search: params.get("search") ?? "",
      levels: split(params.get("level")),
      categories: split(params.get("category")),
      sort: (params.get("sort") as CourseSort) || "newest",
    }),
    [params],
  );
  const page = Number(params.get("page")) || 1;

  const { data, isFetching, isError } = useGetCoursesQuery({
    search: filters.search,
    level: filters.levels.join(","),
    category: filters.categories.join(","),
    sort: filters.sort,
    page,
    limit: PAGE_SIZE,
  });

  const updateFilters = useCallback(
    (patch: Partial<FilterValues>) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const set = (key: string, value: string) =>
            value ? next.set(key, value) : next.delete(key);
          if (patch.search !== undefined) set("search", patch.search);
          if (patch.levels) set("level", patch.levels.join(","));
          if (patch.categories) set("category", patch.categories.join(","));
          if (patch.sort) set("sort", patch.sort === "newest" ? "" : patch.sort);
          next.delete("page");
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const resetFilters = () => setParams({}, { replace: true });

  const setPage = (p: number) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(p));
      return next;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeCount = filters.levels.length + filters.categories.length + (filters.search ? 1 : 0);
  const filterPanel = (
    <CourseFilters values={filters} onChange={updateFilters} onReset={resetFilters} />
  );

  return (
    <>
      <PageBanner
        title="Kurslar"
        description="Səviyyənizə və maraqlarınıza uyğun kursu seçin — hər kursda şəkilli sözlər və tələffüz var."
        crumbs={[{ label: "Kurslar" }]}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Filter: 3 sütun */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-xl border bg-card p-5">{filterPanel}</div>
          </aside>

          {/* Kurslar: 9 sütun, 3-3 grid */}
          <section className="lg:col-span-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {data ? (
                  <>
                    <span className="font-semibold text-foreground">{data.total}</span> kurs tapıldı
                  </>
                ) : (
                  "Yüklənir..."
                )}
              </p>
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden">
                      <SlidersHorizontal /> Filter
                      {activeCount > 0 && (
                        <span className="rounded-full bg-brand px-1.5 text-[11px] text-white">
                          {activeCount}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>Filterlər</SheetTitle>
                    </SheetHeader>
                    <div className="px-4 pb-6">{filterPanel}</div>
                  </SheetContent>
                </Sheet>
                <ViewToggle />
              </div>
            </div>

            {isError && (
              <p className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
                Kursları yükləmək mümkün olmadı. Server işləyirmi?
              </p>
            )}

            {!data && !isError && (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </div>
            )}

            {data && data.data.length === 0 && (
              <Empty className="border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <SearchX />
                  </EmptyMedia>
                  <EmptyTitle>Kurs tapılmadı</EmptyTitle>
                  <EmptyDescription>Filterləri dəyişin və ya sıfırlayın.</EmptyDescription>
                </EmptyHeader>
                <Button variant="outline" onClick={resetFilters}>
                  Filterləri sıfırla
                </Button>
              </Empty>
            )}

            {data && data.data.length > 0 && (
              <div
                className={cn(
                  "transition-opacity",
                  isFetching && "opacity-60",
                  viewMode === "grid"
                    ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-3",
                )}
              >
                {data.data.map((course) => (
                  <CourseCard key={course._id} course={course} variant={viewMode} />
                ))}
              </div>
            )}

            {data && <Pager page={data.page} pages={data.pages} onChange={setPage} />}
          </section>
        </div>
      </div>
    </>
  );
}
