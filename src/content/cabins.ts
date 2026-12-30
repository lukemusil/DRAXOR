import { images } from "../image-manifest";
import { absolutePageUrl, siteConfig } from "../site.config";
import type { ImageKey } from "./products";

/**
 * Schválené orientační ceny od pro dřevěné chaty s obkladem.
 * Na webu jen „od“, bez horní ceny, bez rozmezí a bez údaje o DPH.
 */
export const cabinsPath = "/chaty";

export const cabinPriceNote =
  "Uvedené ceny jsou orientační ceny od. Platí pro základní provedení, bez základové desky a základů. Přesnou cenu spočítáme podle materiálů, provedení a vašeho pozemku.";

export type CabinOffer = {
  anchor: string;
  title: string;
  area: string;
  use: string;
  description: string;
  priceCzk: number;
  priceLabel: string;
  image: ImageKey;
  imageAlt: string;
};

function cabinPriceLabel(amount: number): string {
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `od ${grouped} Kč`;
}

const approvedPrices = [
  [625000, "od 625 000 Kč"],
  [1000000, "od 1 000 000 Kč"],
  [1500000, "od 1 500 000 Kč"],
] as const;

for (const [amount, label] of approvedPrices) {
  if (cabinPriceLabel(amount) !== label) {
    throw new Error(`Cena ${amount} neodpovídá schválenému znění „${label}“.`);
  }
}

export const cabinOffers: CabinOffer[] = [
  {
    anchor: "chata-25",
    title: "Chata 25 m²",
    area: "25 m²",
    use: "Orientační příklad",
    description:
      "Příklad menšího rozměru kolem 25 m². Rámová konstrukce two-by-four a dřevěný obklad Thermowood. Půdorys i dispozici upravíme podle pozemku.",
    priceCzk: 625000,
    priceLabel: cabinPriceLabel(625000),
    image: "chata25",
    imageAlt: "Chata 25 m² s rámovou konstrukcí a obkladem z thermowoodových palubek",
  },
  {
    anchor: "chata-40",
    title: "Chata 40 m²",
    area: "40 m²",
    use: "Orientační příklad",
    description:
      "Příklad rozměru kolem 40 m². Stejná rámová konstrukce two-by-four a dřevěný obklad Thermowood, s půdorysem podle pozemku.",
    priceCzk: 1000000,
    priceLabel: cabinPriceLabel(1000000),
    image: "chata40",
    imageAlt: "Chata 40 m² s rámovou konstrukcí, obkladem z thermowoodových palubek a krytou terasou",
  },
  {
    anchor: "chata-60",
    title: "Chata 60 m²",
    area: "60 m²",
    use: "Orientační příklad",
    description:
      "Příklad rozměru kolem 60 m². Větší i menší chatu postavíme v rámové konstrukci two-by-four s dřevěným obkladem Thermowood, podle pozemku.",
    priceCzk: 1500000,
    priceLabel: cabinPriceLabel(1500000),
    image: "chata60",
    imageAlt: "Chata 60 m² s rámovou konstrukcí, obkladem z thermowoodových palubek a krytou terasou",
  },
];

function cabinImageUrl(image: ImageKey): string {
  const asset = images[image];
  const src = asset.jpg[asset.jpg.length - 1]?.src ?? "/og-image.jpg";
  return `${siteConfig.siteUrl}${src}`;
}

/** Product + Offer pro orientační příklady rozměrů chaty. Bez adresy, bez horní ceny. */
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
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "CZK",
        price: cabin.priceCzk,
        lowPrice: cabin.priceCzk,
        availability: "https://schema.org/InStock",
      },
    };
  });
}
