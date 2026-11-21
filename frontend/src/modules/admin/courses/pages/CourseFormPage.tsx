import { IconSelect } from "@/shared/components/IconSelect";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ImagePlus, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";

import {
  useCreateCourseMutation,
  useGetAdminCourseQuery,
  useUpdateCourseMutation,
} from "@/modules/admin/adminApi";
import { useGetCategoriesQuery } from "@/modules/categories/categoriesApi";
import { getErrorMessage } from "@/shared/api/errors";
import { PageHeader } from "@/shared/components/PageHeader";
import { PageLoader } from "@/shared/components/PageLoader";
import { SpeakButton } from "@/shared/components/SpeakButton";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Switch } from "@/shared/components/ui/switch";
import { Textarea } from "@/shared/components/ui/textarea";
import { LEVEL_INFO, LEVELS } from "@/shared/constants/levels";
import { imageUrl } from "@/shared/lib/image";

const wordSchema = z.object({
  _id: z.string().optional(),
  word: z.string().trim().min(1, "Söz tələb olunur"),
  translation: z.string().trim().min(1, "Tərcümə tələb olunur"),
  emoji: z.string().optional(),
  example: z.string().optional(),
});

const schema = z.object({
  title: z.string().trim().min(3, "Ad ən azı 3 simvol olmalıdır"),
  shortDescription: z.string().trim().min(10, "Ən azı 10 simvol").max(200, "Ən çox 200 simvol"),
  description: z.string().trim().min(20, "Ən azı 20 simvol"),
  level: z.enum(LEVELS, { message: "Səviyyə seçin" }),
  category: z.string().min(1, "Kateqoriya seçin"),
  duration: z.number({ message: "Rəqəm daxil edin" }).min(1, "Ən azı 1 saat"),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
  words: z.array(wordSchema).min(1, "Ən azı 1 söz əlavə edin"),
});

type Values = z.infer<typeof schema>;

const emptyWord = { word: "", translation: "", emoji: "", example: "" };

export function CourseFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: course, isLoading } = useGetAdminCourseQuery(id ?? "", { skip: !isEdit });
  const { data: categories } = useGetCategoriesQuery();
  const [createCourse, { isLoading: creating }] = useCreateCourseMutation();
  const [updateCourse, { isLoading: updating }] = useUpdateCourseMutation();

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      shortDescription: "",
      description: "",
      category: "",
      duration: 1,
      isFeatured: false,
      isPublished: true,
      words: [emptyWord],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "words" });

  // Redaktə rejimində formu serverdən gələn məlumatla doldururuq
  useEffect(() => {
    if (!course) return;
    reset({
      title: course.title,
      shortDescription: course.shortDescription,
      description: course.description,
      level: course.level,
      category: course.category,
      duration: course.duration,
      isFeatured: course.isFeatured,
      isPublished: course.isPublished,
      words: course.words.map((w) => ({
        _id: w._id,
        word: w.word,
        translation: w.translation,
        emoji: w.emoji ?? "",
        example: w.example ?? "",
      })),
    });
    setPreview(imageUrl(course.image));
  }, [course, reset]);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onSubmit = async (values: Values) => {
    // Şəkil olduğu üçün multipart/form-data göndəririk
    const formData = new FormData();
    for (const [key, value] of Object.entries(values)) {
      if (key === "words") {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    }
    if (file) {
      formData.append("image", file);
    }

    try {
      if (isEdit && id) {
        await updateCourse({ id, body: formData }).unwrap();
        toast.success("Kurs yeniləndi");
      } else {
        await createCourse(formData).unwrap();
        toast.success("Kurs yaradıldı");
      }
      navigate("/admin/courses");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (isEdit && isLoading) return <PageLoader />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <PageHeader
        title={isEdit ? "Kursu redaktə et" : "Yeni kurs"}
        description="Kurs məlumatlarını və sözləri daxil edin"
        actions={
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link to="/admin/courses">
                <ArrowLeft /> Geri
              </Link>
            </Button>
            <Button type="submit" disabled={creating || updating}>
              <Save /> {creating || updating ? "Saxlanılır..." : "Yadda saxla"}
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Əsas məlumat</CardTitle>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field data-invalid={!!errors.title}>
                <FieldLabel htmlFor="title">Kursun adı</FieldLabel>
                <Input id="title" aria-invalid={!!errors.title} {...register("title")} />
                <FieldError errors={[errors.title]} />
              </Field>
              <Field data-invalid={!!errors.shortDescription}>
                <FieldLabel htmlFor="shortDescription">Qısa təsvir</FieldLabel>
                <Input id="shortDescription" aria-invalid={!!errors.shortDescription} {...register("shortDescription")} />
                <FieldDescription>Kurs kartında göstərilir (max 200 simvol)</FieldDescription>
                <FieldError errors={[errors.shortDescription]} />
              </Field>
              <Field data-invalid={!!errors.description}>
                <FieldLabel htmlFor="description">Ətraflı təsvir</FieldLabel>
                <Textarea id="description" rows={5} aria-invalid={!!errors.description} {...register("description")} />
                <FieldError errors={[errors.description]} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-3">
                <Field data-invalid={!!errors.level}>
                  <FieldLabel>Səviyyə</FieldLabel>
                  <Controller
                    control={control}
                    name="level"
                    render={({ field }) => (
                      <Select value={field.value ?? ""} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full" aria-invalid={!!errors.level}>
                          <SelectValue placeholder="Seçin" />
                        </SelectTrigger>
                        <SelectContent>
                          {LEVELS.map((l) => (
                            <SelectItem key={l} value={l}>
                              {l} — {LEVEL_INFO[l].name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError errors={[errors.level]} />
                </Field>
                <Field data-invalid={!!errors.category}>
                  <FieldLabel>Kateqoriya</FieldLabel>
                  <Controller
                    control={control}
                    name="category"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full" aria-invalid={!!errors.category}>
                          <SelectValue placeholder="Seçin" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories?.map((c) => (
                            <SelectItem key={c._id} value={c._id}>
                              {c.icon} {c.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError errors={[errors.category]} />
                </Field>
                <Field data-invalid={!!errors.duration}>
                  <FieldLabel htmlFor="duration">Müddət (saat)</FieldLabel>
                  <Input id="duration" type="number" min={1} aria-invalid={!!errors.duration} {...register("duration", { valueAsNumber: true })} />
                  <FieldError errors={[errors.duration]} />
                </Field>
              </div>
            </FieldGroup>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Şəkil</CardTitle>
              <CardDescription>JPG, PNG, WEBP — max 5MB. Serverdə saxlanılır.</CardDescription>
            </CardHeader>
            <CardContent>
              <label className="flex aspect-[16/10] cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border-2 border-dashed bg-secondary text-sm text-muted-foreground transition-colors hover:border-brand">
                {preview ? (
                  <img src={preview} alt="Önizləmə" className="size-full object-cover" />
                ) : (
                  <>
                    <ImagePlus className="size-8" />
                    Şəkil seçin
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Parametrlər</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Controller
                control={control}
                name="isPublished"
                render={({ field }) => (
                  <label className="flex items-center justify-between gap-3 text-sm">
                    <span>
                      <span className="block font-medium">Dərc olunub</span>
                      <span className="text-muted-foreground">Saytda görünsün</span>
                    </span>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </label>
                )}
              />
              <Controller
                control={control}
                name="isFeatured"
                render={({ field }) => (
                  <label className="flex items-center justify-between gap-3 text-sm">
                    <span>
                      <span className="block font-medium">Seçilmiş kurs</span>
                      <span className="text-muted-foreground">"Ən yaxşı kurslar" bölməsində</span>
                    </span>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </label>
                )}
              />
            </CardContent>
          </Card>
        </div>

        <Card className="xl:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Sözlər ({fields.length})</CardTitle>
              <CardDescription>Norveçcə söz, Azərbaycanca tərcümə, emoji (şəkil əvəzi) və nümunə cümlə</CardDescription>
            </div>
            <Button type="button" variant="outline" onClick={() => append(emptyWord)}>
              <Plus /> Söz əlavə et
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {errors.words?.root?.message || errors.words?.message ? (
              <p className="text-sm text-destructive">{errors.words?.root?.message ?? errors.words?.message}</p>
            ) : null}
            <div className="hidden grid-cols-[70px_1fr_1fr_1.4fr_72px] gap-2 px-1 text-xs font-medium text-muted-foreground md:grid">
              <span>Emoji</span>
              <span>Söz (norveçcə)</span>
              <span>Tərcümə</span>
              <span>Nümunə cümlə</span>
              <span />
            </div>
            {fields.map((field, index) => {
              const err = errors.words?.[index];
              return (
                <div
                  key={field.id}
                  className="grid grid-cols-2 gap-2 rounded-lg bg-secondary p-2 md:grid-cols-[70px_1fr_1fr_1.4fr_72px] md:bg-transparent md:p-0"
                >
                  <Controller
                    control={control}
                    name={`words.${index}.emoji`}
                    render={({ field }) => (
                      <IconSelect value={field.value ?? ""} onChange={field.onChange} optional />
                    )}
                  />
                  <Input placeholder="eple" aria-label="Söz" aria-invalid={!!err?.word} {...register(`words.${index}.word`)} />
                  <Input placeholder="alma" aria-label="Tərcümə" aria-invalid={!!err?.translation} {...register(`words.${index}.translation`)} />
                  <Input placeholder="Jeg spiser et eple." aria-label="Nümunə" {...register(`words.${index}.example`)} />
                  <div className="flex items-center justify-end gap-1">
                    <Controller
                      control={control}
                      name={`words.${index}.word`}
                      render={({ field: f }) => <SpeakButton text={f.value || ""} />}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Sözü sil"
                      onClick={() => remove(index)}
                      disabled={fields.length === 1}
                    >
                      <Trash2 className="text-destructive" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
