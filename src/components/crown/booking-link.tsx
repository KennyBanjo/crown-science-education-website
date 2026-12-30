import type { ReactNode } from "react";
import { SectionLink } from "@/components/layout/section-link";
import { cn } from "@/lib/utils";
import { CrownMark } from "./crown-mark";

export function PrimaryLink({ href, children, compact = false }: { href: string; children: ReactNode; compact?: boolean }) {
  return (
    <SectionLink href={href} className={cn(
      "group inline-flex min-h-11 max-w-full items-center justify-center gap-3 rounded-lg bg-black text-center font-semibold text-white transition-colors hover:bg-ink-soft active:scale-[0.98]",
      compact ? "min-h-[52px] px-4" : "min-h-14 px-4 py-3 text-lg sm:px-6 lg:min-h-[62px] lg:text-[19px]"
    )}>
      {children}
      <CrownMark className="w-7 motion-safe:transition-transform motion-safe:group-hover:-rotate-6" />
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
