import Image from "next/image";
import { CrownMark } from "@/components/crown/crown-mark";
import { courseImage, topicRange, type WorkbookCourse } from "@/lib/workbooks";
import { cn } from "@/lib/utils";

interface WorkbookCoverProps {
  course: WorkbookCourse;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * The course's product image (1600 × 2000). Until an image is supplied,
 * draws a simple cover in the same style from the catalogue data.
 */
export function WorkbookCover({ course, className, sizes = "(max-width: 768px) 100vw, 33vw", priority }: WorkbookCoverProps) {
  const image = courseImage(course.slug);
  const subjects = Array.from(new Set(course.topics.map((t) => t.subject)));
  const multiSubject = subjects.length > 1;

  if (image) {
    return (
      <div className={cn("relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-ink", className)}>
        <Image
          src={image}
          alt={`${course.name} Crown Topic Workbooks cover`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  const title = course.qualification.replace(/^(International GCSE|IGCSE|GCSE)\s+/, "").replace(/:\s*/, " ");
  const level = course.qualification.startsWith("IGCSE") || course.name.includes("IGCSE") ? "IGCSE" : "GCSE";

  return (
    <div
      className={cn(
        "relative isolate flex aspect-[4/5] flex-col overflow-hidden rounded-2xl bg-[#0B0B0C] p-[7%] text-white [container-type:inline-size]",
        className
      )}
      role="img"
      aria-label={`${course.name} Crown Topic Workbooks`}
    >
      <CrownMark
        className="pointer-events-none absolute -right-[12%] top-[22%] -z-10 w-[70%] text-white/[0.07]"
        strokeWidth={5}
        dotRadius={4.5}
      />
      <p className="text-[length:4.2cqw] font-semibold uppercase tracking-[0.14em] text-[#F29A38]">
        {course.examBoard} · {course.specCode}
        {course.tier !== "Foundation & Higher" ? ` · ${course.tier}` : ""}
      </p>
      <p className="mt-[6%] font-display text-[length:9.5cqw] leading-[1.08] [overflow-wrap:anywhere]">
        {level}
        <br />
        {title}
      </p>
      <span className="mt-[6%] block h-[0.8cqw] min-h-[2px] w-[28%] rounded-full bg-[#F29A38]" aria-hidden="true" />
      <p className="mt-[5%] text-[length:5.2cqw] text-white/85">Crown Topic Workbooks</p>
      <span className="mt-auto inline-flex w-fit rounded-[1.2cqw] bg-[#F29A38] px-[3.5cqw] py-[1.8cqw] text-[length:4.6cqw] font-semibold text-[#111]">
        {course.topics.length} topic workbooks
        {multiSubject ? "" : ` · ${topicRange(course)}`}
      </span>
    </div>
  );
}
