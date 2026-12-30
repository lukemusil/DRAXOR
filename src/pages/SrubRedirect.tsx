import { useEffect } from "react";
import { pageHref } from "../site.config";

const target = pageHref("/chaty");

export function SrubRedirect() {
  useEffect(() => {
    window.location.replace(target);
  }, []);

  return (
    <article className="pt-32 pb-20">
      <div className="container mx-auto max-w-3xl px-6">
        <h1 className="mb-6 font-headline text-4xl font-bold tracking-tight text-[#fbf8f5] md:text-5xl">
          Dřevěné chaty s obkladem
        </h1>
        <p className="text-base font-light leading-relaxed text-[#d6cec3]">
          Tato stránka se přesunula. Pokračujte na{" "}
          <a href={target} className="text-[#d8a876] underline underline-offset-4">
            dřevěné chaty s obkladem
          </a>
          .
        </p>
      </div>
    </article>
  );
}
