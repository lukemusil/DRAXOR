import { ResponsiveImage } from "../components/ResponsiveImage";
import { images } from "../image-manifest";

const materials = [
  {
    title: "Severské dřevo a krovy",
    desc: "Borovice, modřín a severský smrk z certifikovaných udržitelných zdrojů. Hodí se pro dřevěné chaty, dřevostavby i nosné tesařské konstrukce.",
    img: images.wood,
  },
  {
    title: "Hliník a kovové střechy",
    desc: "Bioklimatické pergoly, falcované plechové krytiny a nosné ocelové prvky. Dobře odolávají počasí a nepotřebují velkou údržbu.",
    img: images.pergola,
  },
  {
    title: "Kartáčované povrchy",
    desc: "Úprava fasádních palubek a trámů, která zvýrazní kresbu dřeva. Povrch se dokončuje přírodními oleji.",
    img: images.brushed,
  },
];

export const materialsSeo = {
  title: "Dřevo a materiály pro dřevostavby | DRAXOR",
  description:
    "Materiály, které DRAXOR používá pro dřevěné chaty, terasy a pergoly: dřevo, hliník, kovové střechy a povrchové úpravy dřeva.",
  h1: "Materiály pro dřevostavby, terasy a pergoly",
} as const;

export function MaterialsPage() {
  return (
    <article className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Brno a okolí</p>
        <h1 className="mb-6 font-headline text-4xl font-bold tracking-tight text-[#fbf8f5] md:text-5xl">{materialsSeo.h1}</h1>
        <p className="mb-10 max-w-3xl text-base font-light leading-relaxed text-[#d6cec3]">
          Dřevo, hliník a povrchové úpravy vybíráme podle stavby, provozu a údržby. Konkrétní skladbu navrhneme k chatě,
          terase, pergole nebo interiéru.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {materials.map((item) => (
            <article key={item.title} className="border border-[#221c16] bg-[#0c0c0c]">
              <ResponsiveImage
                image={item.img}
                alt={item.title}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="border-t border-[#221c16] p-5">
                <h2 className="mb-3 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">{item.title}</h2>
                <p className="text-sm font-light leading-relaxed text-[#b8aea2]">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10">
          <a href="/#poptavka" className="text-[#d8a876] underline underline-offset-4 hover:text-[#f5eee6]">
            Poptat materiály a provedení →
          </a>
        </p>
      </div>
    </article>
  );
}
