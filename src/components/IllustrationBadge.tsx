import { illustrationBadge } from "../content/assortment";

export function IllustrationBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`border border-[#c59b6d]/30 bg-black/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#ecd7be] ${className}`}
    >
      {illustrationBadge}
    </span>
  );
}
