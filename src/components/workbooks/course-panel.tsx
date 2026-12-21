import { CrownMark } from "@/components/crown/crown-mark";
import { cn } from "@/lib/utils";

export type PanelTone = "teal" | "mist" | "butter" | "ink";

/** Tones cycle across a row of course cards, as in the Stitch design. */
export const PANEL_TONES: PanelTone[] = ["teal", "mist", "butter", "ink"];

const tones: Record<PanelTone, { box: string; eyebrow: string; label: string; title: string; crown: string }> = {
  teal: {
    box: "bg-logo-teal",
    eyebrow: "text-ink",
    label: "text-ink",
    title: "text-ink",
    crown: "text-marigold",
  },
  mist: {
    box: "border border-ink/15 bg-mist",
    eyebrow: "text-ink",
    label: "text-ink",
    title: "text-ink",
    crown: "text-marigold",
  },
  butter: {
    box: "border border-ink/15 bg-butter",
    eyebrow: "text-ink",
    label: "text-ink",
    title: "text-ink",
    crown: "text-ink",
  },
  ink: {
    box: "bg-ink",
    eyebrow: "text-marigold",
    label: "text-ink-faint",
    title: "text-cream",
    crown: "text-marigold",
  },
};

export interface CoursePanelData {
  eyebrow: string;
  title: string;
  count: string;
}

/** The small coloured "cover" shown on each course card. */
export function CoursePanel({ data, tone, className }: { data: CoursePanelData; tone: PanelTone; className?: string }) {
  const t = tones[tone];
  return (
    <div
      className={cn("relative flex min-h-[192px] flex-col justify-between overflow-hidden rounded-2xl p-5", t.box, className)}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn("text-[13px] font-semibold leading-[18px]", t.eyebrow)}>{data.eyebrow}</span>
        <CrownMark className={cn("h-4 w-5 shrink-0", t.crown)} strokeWidth={4} dotRadius={3.5} />
      </div>
      <div className="space-y-1">
        <p className={cn("text-[11px] font-medium uppercase tracking-wider", t.label)}>Crown Topic Workbooks</p>
        <p className={cn("font-display text-[20px] leading-6", t.title)}>{data.title}</p>
      </div>
      <p className={cn("text-[13px] font-semibold leading-[18px]", t.eyebrow)}>{data.count}</p>
    </div>
  );
}
