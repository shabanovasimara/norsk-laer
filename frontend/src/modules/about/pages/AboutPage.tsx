import { Globe2, HeartHandshake, Layers, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { PageBanner } from "@/layouts/components/PageBanner";
import { Button } from "@/shared/components/ui/button";
import { LEVEL_INFO, LEVELS } from "@/shared/constants/levels";

const VALUES = [
  {
    icon: Sparkles,
    title: "Vizual öyrənmə",
    text: "Beyin şəkilləri sözlərdən daha tez yadda saxlayır. Ona görə hər söz şəkil (və ya emoji) ilə təqdim olunur.",
  },
  {
    icon: Globe2,
    title: "Ana dilində izah",
    text: "Bütün tərcümələr və izahlar Azərbaycan dilindədir — ingilis dilini bilmək şərt deyil.",
  },
  {
    icon: Layers,
    title: "Addım-addım səviyyələr",
    text: "Kurslar CEFR çərçivəsinə uyğun A1-dən C1-ə qədər bölünüb, hər mərhələ əvvəlkinin üzərində qurulur.",
  },
  {
    icon: HeartHandshake,
    title: "Pulsuz və açıq",
    text: "Platforma tamamilə pulsuzdur. Məqsəd Norveçə köçən, orada oxuyan və işləyən hər kəsə kömək etməkdir.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageBanner
        title="Haqqımızda"
        description="Norsk Lær — norveç dilini şəkillər, səs və sadə kurslarla öyrənmək üçün yaradılmış platformadır."
        crumbs={[{ label: "Haqqımızda" }]}
      />

      <section className="container mx-auto grid gap-10 px-4 py-14 lg:grid-cols-2">
        <div className="space-y-4 text-muted-foreground">
          <h2 className="text-2xl font-bold text-foreground">Niyə bu platforma var?</h2>
          <p>
            Hər il minlərlə insan təhsil, iş və ya ailə səbəbilə Norveçə köçür. Yeni ölkədə ilk
            maneə dildir: həkimə getmək, iş müsahibəsinə hazırlaşmaq, qonşu ilə salamlaşmaq.
          </p>
          <p>
            Mövcud resursların çoxu ingilis dilindədir və mürəkkəbdir. Biz OsloMet-in
            <i> Bildetema</i> vizual lüğətindən ilhamlanaraq sadə bir yanaşma seçdik: <b>şəkil +
            söz + səs</b>. Hər mövzu kiçik kurslara bölünür, hər kursda gündəlik həyatda lazım
            olan sözlər var.
          </p>
          <p>
            Qeydiyyatdan keçən istifadəçilər kursları yadda saxlaya, öyrəndikləri sözləri
            işarələyə və irəliləyişlərini izləyə bilərlər.
          </p>
          <Button asChild className="mt-2">
            <Link to="/course">Kurslara bax</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            ["15+", "kurs"],
            ["150+", "şəkilli söz"],
            ["5", "səviyyə (A1–C1)"],
            ["100%", "pulsuz"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col justify-center rounded-xl bg-secondary p-6">
              <span className="text-3xl font-bold text-brand">{value}</span>
              <span className="mt-1 text-sm text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/50 py-14">
        <div className="container mx-auto px-4">
          <h2 className="mb-6 text-2xl font-bold">Yanaşmamız</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl bg-background p-5">
                <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-brand">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14">
        <h2 className="mb-6 text-2xl font-bold">Səviyyələr nə deməkdir?</h2>
        <div className="divide-y rounded-xl border">
          {LEVELS.map((level) => (
            <div key={level} className="flex items-center gap-4 p-4">
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-lg border font-bold ${LEVEL_INFO[level].tone}`}>
                {level}
              </span>
              <div>
                <p className="font-semibold">{LEVEL_INFO[level].name}</p>
                <p className="text-sm text-muted-foreground">{LEVEL_INFO[level].description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
