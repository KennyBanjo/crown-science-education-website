import Image from "next/image";
import { editorialImages } from "@/lib/editorial-images";
import { courseImage, getCourse } from "@/lib/workbooks";

export function WorkbookDisplay() {
  const photo = editorialImages.workbooks;
  return (
    <div className="relative aspect-[3/2] overflow-hidden bg-[#dce7e1] [container-type:inline-size]">
      {photo.src ? (
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 44vw, 90vw" className="object-cover" />
      ) : (
        <div role="img" aria-label="Illustration of the Crown Biology and Chemistry workbooks">
          {["edexcel-gcse-chemistry", "aqa-gcse-biology"].map((slug, index) => {
            const cover = courseImage(slug);
            const course = getCourse(slug);
            if (!course || !cover) return null;
            return (
              <div key={slug} aria-hidden="true"
                className={`absolute aspect-[1/1.414] w-[37%] bg-white shadow-[1px_2px_0_#cac9bd,2px_3px_0_#fff,5px_10px_18px_#1e302d42] ${index ? "left-[15%] top-[11%] -rotate-[8deg]" : "right-[14%] top-[9%] rotate-[8deg]"}`}>
                <Image src={cover} alt="" width={1600} height={820} sizes="(min-width: 1024px) 20vw, 37vw" />
                <div className="px-[7%] py-[6%] text-[1.45cqw] text-black">
                  Topic {course.topics[0].number}
                  <p className="mt-[4%] border-t border-black pt-[5%] font-display text-[2.7cqw] leading-tight">{course.topics[0].name}</p>
                  <p className="absolute bottom-[5%] w-[86%] border-t border-black pt-[3%]">Exam practice &amp; answers</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
