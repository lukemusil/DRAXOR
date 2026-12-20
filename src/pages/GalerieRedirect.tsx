import { useEffect } from "react";

export function GalerieRedirect() {
  useEffect(() => {
    window.location.replace("/#instagram");
  }, []);

  return (
    <section className="flex min-h-[70vh] items-center px-6 pb-24 pt-32">
      <div className="container mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Instagram / @draxor.cz</p>
        <h1 className="mb-4 font-headline text-4xl font-bold uppercase tracking-tight text-[#fbf8f5] md:text-5xl">
          Galerie realizací
        </h1>
        <p className="mb-8 font-light text-[#b8aea2]">
          Aktuální stavby z terénu najdete v Instagram sekci na úvodní stránce.
        </p>
        <a
          href="/#instagram"
          className="inline-flex border-b border-[#d8a876] pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#d8a876] hover:text-[#f5eee6]"
        >
          Otevřít Instagram sekci →
        </a>
      </div>
    </section>
  );
}
