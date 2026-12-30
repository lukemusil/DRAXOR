import { cabinGarageApprovedNote, cabinGaragePermitNote, cabinPermitNoteId } from "../content/assortment";

export function CabinPermitNote() {
  return (
    <details id={cabinPermitNoteId} className="mt-8 max-w-3xl scroll-mt-28 border border-[#221c16] bg-[#0c0c0c]">
      <summary className="cursor-pointer px-5 py-4 text-sm font-bold uppercase tracking-wider text-[#d8a876]">
        Podmínky k chatám a garáži
      </summary>
      <div className="space-y-3 border-t border-[#221c16] px-5 py-4 text-sm font-light leading-relaxed text-[#d6cec3]">
        <p>{cabinGarageApprovedNote}</p>
        <p>{cabinGaragePermitNote}</p>
      </div>
    </details>
  );
}
