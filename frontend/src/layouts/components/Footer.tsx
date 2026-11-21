import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

import { Logo } from "@/shared/components/Logo";
import { Button } from "@/shared/components/ui/button";
import { LEVELS } from "@/shared/constants/levels";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-auto bg-brand text-white">
      <div className="container mx-auto grid gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo light />
          <p className="text-sm text-white/80">
            Norveç dilini şəkillər, səs və sadə kurslarla öyrənmək üçün pulsuz platforma.
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Səhifələr</h3>
          <ul className="space-y-2 text-sm text-white/85">
            <li><Link className="underline-offset-4 hover:underline" to="/course">Kurslar</Link></li>
            <li><Link className="underline-offset-4 hover:underline" to="/about">Haqqımızda</Link></li>
            <li><Link className="underline-offset-4 hover:underline" to="/contact">Əlaqə və FAQ</Link></li>
            <li><Link className="underline-offset-4 hover:underline" to="/my-collection">Kolleksiyam</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Səviyyələr</h3>
          <ul className="space-y-2 text-sm text-white/85">
            {LEVELS.map((level) => (
              <li key={level}>
                <Link className="underline-offset-4 hover:underline" to={`/course?level=${level}`}>
                  {level} kursları
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Əlaqə</h3>
          <ul className="space-y-2 text-sm text-white/85">
            <li>info@norsklaer.az</li>
            <li>Bakı, Azərbaycan</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-white/70">
          <span>© {YEAR} Norsk Lær · Bütün hüquqlar qorunur</span>
          <Button
            variant="outline"
            size="sm"
            className="border-white/60 bg-transparent text-white hover:bg-white hover:text-brand"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp /> Yuxarı
          </Button>
        </div>
      </div>
    </footer>
  );
}
