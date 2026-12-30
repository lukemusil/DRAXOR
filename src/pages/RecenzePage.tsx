const GOOGLE_REVIEW_URL = "";
const SEZNAM_REVIEW_URL = "https://www.firmy.cz/detail/14105998-draxor-ujezd-u-brna.html";

export const recenzeSeo = {
  title: "Děkujeme, že jste si vybrali DRAXOR | DRAXOR",
  description: "Budeme rádi za vaše hodnocení.",
  h1: "Děkujeme, že jste si vybrali DRAXOR",
} as const;

const reviewButtonClass =
  "flex w-full items-center justify-center rounded-md bg-[#c59b6d] px-6 py-5 text-center text-sm font-bold uppercase tracking-[0.16em] text-[#120e0b] transition-colors hover:bg-[#d8a876] sm:text-base";

export function RecenzePage() {
  const googleUrl = GOOGLE_REVIEW_URL.trim();

  return (
    <section className="flex min-h-[70vh] items-center px-6 pb-24 pt-32">
      <div className="container mx-auto max-w-xl text-center">
        <h1 className="mb-4 font-headline text-3xl font-bold uppercase tracking-tight text-[#fbf8f5] sm:text-4xl md:text-5xl">
          {recenzeSeo.h1}
        </h1>
        <p className="mb-10 text-base font-light leading-relaxed text-[#b8aea2] md:text-lg">
          Budeme rádi za vaše hodnocení.
        </p>
        <div className="flex flex-col gap-4">
          {googleUrl ? (
            <a href={googleUrl} target="_blank" rel="noopener" className={reviewButtonClass}>
              Ohodnotit na Googlu
            </a>
          ) : null}
          <a href={SEZNAM_REVIEW_URL} target="_blank" rel="noopener" className={reviewButtonClass}>
            Ohodnotit na Seznamu
          </a>
        </div>
      </div>
    </section>
  );
}
