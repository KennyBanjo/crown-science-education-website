import type { ReactNode } from "react";
import { SectionLink } from "@/components/layout/section-link";
import { cn } from "@/lib/utils";

export function PrimaryLink({ href, children, compact = false }: { href: string; children: ReactNode; compact?: boolean }) {
  return (
    <SectionLink href={href} className={cn(
      "pressable inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-lg bg-black text-center font-semibold text-white hover:bg-ink-soft",
      compact ? "min-h-[52px] px-4" : "min-h-14 px-4 py-3 text-lg sm:px-6 lg:min-h-[62px] lg:text-[19px]"
    )}>
      {children}
    </SectionLink>
  );
}

export function BookingLink() {
  return <PrimaryLink href="/consultation">Book a consultation</PrimaryLink>;
}

export function Availability() {
  return (
    <SectionLink href="/independent-study#offer"
      className="flex min-h-11 flex-wrap items-center justify-center gap-x-3 bg-banner px-3 py-2 text-center text-[15px] text-ink hover:underline focus-visible:-outline-offset-4 sm:text-base">
      <strong>One month free</strong>
      <span className="underline underline-offset-4">Join by Sunday 17 January and pay in full.</span>
    </SectionLink>
  );
}
