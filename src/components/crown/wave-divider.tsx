import { cn } from "@/lib/utils";

interface WaveDividerProps {
  /** "down" leads from cream into the charcoal band below; "up" leads back out of it. */
  direction?: "down" | "up";
  className?: string;
}

/** The soft double wave that opens and closes the charcoal bands. */
export function WaveDivider({ direction = "down", className }: WaveDividerProps) {
  return (
    <div aria-hidden="true" className={cn("bg-cream", className)}>
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        preserveAspectRatio="none"
        className={cn(
          "block h-12 w-full text-ink-soft",
          direction === "up" ? "rotate-180 md:h-16" : "md:h-20"
        )}
      >
        <path d="M0 40C240 95 480 5 720 45C960 85 1200 15 1440 50V90H0V40Z" fill="currentColor" fillOpacity="0.14" />
        <path d="M0 52C260 95 520 12 760 52C1000 92 1240 22 1440 56V90H0V52Z" fill="currentColor" />
      </svg>
    </div>
  );
}
