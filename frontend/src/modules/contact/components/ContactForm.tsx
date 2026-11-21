import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { useAuth } from "@/modules/auth/useAuth";
import { getErrorMessage } from "@/shared/api/errors";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { useSendMessageMutation } from "../contactApi";

const schema = z.object({
  name: z.string().trim().min(2, "Adınızı daxil edin"),
  email: z.email("Düzgün e-poçt daxil edin"),
  subject: z.string().trim().min(3, "Mövzunu daxil edin"),
  message: z.string().trim().min(10, "Mesaj ən azı 10 simvol olmalıdır"),
});
type Values = z.infer<typeof schema>;

export function ContactForm() {
  const { user } = useAuth();
  const [sendMessage, { isLoading }] = useSendMessageMutation();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  // Daxil olmuş istifadəçinin ad və e-poçtunu avtomatik doldururuq
  useEffect(() => {
    if (user) {
      if (!getValues("name")) setValue("name", user.fullName);
      if (!getValues("email")) setValue("email", user.email);
    }
  }, [user, setValue, getValues]);

  const onSubmit = async (values: Values) => {
    try {
      await sendMessage(values).unwrap();
      toast.success("Mesajınız göndərildi! Tezliklə cavab verəcəyik.");
      reset({ name: user?.fullName ?? "", email: user?.email ?? "", subject: "", message: "" });
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="c-name">Ad</FieldLabel>
            <Input id="c-name" aria-invalid={!!errors.name} {...register("name")} />
            <FieldError errors={[errors.name]} />
          </Field>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="c-email">E-poçt</FieldLabel>
            <Input id="c-email" type="email" aria-invalid={!!errors.email} {...register("email")} />
            <FieldError errors={[errors.email]} />
          </Field>
        </div>
        <Field data-invalid={!!errors.subject}>
          <FieldLabel htmlFor="c-subject">Mövzu</FieldLabel>
          <Input id="c-subject" aria-invalid={!!errors.subject} {...register("subject")} />
          <FieldError errors={[errors.subject]} />
        </Field>
        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="c-message">Mesaj</FieldLabel>
          <Textarea id="c-message" rows={6} aria-invalid={!!errors.message} {...register("message")} />
          <FieldError errors={[errors.message]} />
        </Field>
        <Button type="submit" size="lg" disabled={isLoading} className="w-full sm:w-auto sm:px-6">
          <Send /> {isLoading ? "Göndərilir..." : "Göndər"}
        </Button>
      </FieldGroup>
    </form>
  );
}
