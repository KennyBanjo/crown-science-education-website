import Image from "next/image";
import { cn } from "@/lib/utils";

export function CrownMark({ className }: { className?: string }) {
  return (
    <Image src="/images/CSE_Crown_Icon_Gold.svg" width={563} height={355} alt="" unoptimized
      className={cn("h-auto shrink-0", className)} />
  );
}
