import { Bookmark, Headphones, Image, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "@/modules/auth/useAuth";
import { Button } from "@/shared/components/ui/button";
import { BestCourses } from "../components/BestCourses";
import { Hero } from "../components/Hero";
import { LevelSections } from "../components/LevelSections";
import { TopicsSection } from "../components/TopicsSection";

const FEATURES = [
  { icon: Image, title: "Şəkillərlə öyrən", text: "Hər söz vizual kartla — yadda saxlamaq asanlaşır." },
  { icon: Headphones, title: "Tələffüzü dinlə", text: "Bir kliklə sözün norveçcə səslənməsini eşit." },
  { icon: Bookmark, title: "Kolleksiya yarat", text: "Bəyəndiyin kursları yadda saxla, sonra qayıt." },
  { icon: TrendingUp, title: "İrəliləyişi izlə", text: "Öyrəndiyin sözləri işarələ, faizini gör." },
];

export function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <Hero />

      <section className="border-b">
        <div className="container mx-auto grid gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-brand">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LevelSections />
      <BestCourses />
      <TopicsSection />

      {!isAuthenticated && (
        <section className="container mx-auto px-4 py-14">
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-brand px-6 py-12 text-center text-white">
            <h2 className="text-2xl font-bold md:text-3xl">Bu gün başlayın — tamamilə pulsuz</h2>
            <p className="max-w-xl text-white/85">
              Qeydiyyatdan keçin, kursları yadda saxlayın və öyrəndiyiniz sözləri izləyin.
            </p>
            <Button asChild size="lg" className="bg-white px-6 text-brand hover:bg-white/90">
              <Link to="/register">Qeydiyyatdan keç</Link>
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
