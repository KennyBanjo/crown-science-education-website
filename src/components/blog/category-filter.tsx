"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { BlogCategory } from "@/types";

const filterClass = "choice-button px-1.5 py-2.5 text-[15px] leading-tight min-[370px]:px-3 min-[370px]:text-base min-[420px]:px-[18px] min-[420px]:text-[17px]";

const categories: BlogCategory[] = [
  "Study Tips & Exam Prep",
  "Science Education",
  "Subject Guides",
];

export function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("category");

  function handleClick(category: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    router.push(params.size ? `/blog?${params}` : "/blog", { scroll: false });
  }

  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter posts">
      <button onClick={() => handleClick(null)} aria-pressed={!active} className={filterClass}>All</button>
      {categories.map((cat) => (
        <button key={cat} onClick={() => handleClick(cat)} aria-pressed={active === cat} className={filterClass}>
          {cat}
        </button>
      ))}
    </div>
  );
}
