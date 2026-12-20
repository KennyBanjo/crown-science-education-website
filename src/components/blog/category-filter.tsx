"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { BlogCategory } from "@/types";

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
    router.push(`/blog?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="flex flex-wrap gap-x-6 border-y border-ink py-3" role="group" aria-label="Filter posts">
      <button onClick={() => handleClick(null)} aria-pressed={!active} className="filter-link">All</button>
      {categories.map((cat) => (
        <button key={cat} onClick={() => handleClick(cat)} aria-pressed={active === cat} className="filter-link">
          {cat}
        </button>
      ))}
    </div>
  );
}
