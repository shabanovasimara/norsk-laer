import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";

export function NotFound() {
  return (
    <div className="container mx-auto flex flex-col items-center px-4 py-24 text-center">
      <p className="text-7xl">🧭</p>
      <h1 className="mt-4 text-3xl font-bold">Səhifə tapılmadı</h1>
      <p className="mt-2 text-muted-foreground">Axtardığınız səhifə mövcud deyil.</p>
      <Button asChild className="mt-6">
        <Link to="/">Ana səhifəyə qayıt</Link>
      </Button>
    </div>
  );
}
