/*
File: lib/ui-labels.ts
Version: v2.0
Updated: 2026-04-23
Status: SAFE MULTI-LANGUAGE LABELS + HEADER LANGUAGE SWITCH
*/

export type Lang = "en" | "tr" | "fa";

export const labels = {
  streaming: {
    en: "Streaming",
    tr: "Yayın",
    fa: "نمایش آنلاین",
  },
  vision: {
    en: "Vision",
    tr: "Vizyon",
    fa: "چشم‌انداز پلتفرم",
  },
  comingNext: {
    en: "Coming Next",
    tr: "Yakında",
    fa: "گام‌های بعدی",
  },
  roadmap: {
    en: "Roadmap",
    tr: "Yol Haritası",
    fa: "مسیر توسعه",
  },
  startWatching: {
    en: "Start Watching",
    tr: "İzlemeye Başla",
    fa: "شروع تماشا",
  },
  browseFilms: {
    en: "Browse Films",
    tr: "Filmleri Keşfet",
    fa: "مرور فیلم‌ها",
  },
  explorePlatform: {
    en: "Explore Platform",
    tr: "Platformu Keşfet",
    fa: "کاوش پلتفرم",
  },
};

export function normalizeLang(input?: string | null): Lang {
  if (!input) return "en";

  const value = input.toLowerCase();

  if (value.startsWith("tr")) return "tr";
  if (value.startsWith("fa")) return "fa";

  return "en";
}