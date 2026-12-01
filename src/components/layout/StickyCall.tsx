import { PhoneIcon } from "@/components/ui/Button";
import { site } from "@/config/site";

/**
 * Click-to-call that stays on screen (client, 1 Dec call). Phones only (below md):
 * from md up the number is already in the header.
 */
export function StickyCall() {
  return (
    <a
      href={site.phone.href}
      aria-label={`Call ${site.phone.display}`}
      data-track="sticky-call"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[90] inline-flex h-14 items-center gap-2.5 rounded-full bg-orange pr-5 pl-4 text-white shadow-[0_12px_30px_-10px_rgb(29_7_40/0.7)] ring-1 ring-white/20 transition-colors hover:bg-purple md:hidden print:hidden"
    >
      <PhoneIcon className="size-5" />
      <span className="label tabular !text-[0.78rem] !tracking-[0.1em] whitespace-nowrap">Call {site.phone.display}</span>
    </a>
  );
}
