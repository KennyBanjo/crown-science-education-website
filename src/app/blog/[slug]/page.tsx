import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { editorialImages } from "@/lib/editorial-images";
import { SectionLink } from "@/components/layout/section-link";
import { WaveDivider } from "@/components/crown/wave-divider";
import { ArrowLeft } from "lucide-react";
import { BookingLink } from "@/components/crown/booking-link";
import { BlogCard, PostDetails } from "@/components/blog/blog-card";
import { compilePost } from "./compile-post";
import styles from "../blog.module.css";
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

  const { content, headings } = await compilePost(post.content);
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

      <article>
        <header className="relative bg-banner">
          <div className={`${styles.wrap} page-intro relative z-10 items-end gap-x-8 pb-16 min-[761px]:flex lg:gap-x-16`}>
            <div className="min-w-0 flex-[1.7_1_340px] pb-3 pt-8 min-[761px]:pb-14 min-[761px]:pt-10">
              <Link href="/blog" className="group inline-flex items-center gap-2.5 py-2.5 text-[17px] underline underline-offset-[5px]">
                <ArrowLeft aria-hidden="true" className="size-[18px] motion-safe:transition-transform motion-safe:group-hover:-translate-x-1" />
                Back to blog
              </Link>
              <div className="mt-7"><PostDetails post={post} /></div>
              <h1 className="mt-3 text-[clamp(32px,10vw,36px)] min-[761px]:text-[clamp(36px,4.2vw,60px)] leading-[1.12] tracking-[-.025em]">{post.title}</h1>
              <p className="mt-[22px] max-w-[600px] text-[21px] leading-normal">{post.description}</p>
            </div>
            <div className="-mb-[104px] mt-3 min-w-0 flex-[1_1_300px] min-[761px]:mt-10">
              <Image src={post.image} alt="" width={480} height={300} priority className={styles.paper} />
            </div>
          </div>
          <WaveDivider white />
        </header>

        <div className={`${styles.wrap} flex items-start gap-9 lg:gap-[72px] pb-[88px] pt-[108px] min-[761px]:pt-28`}>
          {headings.length > 0 && (
            <nav className={styles.contents} aria-label="In this article">
              {headings.map(({ id, title }) => (
                <SectionLink key={id} href={`#${id}`}>{title}</SectionLink>
              ))}
            </nav>
          )}
          <div className={styles.body}>{content}</div>
        </div>
      </article>

      <section className="bg-marigold">
        <div className={`${styles.wrap} flex flex-wrap items-center gap-x-14 gap-y-7 py-16`}>
          <Image src={editorialImages.portrait} alt="" width={132} height={132}
            className="size-[132px] shrink-0 rounded-full object-cover object-[50%_45%]" />
          <h2 className={`${styles.heading} flex-[1_1_260px]`}>Talk to Taiwo</h2>
          <div className="flex-[2_1_320px]">
            <p className="mb-5 max-w-[560px] text-xl leading-normal">Discuss your child’s Science and Maths in a free consultation. If you’d like to continue, the next step is a paid assessment.</p>
            <BookingLink />
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className={`${styles.wrap} space-y-8 pb-6 pt-20`}>
          <h2 className={styles.heading}>Related articles</h2>
          {related.map(p => <BlogCard key={p.slug} post={p} related />)}
        </section>
      )}
    </>
  );
}
