const steps = [
  {
    title: "Konzultace",
    text: "Probereme pozemek, účel stavby a vaše představy. Stačí nezávazný hovor nebo schůzka.",
  },
  {
    title: "Návrh a nabídka",
    text: "Připravíme návrh řešení a nezávaznou nabídku. Termíny upřesníme v nabídce.",
  },
  {
    title: "Výroba",
    text: "Po odsouhlasení vyrábíme konstrukci a prvky s důrazem na přesnost a zvolený materiál.",
  },
  {
    title: "Montáž",
    text: "Stavbu složíme na místě a navážeme na připravené základy podle domluveného rozsahu.",
  },
  {
    title: "Předání",
    text: "Hotovou práci spolu projdeme, předáme podklady a domluvíme, co bude dál.",
  },
];

export const processSeo = {
  title: "Jak probíhá stavba na zakázku | DRAXOR",
  description:
    "Od konzultace přes návrh, výrobu a montáž až po předání. Přečtěte si, jak u DRAXOR probíhá stavba dřevěné chaty, terasy nebo pergoly.",
  h1: "Jak probíhá stavba na zakázku u DRAXOR",
} as const;

export function ProcessPage() {
  return (
    <article className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Od první schůzky po předání</p>
        <h1 className="mb-6 font-headline text-4xl font-bold tracking-tight text-[#fbf8f5] md:text-5xl">{processSeo.h1}</h1>
        <p className="mb-10 max-w-3xl text-base font-light leading-relaxed text-[#d6cec3]">
          Každá zakázka je jiná. Postup zůstává stejný: nejdřív si vše ujasníme, pak teprve stavíme.
        </p>
        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col border border-[#221c16] bg-[#0c0c0c] p-6">
              <span className="mb-4 flex h-10 w-10 items-center justify-center bg-[#c59b6d] text-sm font-bold text-[#120e0b]">
                {index + 1}
              </span>
              <h2 className="mb-2 font-headline text-lg font-bold tracking-tight text-[#fbf8f5]">{step.title}</h2>
              <p className="text-sm font-light leading-relaxed text-[#d6cec3]">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10">
          <a href="/#poptavka" className="text-[#d8a876] underline underline-offset-4 hover:text-[#f5eee6]">
            Nezávazná poptávka →
          </a>
        </p>
      </div>
    </article>
  );
}
