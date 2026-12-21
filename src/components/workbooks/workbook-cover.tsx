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

/** Match the 1600 × 820 title band on Crown's supplied covers. */
export function WorkbookCover({ course, className, sizes = "(max-width: 768px) 100vw, 40vw", priority }: WorkbookCoverProps) {
  const image = courseImage(course.slug);
  const level = course.qualification.startsWith("International") ? "IGCSE" : "GCSE";
  const subject = course.qualification.replace(/^(International )?GCSE /, "");
  const singleSubject = new Set(course.topics.map((t) => t.subject)).size === 1;

  return (
    <div className={cn("relative isolate aspect-[80/41] overflow-hidden bg-ink text-cream", className)}>
      {image ? (
        <Image src={image} alt={`${course.name} Crown Topic Workbooks cover`} fill
          sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div role="img" aria-label={`${course.name} · ${course.specCode} · ${course.tier} · ${course.topics.length} topic workbooks`}>
          <Image src="/images/crown-logo.png" alt="" width={1660} height={1000}
            sizes="100px" className="absolute left-[6.5%] top-[6%] w-[23%] brightness-0 invert" />
          <CrownMark className="absolute -bottom-[17%] -right-[2%] w-[42%] rotate-12 text-cream/10"
            strokeWidth={5} dotRadius={4.5} />
          <svg aria-hidden="true" viewBox="0 0 800 410" className="absolute inset-0 size-full fill-current font-sans">
            <text x="56" y="158" className="fill-marigold font-semibold uppercase" fontSize="17" letterSpacing="2">
              {course.examBoard} · {course.specCode}
              {course.tier !== "Foundation & Higher" && ` · ${course.tier}`}
            </text>
            <text x="54" y="214" className="font-display" fontSize="44">
              {level}
              <tspan x="54" dy="52" fontSize={subject.length > 20 ? 36 : 44}>{subject}</tspan>
            </text>
            <path d="M56 288h156" className="stroke-marigold" strokeWidth="3" />
            <text x="56" y="326" fontSize="23">Crown Topic Workbooks</text>
            <text x="56" y="369" className="fill-marigold font-semibold" fontSize="21">
              {course.topics.length} topic workbooks{singleSubject && ` · ${topicRange(course)}`}
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}
