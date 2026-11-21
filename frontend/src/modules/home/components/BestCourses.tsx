import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { useGetCoursesQuery } from "@/modules/courses/coursesApi";
import { CourseCard } from "@/modules/courses/components/CourseCard";
import { CourseCardSkeleton } from "@/modules/courses/components/CourseCardSkeleton";
import { Button } from "@/shared/components/ui/button";
import { SectionTitle } from "./SectionTitle";

export function BestCourses() {
  const { data } = useGetCoursesQuery({ featured: true, sort: "popular", limit: 6 });

  return (
    <section className="container mx-auto px-4 py-14">
      <SectionTitle
        title="Ən yaxşı kurslar"
        description="Tələbələrin ən çox seçdiyi və tövsiyə etdiyimiz kurslar"
        action={
          <Button asChild variant="outline">
            <Link to="/course?sort=popular">
              Hamısına bax <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {!data && Array.from({ length: 3 }).map((_, i) => <CourseCardSkeleton key={i} />)}
        {data?.data.map((course) => <CourseCard key={course._id} course={course} />)}
      </div>
    </section>
  );
}
