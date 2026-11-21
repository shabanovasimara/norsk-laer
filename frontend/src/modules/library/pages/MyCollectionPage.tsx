import { Bookmark, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

import { PageBanner } from "@/layouts/components/PageBanner";
import { CourseCard } from "@/modules/courses/components/CourseCard";
import { CourseCardSkeleton } from "@/modules/courses/components/CourseCardSkeleton";
import { LevelBadge } from "@/shared/components/LevelBadge";
import { Button } from "@/shared/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/components/ui/empty";
import { Progress } from "@/shared/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { imageUrl } from "@/shared/lib/image";
import { useGetLibraryQuery } from "../libraryApi";

function EmptyState({ icon: Icon, title, text }: { icon: typeof Bookmark; title: string; text: string }) {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{text}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link to="/course">Kurslara bax</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}

// "My collections" — yadda saxlanılan kurslar və başlanılan kurslar
export function MyCollectionPage() {
  const { data, isLoading } = useGetLibraryQuery();

  return (
    <>
      <PageBanner
        title="Kolleksiyam"
        description="Yadda saxladığınız və öyrəndiyiniz kurslar bir yerdə."
        crumbs={[{ label: "Kolleksiyam" }]}
      />
      <div className="container mx-auto px-4 py-10">
        <Tabs defaultValue="enrolled">
          <TabsList className="mb-6">
            <TabsTrigger value="enrolled" className="px-4">
              <GraduationCap /> Kurslarım ({data?.enrolled.length ?? 0})
            </TabsTrigger>
            <TabsTrigger value="saved" className="px-4">
              <Bookmark /> Yadda saxlananlar ({data?.saved.length ?? 0})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="enrolled">
            {isLoading && <CourseCardSkeleton />}
            {data?.enrolled.length === 0 && (
              <EmptyState
                icon={GraduationCap}
                title="Hələ heç bir kursa başlamamısınız"
                text="Kurs səhifəsində “Kursa başla” düyməsinə klikləyin."
              />
            )}
            <div className="grid gap-4 md:grid-cols-2">
              {data?.enrolled.map(({ course, progress, learned, total }) => (
                <Link
                  key={course._id}
                  to={`/course/${course._id}`}
                  className="flex gap-4 rounded-xl bg-secondary p-3 transition-shadow hover:shadow-md"
                >
                  <img src={imageUrl(course.image)} alt="" className="h-24 w-32 shrink-0 rounded-lg object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <LevelBadge level={course.level} />
                    </div>
                    <h3 className="truncate font-semibold">{course.title}</h3>
                    <div className="mt-auto space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>
                          {learned}/{total} söz
                        </span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="saved">
            {data?.saved.length === 0 && (
              <EmptyState
                icon={Bookmark}
                title="Kolleksiyanız boşdur"
                text="Kurs kartının üzərinə gəlin və əlfəcin ikonuna klikləyin."
              />
            )}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data?.saved.map((course) => <CourseCard key={course._id} course={course} />)}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
