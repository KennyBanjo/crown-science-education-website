import { SectionLink } from "@/components/layout/section-link";
import { cn } from "@/lib/utils";
import { CrownDots } from "./crown-mark";

export function BookingLink({ compact = false, gold = false, onConsultation = false }: { compact?: boolean; gold?: boolean; onConsultation?: boolean }) {
  return (
    <SectionLink
      href={onConsultation ? "#book" : "/consultation"}
      className={cn(
        "group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-lg text-center font-semibold transition-colors active:scale-[0.98]",
        gold ? "bg-marigold text-ink hover:bg-butter focus-visible:outline-white" : "bg-ink text-white hover:bg-ink-soft",
        compact ? "px-3 text-[15px] max-[355px]:gap-1 max-[355px]:px-2 lg:min-h-[52px] lg:px-5 lg:text-base" : "min-h-14 px-4 py-3 text-lg sm:px-7 lg:min-h-[62px] lg:text-[19px]"
      )}
    >
      {compact ? "Book a free call" : "Book a free 25-minute call"}
      <CrownDots className={gold ? "text-ink" : "text-marigold"} />
    </SectionLink>
  );
}

export function Availability({ onConsultation = false }: { onConsultation?: boolean }) {
  return (
    <SectionLink
      className="flex min-h-11 flex-wrap items-center justify-center gap-x-3 bg-banner px-3 py-2 text-center text-[15px] text-white hover:underline focus-visible:-outline-offset-4 focus-visible:outline-white sm:text-base"
      href={onConsultation ? "#book" : "/consultation"}
    >
      Next places open at February half term 2027.
      <span className="font-semibold underline underline-offset-4">Join the waiting list</span>
    </SectionLink>
  );
}
