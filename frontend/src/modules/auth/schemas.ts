import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Düzgün e-poçt daxil edin"),
  password: z.string().min(1, "Şifrəni daxil edin"),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, "Ad ən azı 2 simvol olmalıdır"),
    email: z.email("Düzgün e-poçt daxil edin"),
    password: z.string().min(6, "Şifrə ən azı 6 simvol olmalıdır"),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Şifrələr uyğun gəlmir",
    path: ["confirmPassword"],
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
