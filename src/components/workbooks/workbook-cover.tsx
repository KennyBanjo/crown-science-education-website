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
 * The course's product cover (1600 × 820, the dark band of the workbook
 * cover only; the topic list lives on the page). Until an image is
 * supplied, draws a cover in the same style from the catalogue data.
 */
export function WorkbookCover({ course, className, sizes = "(max-width: 768px) 100vw, 40vw", priority }: WorkbookCoverProps) {
  const image = courseImage(course.slug);
  const subjects = Array.from(new Set(course.topics.map((t) => t.subject)));
  const multiSubject = subjects.length > 1;

  if (image) {
    return (
      <div className={cn("relative aspect-[80/41] overflow-hidden rounded-2xl bg-[#0B0B0C]", className)}>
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
  const level = /^(International GCSE|IGCSE)/.test(course.qualification) ? "IGCSE" : "GCSE";

  return (
    <div
      className={cn(
        "relative isolate flex aspect-[80/41] flex-col justify-center overflow-hidden rounded-2xl bg-[#0B0B0C] px-[7%] text-white [container-type:inline-size]",
        className
      )}
      role="img"
      aria-label={`${course.name} Crown Topic Workbooks cover`}
    >
      <CrownMark
        className="pointer-events-none absolute -bottom-[12%] right-[2%] -z-10 w-[44%] text-white/[0.09]"
        strokeWidth={5}
        dotRadius={4.5}
      />
      <p className="text-[length:2.2cqw] font-semibold uppercase tracking-[0.14em] text-[#F29A38]">
        {course.qualification.replace(/^International GCSE/, "IGCSE").replace(/:.*$/, "")} · {course.examBoard}
        {course.tier !== "Foundation & Higher" ? ` · ${course.tier}` : ""}
      </p>
      <p className="mt-[2.5%] font-display text-[length:5.6cqw] leading-[1.1] [overflow-wrap:anywhere]">
        {level}
        <br />
        {title}
      </p>
      <span className="mt-[2.5%] block h-[0.35cqw] min-h-[2px] w-[19%] rounded-full bg-[#F29A38]" aria-hidden="true" />
      <p className="mt-[2.5%] text-[length:2.8cqw] text-white/90">Crown Topic Workbooks</p>
      <span className="mt-[2.5%] inline-flex w-fit rounded-[0.6cqw] bg-[#F29A38] px-[1.9cqw] py-[0.9cqw] text-[length:2.4cqw] font-semibold text-[#111]">
        {course.topics.length} topic workbooks
        {multiSubject ? "" : ` · ${topicRange(course)}`}
      </span>
    </div>
  );
}
