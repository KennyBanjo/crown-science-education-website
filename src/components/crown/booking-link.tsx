import Link from "next/link";
import { Arrow } from "./arrow";

export function BookingLink() {
  return (
    <Link href="/consultation" className="inline-flex min-h-[52px] items-center gap-2 rounded-[3px] bg-ink px-3 text-[15px] font-medium text-white transition-colors hover:bg-ink-soft active:scale-[0.98] sm:gap-6 sm:px-5 sm:text-base">
      Book a free 25-minute call <Arrow className="text-marigold" />
    </Link>
  );
}

export function Availability() {
  return <p className="mt-3 text-sm text-ink-muted">Next places open at February half term 2027.</p>;
}
