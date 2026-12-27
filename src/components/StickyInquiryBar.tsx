import { Phone } from "lucide-react";
import { siteConfig } from "../site.config";

export function StickyInquiryBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/8 bg-black/78 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="inline-flex items-center justify-center gap-2 border border-[#c59b6d] bg-transparent px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#f5eee6] hover:text-[#d8a876]"
        >
          <Phone size={16} />
          Zavolat
        </a>
        <a
          href="#poptavka"
          className="inline-flex items-center justify-center bg-[#c59b6d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
        >
          Poptat
        </a>
      </div>
    </div>
  );
}
