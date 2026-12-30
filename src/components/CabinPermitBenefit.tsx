import { cabinPermitBenefit, cabinPermitNoteId } from "../content/assortment";

export function CabinPermitBenefit({ className = "" }: { className?: string }) {
  return (
    <p
      className={`max-w-3xl border border-[#c59b6d]/60 bg-[#1a140e] px-4 py-3 text-sm font-medium leading-relaxed text-[#f5eee6] ${className}`}
    >
      {cabinPermitBenefit}{" "}
      <a
        href={`#${cabinPermitNoteId}`}
        className="whitespace-nowrap text-xs font-bold uppercase tracking-wider text-[#d8a876] underline underline-offset-4 hover:text-[#f5eee6]"
        onClick={(event) => {
          const note = document.getElementById(cabinPermitNoteId);
          if (!(note instanceof HTMLDetailsElement)) return;
          event.preventDefault();
          note.open = true;
          note.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", `#${cabinPermitNoteId}`);
        }}
      >
        Podmínky
      </a>
    </p>
  );
}
