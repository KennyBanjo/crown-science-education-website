import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { getAllPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog/blog-card";
import { CategoryFilter } from "@/components/blog/category-filter";
import type { BlogCategory } from "@/types";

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

  const posts = category
    ? allPosts.filter((p) => p.category === (category as BlogCategory))
    : allPosts;

  return (
    <div className="page-container py-12 md:py-16">
      <h1>The Crown Science Blog</h1>
      <p className="lead mb-10 mt-5">Revision advice, worked examples and ways to study at home.</p>
      <Suspense fallback={null}><CategoryFilter /></Suspense>
      {posts.length === 0 ? (
        <p className="mt-12">No posts found in this category.</p>
      ) : (
        <div className="divide-y divide-line">
          {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      )}
    </div>
  );
}
