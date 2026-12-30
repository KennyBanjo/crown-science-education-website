import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { BlogCard } from "@/components/blog/blog-card";
import { CategoryFilter } from "@/components/blog/category-filter";
import { WaveDivider } from "@/components/crown/wave-divider";
import worksheet from "@/images/marked-gcse-physics.jpeg";
import { getAllPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import styles from "./blog.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Blog | Crown Science Education",
  description:
    "Study tips, exam strategies, and science education insights from Crown Science Education. Helping GCSE and secondary students excel in science.",
  path: "/blog",
});

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allPosts = getAllPosts();
  const posts = category ? allPosts.filter(post => post.category === category) : allPosts;

  return (
    <>
      <section aria-labelledby="blog-title" className="relative bg-banner">
        <div className={`${styles.wrap} page-intro relative z-10 items-center gap-x-8 pb-16 min-[761px]:flex lg:gap-x-16`}>
          <div className="min-w-0 flex-[1.1_1_340px] pb-3 pt-8 min-[761px]:pb-16 min-[761px]:pt-[72px]">
            <h1 id="blog-title" className="text-[clamp(38px,5vw,72px)] leading-[1.12] tracking-[-.025em]">
              The Crown Science Blog
            </h1>
            <p className="mt-[22px] max-w-[460px] text-[21px] leading-normal">
              Revision advice, worked examples and ways to study at home.
            </p>
          </div>
          <div className="-mb-[120px] mt-3 min-w-0 flex-[1_1_320px] self-end min-[761px]:mt-14">
            <Image src={worksheet} alt="A GCSE Physics question marked in green pen, with a reminder to divide the distance by two."
              className={styles.paper} sizes="(min-width: 1240px) 543px, (min-width: 761px) 46vw, 94vw" priority />
          </div>
        </div>
        <WaveDivider white />
      </section>

      <div className={`${styles.wrap} pb-[72px] pt-[108px] min-[761px]:pt-[120px]`}>
        <Suspense fallback={null}><CategoryFilter /></Suspense>
        {posts.length === 0 ? (
          <p className="mt-12">No posts found in this category.</p>
        ) : (
          <div key={category} className="panel-enter mt-12 grid gap-12 min-[761px]:grid-cols-2 min-[761px]:gap-y-[72px]">
            {posts.map(post => <BlogCard key={post.slug} post={post} />)}
          </div>
        )}
      </div>
    </>
  );
}
