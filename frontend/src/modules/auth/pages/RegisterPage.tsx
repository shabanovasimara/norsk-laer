import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { useRegisterMutation } from "../authApi";
import { safeReturnTo } from "../returnTo";
import { registerSchema, type RegisterValues } from "../schemas";

export function RegisterPage() {
  const [registerUser, { isLoading }] = useRegisterMutation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const returnTo = safeReturnTo(params.get("returnTo"));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async ({ fullName, email, password }: RegisterValues) => {
    try {
      await registerUser({ fullName, email, password }).unwrap();
      toast.success("Qeydiyyat uğurla tamamlandı!");
      navigate(returnTo ?? "/course", { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Qeydiyyat</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Pulsuz hesab yaradın — kursları yadda saxlayın və irəliləyişinizi izləyin.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8" noValidate>
        <FieldGroup>
          <Field data-invalid={!!errors.fullName}>
            <FieldLabel htmlFor="fullName">Ad və soyad</FieldLabel>
            <Input id="fullName" autoComplete="name" aria-invalid={!!errors.fullName} {...register("fullName")} />
            <FieldError errors={[errors.fullName]} />
          </Field>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">E-poçt</FieldLabel>
            <Input id="email" type="email" autoComplete="email" placeholder="ad@mail.com" aria-invalid={!!errors.email} {...register("email")} />
            <FieldError errors={[errors.email]} />
          </Field>
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="password">Şifrə</FieldLabel>
            <Input id="password" type="password" autoComplete="new-password" aria-invalid={!!errors.password} {...register("password")} />
            <FieldError errors={[errors.password]} />
          </Field>
          <Field data-invalid={!!errors.confirmPassword}>
            <FieldLabel htmlFor="confirmPassword">Şifrənin təkrarı</FieldLabel>
            <Input id="confirmPassword" type="password" autoComplete="new-password" aria-invalid={!!errors.confirmPassword} {...register("confirmPassword")} />
            <FieldError errors={[errors.confirmPassword]} />
          </Field>
          <Button type="submit" size="lg" disabled={isLoading} className="w-full">
            {isLoading ? "Gözləyin..." : "Qeydiyyatdan keç"}
          </Button>
        </FieldGroup>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Artıq hesabınız var?{" "}
        <Link
          to={returnTo ? `/login?returnTo=${encodeURIComponent(returnTo)}` : "/login"}
          className="font-medium text-brand underline-offset-4 hover:underline"
        >
          Daxil olun
        </Link>
      </p>
    </div>
  );
}
