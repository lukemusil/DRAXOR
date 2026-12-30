import { images } from "../image-manifest";
import { absolutePageUrl, siteConfig } from "../site.config";
import { cabinPermitSentence, cabinPriceVariants } from "./assortment";
import type { ImageKey } from "./products";

export const cabinsPath = "/chaty";

export const cabinPriceNote =
  "Uvedené ceny platí pro základní provedení, bez základové desky a základů, a pro celoroční provedení na klíč bez základů a kuchyňské linky. Přesnou cenu spočítáme podle materiálů, provedení a vašeho pozemku.";

export type CabinOffer = {
  anchor: string;
  title: string;
  area: string;
  use: string;
  description: string;
  permit: string;
  priceCzk: number;
  priceLabel: string;
  basicPrice: string;
  yearRoundPrice: string;
  yearRoundCzk: number;
  image: ImageKey;
  imageAlt: string;
  variantLabel?: string;
  illustration?: boolean;
};

function cabinPriceLabel(amount: number): string {
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `od ${grouped} Kč`;
}

export const cabinOffers: CabinOffer[] = [
  {
    anchor: "chata-25",
    title: "Dřevěná chata 25 m²",
    area: "25 m²",
    use: "Orientační příklad",
    description:
      "Dřevěná chata s obkladem o ploše 25 m² nabízí útulné zázemí na víkendy i delší pobyty. Dispozici i vzhled obkladu navrhneme na míru vašemu pozemku.",
    permit: cabinPermitSentence,
    priceCzk: 625000,
    priceLabel: cabinPriceLabel(625000),
    basicPrice: cabinPriceVariants["chata-25"].basic,
    yearRoundPrice: cabinPriceVariants["chata-25"].yearRound,
    yearRoundCzk: cabinPriceVariants["chata-25"].yearRoundCzk,
    image: "chata25",
    imageAlt: "Chata 25 m² s rámovou konstrukcí a obkladem z thermowoodových palubek",
  },
  {
    anchor: "chata-40",
    title: "Dřevěná chata 40 m²",
    area: "40 m²",
    use: "Orientační příklad",
    description:
      "Dřevěná chata s obkladem o ploše 40 m² poskytne víc prostoru pro rodinu i hosty. Vnitřní uspořádání a obklad přizpůsobíme vašim představám.",
    permit: cabinPermitSentence,
    priceCzk: 1000000,
    priceLabel: cabinPriceLabel(1000000),
    basicPrice: cabinPriceVariants["chata-40"].basic,
    yearRoundPrice: cabinPriceVariants["chata-40"].yearRound,
    yearRoundCzk: cabinPriceVariants["chata-40"].yearRoundCzk,
    image: "chata40",
    imageAlt: "Chata 40 m² s rámovou konstrukcí, obkladem z thermowoodových palubek a krytou terasou",
  },
  {
    anchor: "chata-60",
    title: "Dřevěná chata 60 m²",
    area: "60 m²",
    use: "Orientační příklad",
    description:
      "Prostorná dřevěná chata s obkladem o ploše 60 m² je vhodná pro pohodlnou rodinnou rekreaci. Půdorys i provedení navrhneme podle toho, jak chcete chatu využívat.",
    permit: cabinPermitSentence,
    priceCzk: 1500000,
    priceLabel: cabinPriceLabel(1500000),
    basicPrice: cabinPriceVariants["chata-60"].basic,
    yearRoundPrice: cabinPriceVariants["chata-60"].yearRound,
    yearRoundCzk: cabinPriceVariants["chata-60"].yearRoundCzk,
    image: "chata60",
    imageAlt: "Chata 60 m² s rámovou konstrukcí, obkladem z thermowoodových palubek a krytou terasou",
  },
];

const visualizationImages = {
  "chata-25": {
    image: "vizChata25" as const,
    imageAlt: "Ilustrační vizualizace dřevěné chaty 25 m² s obkladem",
  },
  "chata-40": {
    image: "vizChata40" as const,
    imageAlt: "Ilustrační vizualizace dřevěné chaty 40 m² s obkladem",
  },
  "chata-60": {
    image: "vizChata60" as const,
    imageAlt: "Ilustrační vizualizace dřevěné chaty 60 m² s obkladem",
  },
};

/** Karty na webu: nejdřív původní fotky, potom vizualizace. Schéma zůstává u tří chat. */
export const cabinCards: CabinOffer[] = [
  ...cabinOffers,
  ...cabinOffers.map((cabin) => {
    const visual = visualizationImages[cabin.anchor as keyof typeof visualizationImages];
    return {
      ...cabin,
      anchor: `${cabin.anchor}-vizualizace`,
      image: visual.image,
      imageAlt: visual.imageAlt,
      variantLabel: "Moderní vizualizace",
      illustration: true,
    };
  }),
];

function cabinImageUrl(image: ImageKey): string {
  const asset = images[image];
  const src = asset.jpg[asset.jpg.length - 1]?.src ?? "/og-image.jpg";
  return `${siteConfig.siteUrl}${src}`;
}

export function buildCabinProductsJsonLd(): Record<string, unknown>[] {
  return cabinOffers.map((cabin) => {
    const url = `${absolutePageUrl(cabinsPath)}#${cabin.anchor}`;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: cabin.title,
      description: cabin.description,
      url,
      image: cabinImageUrl(cabin.image),
      brand: { "@type": "Brand", name: "DRAXOR" },
      areaServed: ["Brno a okolí", { "@type": "AdministrativeArea", name: "Jihomoravský kraj" }],
      offers: [
        {
          "@type": "Offer",
          name: "Základní provedení",
          url,
          priceCurrency: "CZK",
          price: cabin.priceCzk,
          lowPrice: cabin.priceCzk,
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Celoroční provedení na klíč",
          url,
          priceCurrency: "CZK",
          price: cabin.yearRoundCzk,
          availability: "https://schema.org/InStock",
        },
      ],
    };
  });
}
