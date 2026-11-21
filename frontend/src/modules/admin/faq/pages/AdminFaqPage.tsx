import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  useCreateFaqMutation,
  useDeleteFaqMutation,
  useGetFaqsQuery,
  useUpdateFaqMutation,
  type Faq,
} from "@/modules/faq/faqApi";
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
import { Textarea } from "@/shared/components/ui/textarea";

type FormState = { question: string; answer: string; order: number };

export function AdminFaqPage() {
  const { data: faqs } = useGetFaqsQuery();
  const [createFaq, { isLoading: creating }] = useCreateFaqMutation();
  const [updateFaq, { isLoading: updating }] = useUpdateFaqMutation();
  const [deleteFaq] = useDeleteFaqMutation();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Faq | null>(null);
  const [form, setForm] = useState<FormState>({ question: "", answer: "", order: 0 });

  const openDialog = (faq?: Faq) => {
    setEditing(faq ?? null);
    setForm({
      question: faq?.question ?? "",
      answer: faq?.answer ?? "",
      order: faq?.order ?? (faqs?.length ?? 0) + 1,
    });
    setOpen(true);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.question.trim().length < 5 || form.answer.trim().length < 5) {
      return toast.error("Sual və cavab ən azı 5 simvol olmalıdır");
    }
    try {
      if (editing) await updateFaq({ id: editing._id, ...form }).unwrap();
      else await createFaq(form).unwrap();
      toast.success(editing ? "FAQ yeniləndi" : "FAQ əlavə olundu");
      setOpen(false);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteFaq(id).unwrap();
      toast.success("FAQ silindi");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <>
      <PageHeader
        title="FAQ"
        description="Əlaqə səhifəsində göstərilən tez-tez verilən suallar"
        actions={
          <Button onClick={() => openDialog()}>
            <Plus /> Yeni sual
          </Button>
        }
      />

      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-14">Sıra</TableHead>
                <TableHead>Sual və cavab</TableHead>
                <TableHead className="w-24 text-right">Əməliyyat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {faqs?.map((faq) => (
                <TableRow key={faq._id}>
                  <TableCell>{faq.order}</TableCell>
                  <TableCell className="whitespace-normal">
                    <p className="font-medium">{faq.question}</p>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{faq.answer}</p>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-sm" aria-label="Redaktə et" onClick={() => openDialog(faq)}>
                        <Pencil />
                      </Button>
                      <ConfirmDialog
                        title="Sualı silmək?"
                        onConfirm={() => onDelete(faq._id)}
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
              {faqs?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="py-10 text-center text-muted-foreground">
                    Hələ sual yoxdur
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <form onSubmit={onSubmit}>
            <DialogHeader>
              <DialogTitle>{editing ? "Sualı redaktə et" : "Yeni sual"}</DialogTitle>
            </DialogHeader>
            <FieldGroup className="my-6">
              <Field>
                <FieldLabel htmlFor="faq-q">Sual</FieldLabel>
                <Input id="faq-q" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
              </Field>
              <Field>
                <FieldLabel htmlFor="faq-a">Cavab</FieldLabel>
                <Textarea id="faq-a" rows={5} value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} />
              </Field>
              <Field>
                <FieldLabel htmlFor="faq-o">Sıra</FieldLabel>
                <Input id="faq-o" type="number" className="w-24" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
              </Field>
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
