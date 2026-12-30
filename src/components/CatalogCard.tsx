import {
  Blinds,
  Columns3,
  DoorClosed,
  Fence,
  Frame,
  GripHorizontal,
  House,
  Layers,
  PanelsTopLeft,
  RectangleHorizontal,
  Rows3,
  Shield,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { catalogInquiryHref, type CatalogIcon, type CatalogProduct } from "../content/catalog";
import { images } from "../image-manifest";
import { ResponsiveImage } from "./ResponsiveImage";

const catalogIcons: Record<CatalogIcon, LucideIcon> = {
  warehouse: Warehouse,
  house: House,
  blinds: Blinds,
  layers: Layers,
  panels: PanelsTopLeft,
  boards: RectangleHorizontal,
  fence: Fence,
  shield: Shield,
  rail: GripHorizontal,
  gate: DoorClosed,
  frame: Frame,
  ceiling: Columns3,
  floor: Rows3,
};

export function CatalogCard({
  item,
  eager = false,
}: {
  item: CatalogProduct;
  eager?: boolean;
}) {
  const href = catalogInquiryHref(item.buildingType);
  const Icon = catalogIcons[item.icon];
  const photo = item.image ? images[item.image] : null;

  return (
    <article className="group flex h-full flex-col border border-[#221c16] bg-[#0c0c0c]" data-catalog-card={item.id}>
      <a href={href} className="relative block aspect-[4/5] overflow-hidden border-b border-[#221c16]">
        {photo ? (
          <ResponsiveImage
            image={photo}
            alt={item.imageAlt ?? item.title}
            sizes="(min-width: 768px) 42vw, 86vw"
            priority={eager}
            decoding={eager ? "sync" : "async"}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#0a0a0a]">
            <div className="flex h-[5.5rem] w-[5.5rem] items-center justify-center border border-[#c59b6d]/35 bg-[#121212] text-[#d8a876] shadow-[0_0_0_1px_rgba(216,168,118,0.08)]">
              <Icon size={40} strokeWidth={1.25} aria-hidden="true" />
            </div>
          </div>
        )}
        <span className="absolute top-5 left-5 border border-[#c59b6d]/30 bg-black/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#ecd7be]">
          {item.category}
        </span>
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-headline text-xl font-bold uppercase tracking-tight text-[#fbf8f5] transition-colors group-hover:text-[#d8a876]">
          <a href={href}>{item.title}</a>
        </h3>
        <p className="mb-2 text-sm font-semibold text-[#d8a876]">Cena na zakázku</p>
        <p className="mb-4 flex-grow text-sm font-light leading-relaxed text-[#b8aea2]">{item.description}</p>
        <a
          href={href}
          className="mt-4 inline-flex items-center justify-center bg-[#c59b6d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
        >
          {item.ctaLabel}
        </a>
      </div>
    </article>
  );
}
