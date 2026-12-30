import Image from "next/image";
import Link from "next/link";
import type { BlogPostMeta } from "@/types";

export function PostDetails({ post }: { post: BlogPostMeta }) {
  return (
    <p className="flex flex-wrap gap-x-3.5 text-base leading-[1.55]">
      <strong className="font-semibold">{post.category}</strong>
      <time dateTime={post.date}>
        {new Date(post.date).toLocaleDateString("en-GB", {
          day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
        })}
      </time>
      <span>{post.readingTime}</span>
    </p>
  );
}

export function BlogCard({ post, related = false }: { post: BlogPostMeta; related?: boolean }) {
  const Heading = related ? "h3" : "h2";
  return (
    <Link href={`/blog/${post.slug}`} className={`group ${related
      ? "grid items-center gap-x-12 gap-y-6 min-[761px]:grid-cols-[5fr_7fr]"
      : "block"}`}>
      <Image src={post.image} width={480} height={300} alt=""
        className="h-auto w-full bg-mist motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1" />
      <div className={related ? undefined : "mt-5"}>
        <PostDetails post={post} />
        <Heading className="mb-2.5 mt-2 text-[clamp(24px,2.1vw,30px)] leading-[1.3] tracking-[-.01em] decoration-marigold decoration-[3px] underline-offset-[6px] group-hover:underline group-focus-visible:underline">
          {post.title}
        </Heading>
        <p className={`text-lg leading-[1.55] ${related ? "max-w-[560px]" : "max-w-[540px]"}`}>{post.description}</p>
      </div>
    </Link>
  );
}
