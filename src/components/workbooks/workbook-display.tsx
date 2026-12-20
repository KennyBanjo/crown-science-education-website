import Image from "next/image";
import { editorialImages } from "@/lib/editorial-images";
import { courseImage, getCourse } from "@/lib/workbooks";

export function WorkbookDisplay() {
  const photo = editorialImages.workbooks;
  return (
    <div className="relative aspect-[3/2] overflow-hidden bg-mist [container-type:inline-size]">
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
                className={`absolute aspect-[1/1.414] w-[37%] bg-white shadow-[1px_2px_0_#cac9bd,2px_3px_0_#fff,5px_10px_18px_#1e302d42] ${index ? "left-[11%] top-[12%] -rotate-6" : "right-[10%] top-[9%] rotate-6"}`}>
                <Image src={cover} alt="" width={1600} height={820} sizes="(min-width: 1024px) 20vw, 37vw" />
                <div className="mx-[7%] mt-[9%] border-t border-ink pt-[6%] font-display text-[max(15px,2.7cqw)] leading-tight text-ink [overflow-wrap:anywhere]">
                  {course.topics[0].name}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
