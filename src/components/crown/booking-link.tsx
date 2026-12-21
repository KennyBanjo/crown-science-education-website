import Link from "next/link";
import { cn } from "@/lib/utils";
import { CrownDots } from "./crown-mark";

export function BookingLink({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/consultation"
      className={cn(
        "group inline-flex shrink-0 items-center justify-center gap-2 rounded-[3px] bg-ink px-3 font-medium text-cream transition-colors hover:bg-ink-soft active:scale-[0.98]",
        compact ? "min-h-11 text-[15px] sm:px-4" : "min-h-[52px] sm:gap-6 sm:px-5"
      )}
    >
      {compact ? "Book a free call" : "Book a free 25-minute call"}
      <CrownDots className="text-marigold" />
    </Link>
  );
}

export function Availability() {
  return (
    <Link
      className="flex min-h-11 flex-wrap items-center justify-center gap-x-3 bg-banner px-3 py-2 text-center text-[15px] text-cream hover:underline focus-visible:-outline-offset-4 focus-visible:outline-cream"
      href="/consultation"
    >
      Next places open at February half term 2027.
      <span className="hidden font-medium underline sm:inline">Join the waiting list</span>
    </Link>
  );
}
