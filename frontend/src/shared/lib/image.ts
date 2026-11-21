// Serverdə saxlanılan şəklin URL-i (Vite proxy /uploads -> server)
export const imageUrl = (filename?: string) => (filename ? `/uploads/${filename}` : "");
