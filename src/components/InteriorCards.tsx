import { ArrowRight } from "lucide-react";
import { images } from "../image-manifest";
import { pageHref } from "../site.config";
import { ResponsiveImage } from "./ResponsiveImage";

const interiorItems = [
  {
    id: "strop-podlaha",
    title: "Dřevěný strop a podlaha",
    href: "/?typ=Dřevěný strop a podlaha#poptavka",
    image: images.stropCelkovy,
    imageAlt: "Dřevěný strop a podlaha z masivu",
    description:
      "Pohledový strop z prken s přiznanými krokvemi a podlaha z masivu, vyrobené z kvalitního dřeva podle místnosti.",
    linkLabel: "Poptat strop a podlahu",
    ctaHref: "/?typ=Dřevěný strop a podlaha#poptavka",
    ctaLabel: "Poptat strop a podlahu",
  },
  {
    id: "akusticke-panely",
    title: "Akustické panely",
    href: "/akusticke-panely",
    image: images.acoustic,
    imageAlt: "Dřevěné akustické lamelové panely na akustickém filcu",
    description: "Dubové lamelové panely na akustickém filcu zlepší akustiku a vzhled interiéru.",
    linkLabel: "Více o akustických panelech",
    ctaHref: "/?typ=Akustické panely#poptavka",
    ctaLabel: "Poptat akustické panely",
  },
] as const;

export function InteriorCard({
  item,
  eager = false,
}: {
  item: (typeof interiorItems)[number];
  eager?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col border border-[#221c16] bg-[#0c0c0c]">
      <a href={pageHref(item.href)} className="relative block aspect-[4/5] overflow-hidden border-b border-[#221c16]">
        <ResponsiveImage
          image={item.image}
          alt={item.imageAlt}
          sizes="(min-width: 768px) 42vw, 86vw"
          priority={eager}
          decoding={eager ? "sync" : "async"}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-5 left-5 border border-[#c59b6d]/30 bg-black/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#ecd7be]">
          Interiér
        </span>
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-headline text-xl font-bold uppercase tracking-tight text-[#fbf8f5] transition-colors group-hover:text-[#d8a876]">
          <a href={pageHref(item.href)}>{item.title}</a>
        </h3>
        <p className="mb-2 text-sm font-semibold text-[#d8a876]">Cena na zakázku</p>
        <p className="mb-4 flex-grow text-sm font-light leading-relaxed text-[#b8aea2]">{item.description}</p>
        {item.href !== item.ctaHref && (
          <a
            href={pageHref(item.href)}
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#d8a876] transition-colors hover:text-[#f5eee6]"
          >
            <span>{item.linkLabel}</span>
            <ArrowRight size={14} />
          </a>
        )}
        <a
          href={pageHref(item.ctaHref)}
          className="mt-4 inline-flex items-center justify-center bg-[#c59b6d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
        >
          {item.ctaLabel}
        </a>
      </div>
    </article>
  );
}

export { interiorItems };
