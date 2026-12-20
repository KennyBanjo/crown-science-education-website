import Link from "next/link";
import { Arrow } from "@/components/crown/arrow";
import type { BlogPostMeta } from "@/types";

export function BlogCard({ post }: { post: BlogPostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group grid items-baseline gap-4 py-8 md:grid-cols-[24%_1fr_auto]">
      <div className="text-sm text-ink-muted">
        <p className="font-medium text-ink">{post.category}</p>
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("en-GB", {
            day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
          })}
        </time>
        <span> · {post.readingTime}</span>
      </div>
      <div className="max-w-2xl">
        <h3 className="leading-snug group-hover:underline group-hover:decoration-1">{post.title}</h3>
        <p className="mt-2 text-ink-muted">{post.description}</p>
      </div>
      <Arrow className="hidden md:block md:text-2xl" />
    </Link>
  );
}
