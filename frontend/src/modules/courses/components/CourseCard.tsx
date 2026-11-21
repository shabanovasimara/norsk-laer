import { Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "@/modules/auth/useAuth";
import { LevelBadge } from "@/shared/components/LevelBadge";
import { imageUrl } from "@/shared/lib/image";
import { cn } from "@/shared/lib/utils";
import type { Course } from "../types";
import { SaveButton } from "./SaveButton";

type CourseCardProps = { course: Course; variant?: "grid" | "list" };

export function CourseCard({ course, variant = "grid" }: CourseCardProps) {
  const { user } = useAuth();
  const saved = Boolean(user?.savedCourses?.includes(course._id));

  // Saxlanılıbsa ikon həmişə görünür, yoxsa yalnız hover-də
  const saveClass = cn(
    "absolute top-2.5 right-2.5 transition-opacity",
    saved ? "opacity-100" : "opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100",
  );

  if (variant === "list") {
    return (
      <Link
        to={`/course/${course._id}`}
        className="group relative flex items-center gap-4 rounded-xl bg-secondary p-3 pr-14 transition-colors hover:bg-accent"
      >
        <img
          src={imageUrl(course.image)}
          alt=""
          className="h-16 w-24 shrink-0 rounded-lg object-cover"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{course.title}</h3>
          <p className="truncate text-sm text-muted-foreground">{course.shortDescription}</p>
        </div>
        <LevelBadge level={course.level} className="hidden sm:inline-flex" />
        <SaveButton courseId={course._id} className={cn(saveClass, "top-1/2 -translate-y-1/2")} />
      </Link>
    );
  }

  return (
    <Link
      to={`/course/${course._id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-secondary transition-shadow hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={imageUrl(course.image)}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <LevelBadge level={course.level} className="absolute bottom-2.5 left-2.5 bg-white/95" />
        <SaveButton courseId={course._id} className={saveClass} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {course.category && (
          <span className="text-xs font-medium text-brand">
            {course.category.icon} {course.category.name}
          </span>
        )}
        <h3 className="line-clamp-2 font-semibold leading-snug">{course.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{course.shortDescription}</p>
        <div className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" /> {course.duration} saat
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="size-3.5" /> {course.studentsCount} tələbə
          </span>
        </div>
      </div>
    </Link>
  );
}
