import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { useGetCategoriesQuery } from "@/modules/categories/categoriesApi";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { SectionTitle } from "./SectionTitle";

// Bildetema-dakı "Select a topic" siyahısı kimi mövzu kartları
export function TopicsSection() {
  const { data: categories, isLoading } = useGetCategoriesQuery();

  return (
    <section className="bg-secondary/50 py-14">
      <div className="container mx-auto px-4">
        <SectionTitle title="Mövzu seçin" description="Sizi maraqlandıran mövzu üzrə sözləri öyrənin" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading &&
            Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
          {categories?.map((category) => (
            <Link
              key={category._id}
              to={`/course?category=${category._id}`}
              className="group flex items-center gap-4 rounded-xl bg-background p-3 transition-shadow hover:shadow-md"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-secondary text-3xl">
                {category.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{category.name}</span>
                <span className="text-sm text-muted-foreground">{category.coursesCount} kurs</span>
              </span>
              <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
