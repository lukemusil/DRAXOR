import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { gardenItems, gardenSeo, type GardenItem } from "../content/garden";

export function GardenCard({
  item,
  imageSizes,
  eager = false,
}: {
  item: GardenItem;
  imageSizes: string;
  eager?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col border border-[#221c16] bg-[#0c0c0c]">
      <a href={item.href} className="relative block aspect-[4/5] overflow-hidden border-b border-[#221c16]">
        <ResponsiveImage
          image={item.image}
          alt={item.imageAlt}
          sizes={imageSizes}
          priority={eager}
          decoding={eager ? "sync" : "async"}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-5 left-5 border border-[#c59b6d]/30 bg-black/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#ecd7be]">
          Exteriér
        </span>
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 text-xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] group-hover:text-[#d8a876] transition-colors">
          <a href={item.href}>{item.title}</a>
        </h3>
        {item.highlight && (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#d8a876]">{item.highlight}</p>
        )}
        {item.priceLabel && <p className="mb-2 text-sm font-semibold text-[#d8a876]">{item.priceLabel}</p>}
        <p className="mb-4 flex-grow text-sm leading-relaxed font-light text-[#b8aea2]">{item.description}</p>
        <a
          href={item.href}
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#d8a876] hover:text-[#f5eee6] transition-colors"
        >
          <span>{item.linkLabel}</span>
          <ArrowRight size={14} />
        </a>
        {item.ctaHref && item.ctaLabel && (
          <a
            href={item.ctaHref}
            className="mt-4 inline-flex items-center justify-center bg-[#c59b6d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
          >
            {item.ctaLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export function GardenCards({ items = gardenItems }: { items?: readonly GardenItem[] }) {
  const twoColumn = items.length <= 2;
  const gridClass = twoColumn
    ? "grid grid-cols-1 md:grid-cols-2 gap-8"
    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8";
  const imageSizes = twoColumn
    ? "(min-width: 768px) 50vw, 100vw"
    : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw";

  return (
    <div className={gridClass}>
      {items.map((item) => (
        <div key={item.id} className="h-full">
          <GardenCard item={item} imageSizes={imageSizes} />
        </div>
      ))}
    </div>
  );
}

export function GardenPage() {
  return (
    <article className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Brno a okolí</p>
        <h1 className="mb-6 text-4xl font-bold tracking-tight font-headline text-[#fbf8f5] md:text-5xl">{gardenSeo.h1}</h1>
        <p className="mb-10 max-w-3xl text-base leading-relaxed font-light text-[#d6cec3]">
          Zahradní architektura, terasy kolem bazénu, pergoly, altány a kompletace zahradních prací na míru. Zadání i
          cenu domluvíme podle konkrétního pozemku. Stavíme v Brně a okolí a v Jihomoravském kraji.
        </p>
        <GardenCards />
        <div className="mt-12 flex flex-col items-start gap-4 border border-[#221c16] bg-[#0c0c0c] p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-[#d8a876]">Cena na zakázku</p>
          <a
            href="/#poptavka"
            className="inline-flex items-center gap-2 bg-[#c59b6d] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
          >
            Poptat zahradu
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
