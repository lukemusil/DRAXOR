import { Instagram } from "lucide-react";
import {
  INSTAGRAM_GRID_SLOTS,
  instagramDateLabel,
  instagramFeed,
  instagramProfileUrl,
  instagramShortCaption,
} from "../data/instagramFeed";
import { images } from "../image-manifest";
import { ResponsiveImage } from "./ResponsiveImage";

const tileClass =
  "group relative block aspect-[4/5] overflow-hidden border border-[#221c16] bg-[#0c0c0c] hover:border-[#c59b6d]/50";

export function InstagramGrid() {
  const posts = instagramFeed.slice(0, INSTAGRAM_GRID_SLOTS);
  const showCta = posts.length < INSTAGRAM_GRID_SLOTS;

  return (
    <section className="border-t border-white/8 bg-black py-14 text-[#f5f2ed] md:py-16" id="instagram">
      <span id="galerie" className="sr-only">
        Galerie
      </span>
      <div className="container mx-auto px-6">
        <div className="mb-10 flex flex-col gap-4 border-b border-[#221c16] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d8a876]">
              Instagram / @draxor.cz
            </p>
            <h2 className="font-headline text-4xl font-bold uppercase tracking-tight text-[#fbf8f5] md:text-5xl">
              Stavby z terénu
            </h2>
          </div>
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit border-b border-[#d8a876] pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d8a876] hover:text-[#f5eee6]"
          >
            Sledovat @draxor.cz →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {posts.map((item) => (
            <a
              key={item.id}
              href={item.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className={tileClass}
            >
              <ResponsiveImage
                image={images[item.imageKey]}
                alt={item.alt}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-full w-full object-cover"
              />
              <div className="gallery-caption absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/35 to-transparent p-4 transition-opacity md:p-5">
                <span className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-[#d8a876]">
                  {instagramDateLabel(item.publishedAt)}
                </span>
                <span className="text-sm font-medium leading-snug text-[#f5f2ed]">{instagramShortCaption(item)}</span>
              </div>
            </a>
          ))}

          {showCta && (
            <a
              href={instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${tileClass} flex flex-col justify-between bg-[#0c0c0c] p-3 sm:p-5 md:p-7`}
            >
              <div className="flex items-center gap-2 text-[#d8a876]">
                <Instagram size={16} />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.2em]">
                  @draxor.cz
                </span>
              </div>
              <div>
                <p className="font-headline text-base font-bold uppercase leading-tight tracking-tight text-[#fbf8f5] sm:text-2xl md:text-3xl">
                  Sledujte aktuální stavby z terénu
                </p>
                <p className="mt-3 whitespace-nowrap border-b border-[#d8a876] pb-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#d8a876] sm:mt-6 sm:text-[11px] sm:tracking-[0.18em]">
                  Otevřít Instagram →
                </p>
              </div>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
