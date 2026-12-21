import { cn } from "@/lib/utils";

/** The three-point crown from the Crown logo, as a line icon. */
export const CROWN_PATH = "M10 38L6 16L22 27L32 10L42 27L58 16L54 38H10Z";
export const CROWN_DOTS = [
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

/** Three small dots, like the crown's tips, that lift on hover of a parent `group`. */
export function CrownDots({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center gap-0.5", className)}>
      <span className="h-1 w-1 rounded-full bg-current opacity-70 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
      <span className="h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-current transition-transform delay-75 duration-200 group-hover:-translate-y-1 motion-reduce:transition-none" />
      <span className="h-1 w-1 rounded-full bg-current opacity-70 transition-transform delay-150 duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
    </span>
  );
}
