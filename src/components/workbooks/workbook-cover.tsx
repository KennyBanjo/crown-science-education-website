import Image from "next/image";
import cover from "@/images/workbook-cover.png";
import { courseImage, topicRange, type WorkbookCourse } from "@/lib/workbooks";
import { cn } from "@/lib/utils";

interface WorkbookCoverProps {
  course: WorkbookCourse;
  className?: string;
  sizes?: string;
  priority?: boolean;
  thumbnail?: boolean;
}

/** Use the common Crown artwork in the catalogue and the full covers where available on course pages. */
export function WorkbookCover({ course, className, sizes = "(max-width: 768px) 100vw, 40vw", priority, thumbnail }: WorkbookCoverProps) {
  const image = !thumbnail && courseImage(course.slug);
  if (image) {
    return (
      <Image src={image} alt={`${course.name} Crown Topic Workbooks cover`} width={1600} height={820}
        sizes={sizes} priority={priority} className={cn("h-auto w-full", className)} />
    );
  }

  const level = course.qualification.startsWith("International") ? "IGCSE" : "GCSE";
  const subject = course.qualification.replace(/^(International )?GCSE /, "");
  const singleSubject = course.topics.every((topic) => topic.subject === course.topics[0].subject);
  const count = `${course.topics.length} topic workbooks`;

  return (
    <div className={cn("relative aspect-[1039/532] overflow-hidden bg-black text-white [container-type:inline-size]", className)}
      role="img" aria-label={`${course.name} · ${course.specCode} · ${course.tier} · ${count}`}>
      <Image src={cover} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
      <span className={cn("absolute left-[6.9cqw] top-[18.4cqw] font-display",
        subject.length > 20 ? "text-[6cqw]" : "text-[8cqw]",
        thumbnail && subject.length <= 14 && "max-md:text-[9.6cqw]",
        "leading-[1.2]")}>
        {level}<br />{subject}
      </span>
      <span className={cn("absolute bottom-[4cqw] left-[6.9cqw] rounded-[.8cqw] bg-marigold px-[2cqw] py-[.9cqw] text-[4cqw] font-semibold leading-[1.3] text-ink",
        thumbnail && "max-md:hidden")}>
        {count}{singleSubject && ` · ${topicRange(course)}`}
      </span>
    </div>
  );
}
