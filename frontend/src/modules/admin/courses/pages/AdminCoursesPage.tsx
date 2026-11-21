import { Eye, Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { useDeleteCourseMutation, useGetAdminCoursesQuery } from "@/modules/admin/adminApi";
import { getErrorMessage } from "@/shared/api/errors";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { LevelBadge } from "@/shared/components/LevelBadge";
import { PageHeader } from "@/shared/components/PageHeader";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Skeleton } from "@/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { useDebouncedValue } from "@/shared/hooks/useDebouncedValue";
import { imageUrl } from "@/shared/lib/image";

export function AdminCoursesPage() {
  const [search, setSearch] = useState("");
  const debounced = useDebouncedValue(search, 350);
  const { data: courses, isLoading } = useGetAdminCoursesQuery(debounced);
  const [deleteCourse] = useDeleteCourseMutation();

  const onDelete = async (id: string) => {
    try {
      await deleteCourse(id).unwrap();
      toast.success("Kurs silindi");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader
        title="Kurslar"
        description="Kursları və onların sözlərini idarə edin"
        actions={
          <Button asChild>
            <Link to="/admin/courses/new">
              <Plus /> Yeni kurs
            </Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Kurs axtar..." className="pl-8" />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kurs</TableHead>
                <TableHead>Səviyyə</TableHead>
                <TableHead>Kateqoriya</TableHead>
                <TableHead className="text-right">Tələbə</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-32 text-right">Əməliyyat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={6}>
                      <Skeleton className="h-10 w-full" />
                    </TableCell>
                  </TableRow>
                ))}
              {courses?.map((course) => (
                <TableRow key={course._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={imageUrl(course.image)} alt="" className="h-10 w-16 shrink-0 rounded object-cover" />
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-medium">
                          {course.title}
                          {course.isFeatured && (
                            <Star className="size-3.5 fill-amber-400 text-amber-400" aria-label="Seçilmiş" />
                          )}
                        </p>
                        <p className="max-w-xs truncate text-xs text-muted-foreground">{course.shortDescription}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <LevelBadge level={course.level} />
                  </TableCell>
                  <TableCell>
                    {course.category ? `${course.category.icon} ${course.category.name}` : "—"}
                  </TableCell>
                  <TableCell className="text-right">{course.studentsCount}</TableCell>
                  <TableCell>
                    {course.isPublished ? (
                      <Badge className="bg-emerald-100 text-emerald-700">Dərc olunub</Badge>
                    ) : (
                      <Badge variant="secondary">Qaralama</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button asChild variant="ghost" size="icon-sm" aria-label="Saytda bax">
                        <Link to={`/course/${course._id}`} target="_blank">
                          <Eye />
                        </Link>
                      </Button>
                      <Button asChild variant="ghost" size="icon-sm" aria-label="Redaktə et">
                        <Link to={`/admin/courses/${course._id}/edit`}>
                          <Pencil />
                        </Link>
                      </Button>
                      <ConfirmDialog
                        title="Kursu silmək?"
                        description={`"${course.title}" kursu və bütün sözləri silinəcək.`}
                        onConfirm={() => onDelete(course._id)}
                        trigger={
                          <Button variant="ghost" size="icon-sm" aria-label="Sil">
                            <Trash2 className="text-destructive" />
                          </Button>
                        }
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {courses?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    Kurs tapılmadı
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
