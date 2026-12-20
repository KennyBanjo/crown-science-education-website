import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { BookingLink } from "@/components/crown/booking-link";
import { BlogCard } from "@/components/blog/blog-card";
import { mdxComponents } from "@/components/blog/mdx-components";
import { getAllSlugs, getPostBySlug, getAllPosts } from "@/lib/blog";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  // Post images are SVG, which social sites don't show, so shares use the site card image.
  const base = pageMetadata({
    title: `${post.title} | Crown Science Education`,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
  });
  return { ...base, openGraph: { ...base.openGraph, type: "article", publishedTime: post.date } };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "Crown Science Education",
    },
    publisher: {
      "@type": "Organization",
      name: "Crown Science Education",
      url: "https://www.crowneducation.co.uk",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="min-h-screen bg-background">
        {/* Hero */}
        <section className="border-b border-line">
          <div className="page-container max-w-3xl py-12 md:py-16">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-1.5 text-[15px] text-ink-muted hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to blog
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-[15px] text-ink-muted">
              <span className="font-semibold text-ink">
                {post.category}
              </span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <span aria-hidden="true">&middot;</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="mt-4 max-w-3xl">{post.title}</h1>
            <p className="lead mt-4 max-w-2xl">{post.description}</p>
          </div>
        </section>

        {/* Content */}
        <section className="section">
          <div className="page-container">
            <div className="prose prose-lg prose-crown mx-auto max-w-3xl">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </div>
          </div>
        </section>

        <section className="page-container chapter items-center">
          <h2>Talk to Taiwo</h2>
          <div>
            <p className="mb-5 text-lg">Discuss your child’s Science and Maths in a free consultation. If you’d like to continue, the next step is a paid assessment.</p>
            <BookingLink />
          </div>
        </section>
        {related.length > 0 && (
          <section className="page-container border-t border-ink py-12">
            <h2>Related articles</h2>
            <div className="divide-y divide-line">
              {related.map((p) => <BlogCard key={p.slug} post={p} />)}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
