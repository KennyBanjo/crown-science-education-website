import Image from "next/image";
import { editorialImages } from "@/lib/editorial-images";

export function WorkbookDisplay({ priority = false }: { priority?: boolean }) {
  const photo = editorialImages.workbooks;
  return (
    <Image src={photo.src} alt={photo.alt} priority={priority}
      sizes="(min-width: 1410px) 595px, (min-width: 1024px) 43vw, 90vw"
      className="h-auto w-full" />
  );
}
