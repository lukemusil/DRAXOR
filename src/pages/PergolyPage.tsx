import { InquiryForm } from "../components/InquiryForm";
import { pageHref } from "../site.config";

export function PergolyPage() {
  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container mx-auto max-w-3xl px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Pergoly</p>
          <h1 className="mb-6 font-headline text-4xl font-bold tracking-tight text-[#fbf8f5] md:text-5xl">
            Pergoly na míru v Brně a okolí
          </h1>
          <p className="text-base font-light leading-relaxed text-[#d6cec3]">
            Navrhujeme a stavíme pergoly na míru k domu, chatě i do zahrady v Brně a v Jihomoravském kraji.
            Rozměr, umístění i napojení na terasu řešíme podle místa.
          </p>

          <h2 className="mt-12 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
            Jakou pergolu postavíme
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-[#d6cec3]">
            Stavíme dřevěné pergoly i hliníkové{" "}
            <a href={pageHref("/bioklimaticke-pergoly")} className="text-[#d8a876] underline underline-offset-4">
              bioklimatické pergoly
            </a>{" "}
            s natáčecími lamelami. Nosnou část může tvořit také{" "}
            <a href="/?typ=Kovové konstrukce na pergoly#poptavka" className="text-[#d8a876] underline underline-offset-4">
              kovová konstrukce na pergoly
            </a>
            . Materiál a provedení volíme podle místa a podle toho, jak má pergola sloužit.
          </p>

          <h2 className="mt-12 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
            Pergola k domu, k chatě nebo samostatně v zahradě
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-[#d6cec3]">
            Pergola může stát u domu, u chaty, nebo samostatně v zahradě. Rozměry a umístění navrhneme podle
            pozemku a podle toho, odkud chcete mít stín a kam má vést posezení.
          </p>

          <h2 className="mt-12 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
            Pergola s terasou
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-[#d6cec3]">
            Pokud k pergole patří i terasa, navrhneme obě části společně. Více o dřevěných a WPC terasách je na
            stránce{" "}
            <a href={pageHref("/terasy")} className="text-[#d8a876] underline underline-offset-4">
              terasy na míru
            </a>
            .
          </p>

          <h2 className="mt-12 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
            Časté otázky
          </h2>
          <div className="mt-6 space-y-6">
            <section>
              <h3 className="mb-2 text-lg font-bold text-[#fbf8f5]">Kam pergolu umístit?</h3>
              <p className="text-sm font-light leading-relaxed text-[#d6cec3]">
                K domu, k chatě, k terase, nebo samostatně v zahradě. Umístění volíme podle slunce, provozu a
                pozemku.
              </p>
            </section>
            <section>
              <h3 className="mb-2 text-lg font-bold text-[#fbf8f5]">Dřevo, hliník, nebo kovová konstrukce?</h3>
              <p className="text-sm font-light leading-relaxed text-[#d6cec3]">
                Dřevěná pergola, hliníková bioklimatická pergola i kovová konstrukce mají jiné provedení.
                Porovnáme je podle místa a podle toho, jak má pergola sloužit.
              </p>
            </section>
            <section>
              <h3 className="mb-2 text-lg font-bold text-[#fbf8f5]">Co poslat do poptávky?</h3>
              <p className="text-sm font-light leading-relaxed text-[#d6cec3]">
                Přibližný rozměr, obec, fotku místa a zda má pergola navazovat na terasu nebo na dům.
              </p>
            </section>
          </div>

          <h2 className="mt-12 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
            Související služby
          </h2>
          <ul className="mt-5 space-y-3 text-base font-light text-[#d6cec3]">
            <li>
              <a href={pageHref("/bioklimaticke-pergoly")} className="text-[#d8a876] underline underline-offset-4">
                Bioklimatické pergoly
              </a>
            </li>
            <li>
              <a href={pageHref("/terasy")} className="text-[#d8a876] underline underline-offset-4">
                Terasy na míru
              </a>
            </li>
            <li>
              <a href={pageHref("/altany")} className="text-[#d8a876] underline underline-offset-4">
                Dřevěné altány
              </a>
            </li>
          </ul>

          <p className="mt-10">
            <a
              href="/#poptavka"
              className="inline-flex items-center justify-center bg-[#c59b6d] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
            >
              Nezávazná poptávka
            </a>
          </p>
        </div>
      </article>
      <InquiryForm
        preferredType="Pergoly"
        heading="Poptat pergolu"
        lead="Napište rozměr, umístění a přiložte popis místa. Cena na zakázku."
      />
    </>
  );
}
