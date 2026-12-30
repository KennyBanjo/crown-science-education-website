import { cn } from "@/lib/utils";

/** The three-point crown from the Crown logo, as a line icon. */
const CROWN_PATH = "M10 38L6 16L22 27L32 10L42 27L58 16L54 38H10Z";
const CROWN_DOTS = [
  { cx: 7, cy: 9 },
  { cx: 32, cy: 4.5 },
  { cx: 57, cy: 9 },
] as const;

interface CrownMarkProps {
  className?: string;
  strokeWidth?: number;
  dotRadius?: number;
}

export function CrownMark({ className, strokeWidth = 3.2, dotRadius = 3.2 }: CrownMarkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
    >
      <path
        d={CROWN_PATH}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {CROWN_DOTS.map((dot) => (
        <circle key={dot.cx} cx={dot.cx} cy={dot.cy} r={dotRadius} fill="currentColor" />
      ))}
    </svg>
  );
}

export function SolidCrown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 68 56" aria-hidden="true" className={cn("shrink-0 fill-current", className)}>
      <path d="M8 21L15 48Q34 43 53 48L60 21L45 33L34 14L23 33Z" />
      <circle cx="6" cy="11" r="5" />
      <circle cx="34" cy="5" r="5" />
      <circle cx="62" cy="11" r="5" />
    </svg>
  );
}

/** Three small dots, like the crown's tips, that lift on hover of a parent `group`. */
export function CrownDots({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center gap-1", className)}>
      <span className="size-[5px] rounded-full bg-current transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
      <span className="size-[7px] -translate-y-0.5 rounded-full bg-current transition-transform delay-75 duration-200 group-hover:-translate-y-1 motion-reduce:transition-none" />
      <span className="size-[5px] rounded-full bg-current transition-transform delay-150 duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
    </span>
  );
}
