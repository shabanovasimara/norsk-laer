export const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_INFO: Record<Level, { name: string; description: string; tone: string }> = {
  A1: {
    name: "Başlanğıc",
    description: "İlk sözlər, salamlaşma, rəqəmlər və sadə cümlələr.",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  A2: {
    name: "Elementar",
    description: "Gündəlik həyat: ev, alış-veriş, nəqliyyat və zaman.",
    tone: "bg-sky-50 text-sky-700 border-sky-200",
  },
  B1: {
    name: "Orta",
    description: "İş, sağlamlıq, hisslər — fikrini rahat ifadə et.",
    tone: "bg-amber-50 text-amber-700 border-amber-200",
  },
  B2: {
    name: "Orta-yuxarı",
    description: "Qrammatika incəlikləri, cəmiyyət və mədəniyyət.",
    tone: "bg-orange-50 text-orange-700 border-orange-200",
  },
  C1: {
    name: "İrəli",
    description: "Akademik dil, esse yazmaq və formal üslub.",
    tone: "bg-rose-50 text-rose-700 border-rose-200",
  },
};
