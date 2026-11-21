import { BookOpen, Clock, Lock, Play, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "@/app/store";
import { setShowWritten } from "@/app/uiSlice";
import { useAuth } from "@/modules/auth/useAuth";
import { PageBanner } from "@/layouts/components/PageBanner";
import { getErrorMessage } from "@/shared/api/errors";
import { LevelBadge } from "@/shared/components/LevelBadge";
import { PageLoader } from "@/shared/components/PageLoader";
import { ViewToggle } from "@/shared/components/ViewToggle";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Progress } from "@/shared/components/ui/progress";
import { Switch } from "@/shared/components/ui/switch";
import { imageUrl } from "@/shared/lib/image";
import { canSpeak } from "@/shared/lib/speak";
import { cn } from "@/shared/lib/utils";
import { useEnrollMutation, useGetCourseQuery, useToggleLearnedMutation } from "../coursesApi";
import { SaveButton } from "../components/SaveButton";
import { WordCard } from "../components/WordCard";

export function CourseDetailPage() {
  const { id = "" } = useParams();
  const { data: course, isLoading, isError } = useGetCourseQuery(id);
  const { requireAuth } = useAuth();
  const [enroll, { isLoading: enrolling }] = useEnrollMutation();
  const [toggleLearned] = useToggleLearnedMutation();
  const { viewMode, showWritten } = useAppSelector((s) => s.ui);
  const dispatch = useAppDispatch();

  if (isLoading) return <PageLoader />;
  if (isError || !course) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Kurs tapılmadı</h1>
        <Button asChild className="mt-4">
          <Link to="/course">Bütün kurslar</Link>
        </Button>
      </div>
    );
  }

  const onEnroll = async () => {
    if (!requireAuth("Kursa başlamaq üçün qeydiyyatdan keçin")) return;
    try {
      await enroll(course._id).unwrap();
      toast.success("Kursa uğurla yazıldınız! Bütün sözlər açıldı.");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const learnedCount = course.learnedWords.length;
  const progress = course.wordsCount ? Math.round((learnedCount / course.wordsCount) * 100) : 0;
  const lockedCount = course.wordsCount - course.words.length;

  return (
    <>
      <PageBanner
        title={course.title}
        crumbs={[{ label: "Kurslar", to: "/course" }, { label: course.title }]}
      />

      <div className="container mx-auto -mt-6 px-4 pb-12">
        {/* Kurs haqqında məlumat */}
        <section className="grid gap-6 rounded-2xl border bg-card p-5 shadow-sm md:grid-cols-[320px_1fr] md:p-6">
          <div className="relative overflow-hidden rounded-xl">
            <img src={imageUrl(course.image)} alt="" className="aspect-[16/10] w-full object-cover" />
            <SaveButton courseId={course._id} className="absolute top-2.5 right-2.5" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <LevelBadge level={course.level} />
              {course.category && (
                <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium">
                  {course.category.icon} {course.category.name}
                </span>
              )}
            </div>
            <p className="text-muted-foreground">{course.description}</p>
            <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="size-4" /> {course.wordsCount} söz
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" /> {course.duration} saat
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4" /> {course.studentsCount} tələbə
              </span>
            </div>

            <div className="mt-auto pt-2">
              {course.isEnrolled ? (
                <div className="max-w-md space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Sizin irəliləyişiniz</span>
                    <span className="text-muted-foreground">
                      {learnedCount}/{course.wordsCount} söz · {progress}%
                    </span>
                  </div>
                  <Progress value={progress} />
                </div>
              ) : (
                <Button size="lg" onClick={onEnroll} disabled={enrolling} className="px-5">
                  <Play /> {enrolling ? "Gözləyin..." : "Kursa başla — pulsuz"}
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Sözlər — Bildetema stilində */}
        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Sözlər</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Label htmlFor="show-written" className="text-sm">
                  Yazılı sözləri göstər
                </Label>
                <Switch
                  id="show-written"
                  checked={showWritten}
                  onCheckedChange={(v) => dispatch(setShowWritten(v))}
                />
              </div>
              <ViewToggle />
            </div>
          </div>

          {!canSpeak() && (
            <p className="mb-4 text-sm text-muted-foreground">
              Brauzeriniz səsləndirməni dəstəkləmir.
            </p>
          )}
          {course.isEnrolled && (
            <p className="mb-4 text-sm text-muted-foreground">
              Şəklə klikləyin — söz norveçcə səsləndiriləcək. Öyrəndiyiniz sözləri ✓ ilə işarələyin.
            </p>
          )}

          <div
            className={cn(
              viewMode === "grid"
                ? "grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-4"
                : "flex flex-col gap-3",
            )}
          >
            {course.words.map((word) => (
              <WordCard
                key={word._id}
                word={word}
                variant={viewMode}
                showWritten={showWritten}
                learned={course.learnedWords.includes(word._id)}
                onToggleLearned={
                  course.isEnrolled
                    ? () => toggleLearned({ courseId: course._id, wordId: word._id })
                    : undefined
                }
              />
            ))}
          </div>

          {!course.hasAccess && lockedCount > 0 && (
            <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-secondary/60 p-8 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Lock className="size-5" />
              </span>
              <h3 className="text-lg font-semibold">Daha {lockedCount} söz kilidlidir</h3>
              <p className="max-w-md text-sm text-muted-foreground">
                Bütün sözləri görmək, tələffüzü dinləmək və irəliləyişinizi izləmək üçün kursa başlayın.
              </p>
              <Button onClick={onEnroll} disabled={enrolling}>
                <Play /> Kursa başla
              </Button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
