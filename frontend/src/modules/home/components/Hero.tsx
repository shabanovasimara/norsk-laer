import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/shared/components/ui/button";
import { speak } from "@/shared/lib/speak";

const TILES = [
  { emoji: "👋", word: "hei", tr: "salam" },
  { emoji: "☕", word: "kaffe", tr: "qəhvə" },
  { emoji: "🏔️", word: "fjell", tr: "dağ" },
  { emoji: "🐟", word: "fisk", tr: "balıq" },
  { emoji: "❄️", word: "snø", tr: "qar" },
  { emoji: "🏠", word: "hus", tr: "ev" },
];

export function Hero() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate(search.trim() ? `/course?search=${encodeURIComponent(search.trim())}` : "/course");
  };

  return (
    <section className="bg-brand text-white">
      <div className="container mx-auto grid items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <span className="inline-block rounded-md bg-white px-2 py-0.5 text-sm font-medium text-brand">
            Norsk · Bokmål
          </span>
          <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            Norveç dilini şəkillərlə və səslə öyrən
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">
            A1-dən C1-ə qədər səviyyələrə bölünmüş kurslar. Hər söz şəkil, tərcümə və tələffüzlə —
            sadə, vizual və pulsuz.
          </p>

          <form onSubmit={onSubmit} className="mt-8 flex max-w-lg gap-2" role="search">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Kurs axtar: məs. ailə, yemək..."
                aria-label="Kurs axtar"
                className="h-11 w-full rounded-lg bg-white pr-3 pl-9 text-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-white/50"
              />
            </div>
            <Button type="submit" className="h-11 bg-white px-5 text-brand hover:bg-white/90">
              Axtar
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="outline" className="border-white/70 bg-transparent text-white hover:bg-white hover:text-brand">
              <Link to="/course?level=A1">Sıfırdan başla (A1)</Link>
            </Button>
            <Button asChild variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
              <Link to="/about">Platforma haqqında →</Link>
            </Button>
          </div>
        </div>

        {/* Bildetema stilində şəkilli söz kartları — klikləyəndə səsləndirilir */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {TILES.map((tile) => (
            <button
              key={tile.word}
              type="button"
              onClick={() => speak(tile.word)}
              className="group overflow-hidden rounded-xl bg-white text-left text-foreground shadow-lg transition-transform hover:-translate-y-1"
              aria-label={`${tile.word} — ${tile.tr}, dinlə`}
            >
              <span className="flex aspect-[4/3] items-center justify-center bg-secondary text-5xl transition-transform group-hover:scale-110 sm:text-6xl">
                {tile.emoji}
              </span>
              <span className="block px-3 py-2">
                <span className="block font-semibold">{tile.word}</span>
                <span className="block text-xs text-muted-foreground">{tile.tr}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
