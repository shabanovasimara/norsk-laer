import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { useGetCoursesQuery } from "@/modules/courses/coursesApi";
import { CourseCard } from "@/modules/courses/components/CourseCard";
import { CourseCardSkeleton } from "@/modules/courses/components/CourseCardSkeleton";
import { Button } from "@/shared/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { LEVEL_INFO, LEVELS, type Level } from "@/shared/constants/levels";
import { cn } from "@/shared/lib/utils";
import { SectionTitle } from "./SectionTitle";

// 1) Səviyyə kartları  2) Seçilmiş səviyyənin kursları (tab)
export function LevelSections() {
  const [level, setLevel] = useState<Level>("A1");
  const { data, isFetching } = useGetCoursesQuery({ level, limit: 4, sort: "popular" });

  return (
    <>
      <section className="container mx-auto px-4 py-14">
        <SectionTitle
          title="Səviyyənizi seçin"
          description="Avropa Dil Çərçivəsinə (CEFR) uyğun 5 səviyyə — özünüzə uyğun olandan başlayın."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {LEVELS.map((lvl) => (
            <Link
              key={lvl}
              to={`/course?level=${lvl}`}
              className="group flex flex-col overflow-hidden rounded-xl bg-secondary transition-shadow hover:shadow-lg"
            >
              <span
                className={cn(
                  "flex aspect-[16/9] items-center justify-center border-b text-4xl font-black transition-transform",
                  LEVEL_INFO[lvl].tone,
                )}
              >
                <span className="transition-transform group-hover:scale-110">{lvl}</span>
              </span>
              <span className="flex flex-1 flex-col p-4">
                <span className="font-semibold">{LEVEL_INFO[lvl].name}</span>
                <span className="mt-1 text-sm text-muted-foreground">{LEVEL_INFO[lvl].description}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary/50 py-14">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Səviyyələr üzrə kurslar"
            description="Hər səviyyənin ən populyar kursları"
            action={
              <Button asChild variant="outline">
                <Link to={`/course?level=${level}`}>
                  Bütün {level} kursları <ArrowRight />
                </Link>
              </Button>
            }
          />
          <Tabs value={level} onValueChange={(v) => setLevel(v as Level)} className="mb-6">
            <TabsList>
              {LEVELS.map((lvl) => (
                <TabsTrigger key={lvl} value={lvl} className="px-4">
                  {lvl}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className={cn("grid gap-5 sm:grid-cols-2 lg:grid-cols-4", isFetching && "opacity-60")}>
            {!data &&
              Array.from({ length: 4 }).map((_, i) => <CourseCardSkeleton key={i} />)}
            {data?.data.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
            {data && data.data.length === 0 && (
              <p className="col-span-full rounded-xl bg-background p-8 text-center text-muted-foreground">
                Bu səviyyə üçün kurslar tezliklə əlavə olunacaq.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
