import type { images } from "../image-manifest";

export type InstagramImageKey = Extract<keyof typeof images, `ig${string}`>;

export type InstagramFeedItem = {
  id: string;
  publishedAt: string;
  permalink: string;
  caption: string;
  alt: string;
  imageKey: InstagramImageKey;
};

/** Šest slotů: 3×2 na desktopu, 2×3 na mobilu. Při 5 položkách doplní šestý slot CTA. */
export const INSTAGRAM_GRID_SLOTS = 6;

export const instagramProfileUrl = "https://www.instagram.com/draxor.cz/";

/**
 * Aktuální příspěvky z @draxor.cz.
 * Při automatické synchronizaci stačí aktualizovat tento soubor a `public/images/ig/`.
 */
export const instagramFeed: InstagramFeedItem[] = [
  {
    id: "4036880850969008082_78119177337",
    publishedAt: "2026-11-23",
    permalink: "https://www.instagram.com/p/DgF4b7ilZfS/",
    caption:
      "To, co pak není vidět, ale rozhoduje o všem 🪵\n\nOSB bednění střechy, dřevovláknitá izolace a pečlivě přelepená membrána. Právě tyhle vrstvy dělají z dřevostavby dům, který je v zimě teplý, v létě příjemný a vydrží desítky let. Každý spoj kontrolujeme, protože kvalita se schovává v detailech.\n\n👉 Listujte a podívejte se pod povrch. Zajímá vás, jak by vypadala vaše stavba? Napište nám, připravíme vám vizualizaci.\n\n#draxor #dřevostavba #drevostavba #izolace #dřevěnýdům #stavbadomu #Brno #jižnímorava #kvalitavdetailu",
    alt: "DRAXOR – To, co pak není vidět, ale rozhoduje o všem",
    imageKey: "ig1",
  },
  {
    id: "4033257652586405165_78119177337",
    publishedAt: "2026-11-18",
    permalink: "https://www.instagram.com/p/Df5AndGCd0t/",
    caption:
      "Od panelu ke střeše za pár dní 🏗️\n\nTakhle vzniká naše dřevostavba. Stěnové panely připravujeme předem, na stavbě je jeřáb jen usadí a krov je nahoře dřív, než se nadějete. Méně mokrého procesu, rychlejší stavba a dům, který dýchá.\n\n👉 Listujte, jak stavba roste krok za krokem. Plánujete vlastní dům, chatu nebo pergolu? Napište nám do zpráv, rádi vám připravíme vizualizaci.\n\n#draxor #dřevostavba #drevostavba #stavbadomu #dřevěnýdům #Brno #jižnímorava #montovanýdům #krov",
    alt: "DRAXOR – Od panelu ke střeše za pár dní",
    imageKey: "ig2",
  },
  {
    id: "3994785077552544773_78119177337",
    publishedAt: "2026-09-26",
    permalink: "https://www.instagram.com/p/DdwU9zdjPwF/",
    caption:
      "Od lehkých staveb po energeticky nenáročné chaty. 🪵🏡Stavíme z prémiových a kvalitních materiálů s důrazem na detail a dlouhou životnost. Další projekt získává své jasné obrysy! 🛠️#stavba #chata #drevostavby #kvalita",
    alt: "DRAXOR – Od lehkých staveb po energeticky nenáročné chaty. Stavíme z prémiových a kvalitních materiálů s důrazem na detail a dlouhou životnost. Další projekt získává své jasné obrysy stavba chata drevostavby kvalita",
    imageKey: "ig3",
  },
  {
    id: "3828202884546991077_78119177337",
    publishedAt: "2026-02-08",
    permalink: "https://www.instagram.com/p/DUggj2ljJPl/",
    caption: "",
    alt: "DRAXOR – realizace dřevostavby",
    imageKey: "ig4",
  },
  {
    id: "3825363993372708460_78119177337",
    publishedAt: "2026-02-04",
    permalink: "https://www.instagram.com/p/DUWbEjJjM5s/",
    caption:
      "„Sníte o vlastní chatě? 🏡 Tahle kráska může být vaše! Novostavba, vůně dřeva a klid, který jinde nenajdete. Více info v biu nebo mi napište zprávu! 💬 #prodej #chatanaprodej #bydleni“",
    alt: "DRAXOR – Sníte o vlastní chatě  Tahle kráska může být vaše Novostavba, vůně dřeva a klid, který jinde nenajdete. Více info v biu nebo mi napište zprávu  prodej chatanaprodej bydleni",
    imageKey: "ig5",
  },
];

export function instagramShortCaption(item: InstagramFeedItem): string {
  const source = item.caption.trim() || item.alt.replace(/^DRAXOR\s*[–-]\s*/i, "");
  const firstLine = source.split(/\n/)[0] ?? source;
  return firstLine
    .replace(/[„“"]/g, "")
    .replace(/#\S+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function instagramDateLabel(publishedAt: string): string {
  const [year, month, day] = publishedAt.split("-");
  if (!year || !month || !day) return publishedAt;
  return `${Number(day)}. ${Number(month)}. ${year}`;
}
