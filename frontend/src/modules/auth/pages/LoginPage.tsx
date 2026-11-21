import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { useLoginMutation } from "../authApi";
import { safeReturnTo } from "../returnTo";
import { loginSchema, type LoginValues } from "../schemas";

export function LoginPage() {
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const returnTo = safeReturnTo(params.get("returnTo"));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    try {
      const { user } = await login(values).unwrap();
      toast.success(`Xoş gəldiniz, ${user.fullName}!`);
      navigate(returnTo ?? (user.role === "admin" ? "/admin" : "/"), { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Daxil ol</h1>
      <p className="mt-1 text-sm text-muted-foreground">Hesabınıza daxil olun və öyrənməyə davam edin.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8" noValidate>
        <FieldGroup>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">E-poçt</FieldLabel>
            <Input id="email" type="email" autoComplete="email" placeholder="ad@mail.com" aria-invalid={!!errors.email} {...register("email")} />
            <FieldError errors={[errors.email]} />
          </Field>
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="password">Şifrə</FieldLabel>
            <Input id="password" type="password" autoComplete="current-password" aria-invalid={!!errors.password} {...register("password")} />
            <FieldError errors={[errors.password]} />
          </Field>
          <Button type="submit" size="lg" disabled={isLoading} className="w-full">
            {isLoading ? "Gözləyin..." : "Daxil ol"}
          </Button>
        </FieldGroup>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Hesabınız yoxdur?{" "}
        <Link
          to={returnTo ? `/register?returnTo=${encodeURIComponent(returnTo)}` : "/register"}
          className="font-medium text-brand underline-offset-4 hover:underline"
        >
          Qeydiyyatdan keçin
        </Link>
      </p>
    </div>
  );
}
