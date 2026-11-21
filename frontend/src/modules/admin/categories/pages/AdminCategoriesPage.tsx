import { IconSelect } from "@/shared/components/IconSelect";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from "@/modules/categories/categoriesApi";
import type { Category } from "@/modules/categories/types";
import { getErrorMessage } from "@/shared/api/errors";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

export function AdminCategoriesPage() {
  const { data: categories } = useGetCategoriesQuery();
  const [createCategory, { isLoading: creating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: updating }] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("📚");

  const openDialog = (category?: Category) => {
    setEditing(category ?? null);
    setName(category?.name ?? "");
    setIcon(category?.icon ?? "📚");
    setOpen(true);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return toast.error("Ad ən azı 2 simvol olmalıdır");
    try {
      if (editing) await updateCategory({ id: editing._id, name: name.trim(), icon }).unwrap();
      else await createCategory({ name: name.trim(), icon }).unwrap();
      toast.success(editing ? "Kateqoriya yeniləndi" : "Kateqoriya yaradıldı");
      setOpen(false);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteCategory(id).unwrap();
      toast.success("Kateqoriya silindi");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader
        title="Kateqoriyalar"
        description="Kursların mövzuları (filterdə və ana səhifədə göstərilir)"
        actions={
          <Button onClick={() => openDialog()}>
            <Plus /> Yeni kateqoriya
          </Button>
        }
      />

      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">İkon</TableHead>
                <TableHead>Ad</TableHead>
                <TableHead className="text-right">Kurs sayı</TableHead>
                <TableHead className="w-24 text-right">Əməliyyat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories?.map((category) => (
                <TableRow key={category._id}>
                  <TableCell className="text-2xl">{category.icon}</TableCell>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell className="text-right">{category.coursesCount}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-sm" aria-label="Redaktə et" onClick={() => openDialog(category)}>
                        <Pencil />
                      </Button>
                      <ConfirmDialog
                        title="Kateqoriyanı silmək?"
                        description={`"${category.name}" silinəcək. Kursu olan kateqoriya silinə bilməz.`}
                        onConfirm={() => onDelete(category._id)}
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
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form onSubmit={onSubmit}>
            <DialogHeader>
              <DialogTitle>{editing ? "Kateqoriyanı redaktə et" : "Yeni kateqoriya"}</DialogTitle>
            </DialogHeader>
            <FieldGroup className="my-6">
              <div className="grid grid-cols-[80px_1fr] gap-4">
                <Field>
                  <FieldLabel htmlFor="cat-icon">İkon</FieldLabel>
                  <IconSelect id="cat-icon" value={icon} onChange={setIcon} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="cat-name">Ad</FieldLabel>
                  <Input id="cat-name" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
                </Field>
              </div>
            </FieldGroup>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Ləğv et
              </Button>
              <Button type="submit" disabled={creating || updating}>
                Yadda saxla
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
