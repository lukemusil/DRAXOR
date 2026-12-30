import type { images } from "../image-manifest";
import { productCopy, type CopyBlock } from "./product-bodies";
import { aFrameSeo, podlahySeo, strechySeo } from "./seo10";

export type ImageKey = keyof typeof images;
export type Block = CopyBlock;
export type Faq = { q: string; a: string };

export type ProductPageData = {
  path: string;
  buildingType: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lead: Block[];
  faqs: Faq[];
  closing: Block[];
  gallery: { image: ImageKey; alt: string }[];
};

const extras: Record<string, Pick<ProductPageData, "buildingType" | "eyebrow" | "gallery">> = {
  "/chaty": {
    buildingType: "Dřevěná chata s obkladem",
    eyebrow: "Dřevěné chaty",
    gallery: [
      { image: "vizChata25", alt: "Ilustrační vizualizace dřevěné chaty 25 m² s obkladem" },
      { image: "vizChata40", alt: "Ilustrační vizualizace dřevěné chaty 40 m² s obkladem" },
      { image: "vizChata60", alt: "Ilustrační vizualizace dřevěné chaty 60 m² s obkladem" },
    ],
  },
  "/a-frame-chata": {
    buildingType: "A-frame chata",
    eyebrow: "Chata se štítem",
    gallery: [
      { image: "aframe", alt: aFrameSeo.imageAlts[0] },
      { image: "wood", alt: aFrameSeo.imageAlts[1] },
    ],
  },
  "/drevostavby": {
    buildingType: "Dřevostavba",
    eyebrow: "Dřevostavby",
    gallery: [
      { image: "timberHouse", alt: "Moderní dřevostavba s falcovanou střechou a modřínovou fasádou" },
      { image: "roof", alt: "Tesařský krov při stavbě dřevostavby" },
    ],
  },
  "/bioklimaticke-pergoly": {
    buildingType: "Hliníková pergola",
    eyebrow: "Pergoly",
    gallery: [{ image: "pergola", alt: "Hliníková bioklimatická pergola s natáčecími lamelami" }],
  },
  "/altany": {
    buildingType: "Altány",
    eyebrow: "Altány",
    gallery: [{ image: "vizAltany", alt: "Ilustrační vizualizace dřevěného altánu v zahradě" }],
  },
  "/terasy": {
    buildingType: "Terasa",
    eyebrow: "Terasy",
    gallery: [],
  },
  "/akusticke-panely": {
    buildingType: "Akustické dřevěné panely",
    eyebrow: "Interiér",
    gallery: [{ image: "vizAkustika", alt: "Ilustrační vizualizace akustických dřevěných lamelových panelů" }],
  },
  "/zahradni-prace": {
    buildingType: "Zahradní práce",
    eyebrow: "Exteriér",
    gallery: [
      { image: "brushed", alt: "Kartáčovaný dřevěný povrch pro zahradní prvky na míru" },
      { image: "wood", alt: "Příprava dřevěné konstrukce" },
      { image: "timberHouse", alt: "Dřevěné napojení stavby na zahradu a terasu" },
    ],
  },
  "/podlahy": {
    buildingType: "Dřevěné podlahy",
    eyebrow: "Interiér",
    gallery: [
      { image: "vizPodlahy", alt: podlahySeo.imageAlts[0] },
      { image: "brushed", alt: podlahySeo.imageAlts[1] },
    ],
  },
  "/strechy": {
    buildingType: "Střechy",
    eyebrow: "Exteriér",
    gallery: [
      { image: "vizStrechy", alt: strechySeo.imageAlts[0] },
      { image: "vizPanely", alt: strechySeo.imageAlts[1] },
      { image: "vizOplechovani", alt: strechySeo.imageAlts[2] },
    ],
  },
};

const fromCopy: ProductPageData[] = productCopy.map((copy) => {
  const extra = extras[copy.path];
  if (!extra) throw new Error(`Chybí údaje ke stránce ${copy.path}`);
  return { ...copy, ...extra };
});

export const productPages: ProductPageData[] = fromCopy;

export function productByPath(path: string): ProductPageData | undefined {
  return productPages.find((product) => product.path === path);
}
