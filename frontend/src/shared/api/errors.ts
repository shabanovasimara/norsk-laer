import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

const MESSAGES: Record<string, string> = {
  "Email already exists": "Bu e-poçt artıq qeydiyyatdan keçib",
  "Wrong email or password!": "E-poçt və ya şifrə yanlışdır",
  "Your account is blocked": "Hesabınız bloklanıb",
  "Password must be at least 6 characters": "Şifrə ən azı 6 simvol olmalıdır",
  "Current password is wrong": "Hazırkı şifrə yanlışdır",
  "You cannot delete yourself": "Öz hesabınızı silə bilməzsiniz",
  "You cannot change your own account here": "Öz hesabınızı burada dəyişə bilməzsiniz",
  "This category has courses. Move or delete them first.":
    "Bu kateqoriyada kurslar var. Əvvəlcə onları silin və ya köçürün.",
  "Only image files are allowed": "Yalnız şəkil faylları yükləmək olar",
  "Course not found": "Kurs tapılmadı",
};

// RTK Query xətasından oxunaqlı mesaj çıxarır
export function getErrorMessage(
  error: FetchBaseQueryError | SerializedError | undefined | unknown,
  fallback = "Xəta baş verdi. Yenidən cəhd edin.",
): string {
  if (!error || typeof error !== "object") return fallback;
  if ("status" in error) {
    if (error.status === "FETCH_ERROR") return "Serverə qoşulmaq mümkün olmadı";
    const data = (error as { data?: { message?: string } }).data;
    if (data?.message) return MESSAGES[data.message] ?? data.message;
  }
  if ("message" in error && typeof error.message === "string") return error.message;
  return fallback;
}
