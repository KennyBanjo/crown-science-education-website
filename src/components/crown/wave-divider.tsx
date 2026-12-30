import { cn } from "@/lib/utils";

export function WaveDivider({ mirrored = false, white = false }: { mirrored?: boolean; white?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 88" preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 -bottom-px h-14 w-full md:h-[88px]", white ? "fill-white" : "fill-banner")}>
      <path opacity=".28" d={mirrored
        ? "M0 34C250 6 470 20 730 40C990 60 1210 46 1440 20V90H0Z"
        : "M0 20C260 62 440 50 700 30C970 8 1200 50 1440 34V90H0Z"} />
      <path d={mirrored
        ? "M0 46C260 18 460 30 720 50C980 70 1200 58 1440 32V90H0Z"
        : "M0 34C240 74 430 62 690 40C960 16 1190 62 1440 44V90H0Z"} />
    </svg>
  );
}
