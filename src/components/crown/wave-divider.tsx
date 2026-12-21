import { cn } from "@/lib/utils";

/** Straddle the top edge of a charcoal section without moving its anchor. */
export function WaveDivider({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-[clamp(3rem,6vw,5rem)] w-full -translate-y-1/2 text-ink",
        mirrored && "-scale-x-100"
      )}
    >
      {/* End the cream underlay inside the wave to avoid a seam at fractional heights. */}
      <rect width="1440" height="72" className="fill-cream" />
      <path d="M0 40C240 95 480 5 720 45C960 85 1200 15 1440 50V90H0V40Z" fill="currentColor" fillOpacity="0.14" />
      <path d="M0 52C260 95 520 12 760 52C1000 92 1240 22 1440 56V90H0V52Z" fill="currentColor" />
    </svg>
  );
}
