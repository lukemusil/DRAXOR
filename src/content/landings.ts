import type { ImageKey } from "./products";

export const conversionPaths = ["/chaty", "/terasy", "/bioklimaticke-pergoly", "/zahrada"] as const;

export type ConversionPath = (typeof conversionPaths)[number];

export function isConversionPath(path: string): path is ConversionPath {
  return (conversionPaths as readonly string[]).includes(path);
}

export type LandingPoint = { title: string; text: string };
export type LandingPhoto = { image: ImageKey; alt: string; caption: string };
export type LandingFaq = { q: string; a: string };

export type ProductLanding = {
  path: Exclude<ConversionPath, "/zahrada">;
  eyebrow: string;
  h1: string;
  subtitle: string;
  primaryCta: string;
  inquiryType: string;
  hero: LandingPhoto;
  why: LandingPoint[];
  variantTitle: string;
  photosTitle: string;
  photos: LandingPhoto[];
  materialVisible: string[];
  materialDetails: string[];
  faqs: LandingFaq[];
  formTitle: string;
  formLead: string;
};

export const processSteps = ["Konzultace", "Návrh", "Výroba", "Montáž"] as const;

export const chatyLanding: ProductLanding = {
  path: "/chaty",
  eyebrow: "Dřevěné chaty",
  h1: "Dřevěné chaty s obkladem na zakázku – Brno a okolí",
  subtitle: "25 m² od 625 000 Kč bez základů. Rozměr i dispozici upravíme. Brno a jižní Morava.",
  primaryCta: "Poptat moji chatu",
  inquiryType: "Dřevěná chata s obkladem",
  hero: {
    image: "vizChata40",
    alt: "Ilustrační vizualizace dřevěné chaty 40 m² s obkladem",
    caption: "Ilustrační vizualizace dřevěné chaty 40 m² s obkladem",
  },
  why: [
    { title: "Podle vašeho pozemku", text: "Rozměr, půdorys, dispozici i obklad navrhneme na míru." },
    {
      title: "Víte, z čeho stavíme",
      text: "Rámová konstrukce two-by-four z hranolů KVH a BSH, fasáda například z Thermowoodu nebo modřínu.",
    },
    { title: "Jasný začátek ceny", text: "Orientační ceny vidíte předem, základy v nich nejsou." },
  ],
  variantTitle: "Orientační příklady rozměrů",
  photosTitle: "Ilustrační vizualizace",
  photos: [
    {
      image: "vizChata25",
      alt: "Ilustrační vizualizace dřevěné chaty 25 m² s obkladem",
      caption: "Ilustrační vizualizace dřevěné chaty 25 m² s obkladem",
    },
    {
      image: "vizChata40",
      alt: "Ilustrační vizualizace dřevěné chaty 40 m² s obkladem",
      caption: "Ilustrační vizualizace dřevěné chaty 40 m² s obkladem",
    },
    {
      image: "vizChata60",
      alt: "Ilustrační vizualizace dřevěné chaty 60 m² s obkladem",
      caption: "Ilustrační vizualizace dřevěné chaty 60 m² s obkladem",
    },
  ],
  materialVisible: [
    "Rámová konstrukce two-by-four z hranolů KVH a BSH.",
    "Fasáda například z Thermowoodu nebo modřínu.",
    "Skladbu stěny a izolaci volíme podle toho, jestli chatu chcete na sezonu, nebo na celý rok.",
  ],
  materialDetails: [
    "Nosné hranoly jsou smrk KVH nebo BSH: sušené, tříděné a rozměrově stálé. Rámová konstrukce drží stěny rovné a nechává místo na izolaci.",
    "Na fasádu se hodí thermowoodové palubky, tepelně upravené dřevo s klidnějším povrchem, nebo modřín. Konkrétní dřevinu volíme podle užívání a pozemku.",
    "Částky u příkladů platí pro základní provedení. Základová deska ani jiné základy v nich nejsou. Založení — patky, zemní vruty, nebo deska — záleží na terénu a podloží.",
    "Stavíme jakoukoliv chatu na zakázku. Uvedené rozměry 25 m², 40 m² a 60 m² jsou jen orientační příklady.",
  ],
  faqs: [
    {
      q: "Co znamená cena „od“?",
      a: "Orientační cenu základního provedení bez základové desky a základů. Přesnou spočítáme podle materiálů, provedení a pozemku.",
    },
    { q: "Můžu změnit velikost nebo dispozici?", a: "Ano. Uvedené rozměry jsou jen příklady." },
    {
      q: "Dá se v chatě pobývat i v zimě?",
      a: "Skladbu stěny a izolaci volíme podle způsobu užívání. Napište nám, zda chcete chatu na víkendy v sezoně, nebo na celý rok.",
    },
    {
      q: "Potřebuji povolení?",
      a: "Při splnění podmínek stavebního zákona lze tuto stavbu postavit bez stavebního povolení. Podrobnosti jsou v části Podmínky k chatám a garáži.",
    },
  ],
  formTitle: "Poptat moji chatu",
  formLead: "Napište nám rozměr, něco o pozemku a k čemu má chata sloužit. Ozveme se s nezávaznou nabídkou.",
};

export const terasyLanding: ProductLanding = {
  path: "/terasy",
  eyebrow: "Terasy",
  h1: "Dřevěné a WPC terasy na míru – Brno a jižní Morava",
  subtitle: "Terasová prkna pro terasu u domu, chaty i kolem bazénu. Výběr a skladba podle místa, napojení na dům a zahradu.",
  primaryCta: "Poptat terasová prkna",
  inquiryType: "Terasová prkna",
  hero: {
    image: "vizTerasovaPrkna",
    alt: "Ilustrační vizualizace terasy z dřevěných prken",
    caption: "Ilustrační vizualizace terasy z dřevěných prken",
  },
  why: [
    { title: "Dřevo i WPC", text: "Porovnáme je podle místa, slunce a péče, kterou chcete terase věnovat." },
    { title: "Důraz na to, co není vidět", text: "Spodní konstrukce, spád, odvětrání a kotvení." },
    { title: "I kolem bazénu", text: "Tvar a šířku ochozu určíme podle bazénu a pozemku." },
  ],
  variantTitle: "Terasová prkna",
  photosTitle: "Ilustrační vizualizace",
  photos: [
    {
      image: "vizTerasovaPrkna",
      alt: "Ilustrační vizualizace terasy z dřevěných prken",
      caption: "Ilustrační vizualizace terasy z dřevěných prken",
    },
  ],
  materialVisible: [
    "Dřevo, typicky modřín, nebo WPC kompozit.",
    "Spodní konstrukce, spád, odvětrání a kotvení.",
    "Terasy k domu, chatě i kolem bazénu. Cena na zakázku.",
  ],
  materialDetails: [
    "Modřín má přirozenou kresbu a pro udržení barvy se olejuje. WPC se neolejuje, stačí ho pravidelně zametat a mýt.",
    "WPC není masivní dřevo. Nemá stejnou kresbu a tmavé odstíny se na slunci mohou víc zahřívat.",
    "U bazénu musí být plocha dobře odvodněná a navržená tak, aby dřevo nebo kompozit mohly vysychat.",
    "Spodní konstrukce se ukládá na stabilní podklad. Pod terasou má proudit vzduch a voda má kam odtéct.",
  ],
  faqs: [
    {
      q: "Dřevo, nebo WPC?",
      a: "Dřevo má přirozenou kresbu a potřebuje péči o povrch. WPC se neolejuje, ale vypadá jinak a tmavé odstíny se na slunci mohou víc zahřívat.",
    },
    { q: "Jak se o terasu starat?", a: "Modřín se pro udržení barvy olejuje. WPC stačí pravidelně zametat a mýt." },
    {
      q: "Hodí se terasa k bazénu?",
      a: "Ano, dřevěná i WPC. Navrhneme ji tak, aby voda odtékala a materiál mohl vysychat.",
    },
    {
      q: "Kolik bude stát?",
      a: "Záleží na velikosti, materiálu a terénu. Pošlete přibližné rozměry a fotku místa.",
    },
  ],
  formTitle: "Poptat terasu",
  formLead: "Pošlete přibližné rozměry a fotku místa. Cena na zakázku.",
};

export const pergolyLanding: ProductLanding = {
  path: "/bioklimaticke-pergoly",
  eyebrow: "Pergoly",
  h1: "Bioklimatické pergoly na míru – Brno a jižní Morava",
  subtitle: "Pergola na míru k domu, chatě nebo terase. Kryté posezení, které propojí dům se zahradou, navržené podle místa a způsobu užívání.",
  primaryCta: "Poptat pergolu",
  inquiryType: "Pergoly",
  hero: {
    image: "vizPergoly",
    alt: "Ilustrační vizualizace dřevěné pergoly u domu",
    caption: "Ilustrační vizualizace dřevěné pergoly u domu",
  },
  why: [
    { title: "Stín, jaký potřebujete", text: "Natáčecí lamely regulujete podle slunce." },
    { title: "Na míru místu", text: "K domu, chatě i terase." },
    { title: "Pergola i terasa od jedné firmy", text: "Napojení vyřešíme společně." },
  ],
  variantTitle: "Pergoly",
  photosTitle: "Ilustrační vizualizace",
  photos: [
    {
      image: "vizPergoly",
      alt: "Ilustrační vizualizace dřevěné pergoly u domu",
      caption: "Ilustrační vizualizace dřevěné pergoly u domu",
    },
  ],
  materialVisible: [
    "Hliníková konstrukce s natáčecími lamelami.",
    "Stín na terase podle potřeby.",
    "Samostatná konstrukce k domu, chatě nebo terase. Cena na zakázku.",
  ],
  materialDetails: [
    "Lamely natáčíte podle slunce, takže si regulujete stín a proudění vzduchu.",
    "Pergola nemusí stát jen u domu. Jde o samostatnou konstrukci, která může stát u domu, chaty nebo terasy.",
    "Rozměry, umístění i napojení na terasu navrhneme podle místa.",
    "Výbavu, ovládání a barvu domluvíme individuálně při konzultaci.",
  ],
  faqs: [
    {
      q: "Čím se liší od běžné pergoly?",
      a: "Střechu tvoří natáčecí lamely, takže si regulujete stín a proudění vzduchu.",
    },
    {
      q: "Musí být u domu?",
      a: "Ne. Jde o samostatnou konstrukci, která může stát u domu, chaty nebo terasy.",
    },
    {
      q: "Kolik bude stát?",
      a: "Cenu počítáme podle zakázky. Pomůže nám rozměr, umístění a fotka místa.",
    },
  ],
  formTitle: "Poptat pergolu",
  formLead: "Napište rozměr a umístění a popište nám místo. Cena na zakázku.",
};

export const productLandings: Record<ProductLanding["path"], ProductLanding> = {
  "/chaty": chatyLanding,
  "/terasy": terasyLanding,
  "/bioklimaticke-pergoly": pergolyLanding,
};

export const gardenLanding = {
  path: "/zahrada" as const,
  eyebrow: "Exteriér",
  h1: "Terasa, pergola a zahrada od jedné firmy",
  subtitle: "Střechy, pergoly, altány, terasová prkna, ploty a další prvky k domu, chatě i zahradě. Brno a okolí.",
  primaryCta: "Popsat svůj záměr",
  inquiryType: "Zahrada",
  hero: {
    image: "vizPergoly" as const,
    alt: "Ilustrační vizualizace dřevěné pergoly u domu",
    caption: "Ilustrační vizualizace dřevěné pergoly u domu",
  },
  photos: [
    {
      image: "vizPergoly" as const,
      alt: "Ilustrační vizualizace dřevěné pergoly u domu",
      caption: "Ilustrační vizualizace pergoly",
    },
    {
      image: "vizAltany" as const,
      alt: "Ilustrační vizualizace dřevěného altánu v zahradě",
      caption: "Ilustrační vizualizace altánu",
    },
    {
      image: "vizTerasovaPrkna" as const,
      alt: "Ilustrační vizualizace terasy z dřevěných prken",
      caption: "Ilustrační vizualizace terasových prken",
    },
    {
      image: "vizPloty" as const,
      alt: "Ilustrační vizualizace dřevěného plotu a brány",
      caption: "Ilustrační vizualizace dřevěného plotu a brány",
    },
  ],
  formTitle: "Popsat svůj záměr",
  formLead: "Napište, co má v zahradě vzniknout. Cena na zakázku.",
};

export const pergolaPlacements: LandingPoint[] = [
  { title: "K domu", text: "Pergola u rodinného domu, s napojením na terasu podle místa." },
  { title: "K chatě", text: "Samostatná konstrukce u chaty, rozměr podle pozemku." },
  { title: "K terase", text: "Stín nad terasou. Napojení pergoly a terasy vyřešíme společně." },
];
