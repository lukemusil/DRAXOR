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
  TreePine,
  House as PergolaIcon,
  AudioLines,
  Drill,
  type LucideIcon,
} from "lucide-react";
import { catalogInquiryHref, type CatalogIcon, type CatalogProduct } from "../content/catalog";
import { images } from "../image-manifest";
import { IllustrationBadge } from "./IllustrationBadge";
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
  pergola: PergolaIcon,
  altan: TreePine,
  acoustic: AudioLines,
  screws: Drill,
};

export function CatalogCard({
  item,
  eager = false,
  layout = "catalog",
}: {
  item: CatalogProduct;
  eager?: boolean;
  layout?: "catalog" | "stavby";
}) {
  const inquiryHref = catalogInquiryHref(item.buildingType);
  const detailsHref = item.href ?? inquiryHref;
  const Icon = catalogIcons[item.icon];
  const photo = item.image ? images[item.image] : null;
  const stavby = layout === "stavby";

  return (
    <article className="group flex h-full flex-col border border-[#221c16] bg-[#0c0c0c]" data-catalog-card={item.id}>
      <a
        href={detailsHref}
        className={`relative block overflow-hidden border-b border-[#221c16] ${stavby ? "aspect-[4/3]" : "aspect-[4/5]"}`}
      >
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
        {photo && <IllustrationBadge className="absolute bottom-5 left-5" />}
      </a>
      <div className={`flex flex-1 flex-col ${stavby ? "p-6" : "p-5"}`}>
        <h3
          className={`font-headline font-bold uppercase tracking-tight text-[#fbf8f5] transition-colors group-hover:text-[#d8a876] ${
            stavby ? "mt-3 text-2xl" : "mb-2 text-xl"
          }`}
        >
          <a href={detailsHref}>{item.title}</a>
        </h3>
        <p className={`font-semibold text-[#d8a876] ${stavby ? "mt-3 text-sm" : "mb-2 text-sm"}`}>Cena na zakázku</p>
        <p className={`text-sm font-light leading-relaxed text-[#b8aea2] ${stavby ? "mt-3" : "mb-3"}`}>{item.description}</p>
        {item.extra && <p className="mt-3 flex-grow text-sm font-light leading-relaxed text-[#b8aea2]">{item.extra}</p>}
        {!item.extra && <div className="flex-grow" />}
        <a
          href={inquiryHref}
          className={`inline-flex items-center justify-center bg-[#c59b6d] text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876] ${
            stavby ? "mt-5 px-5 py-3" : "mt-4 px-4 py-3"
          }`}
        >
          {item.ctaLabel}
        </a>
      </div>
    </article>
  );
}
