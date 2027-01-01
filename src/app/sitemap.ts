import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { workbookCourses } from "@/lib/workbooks";

const BASE_URL = "https://www.crowneducation.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const workbookEntries: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/workbooks`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...workbookCourses.map((course) => ({
      url: `${BASE_URL}/workbooks/${course.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/independent-study`,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/one-to-one`,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/masterclasses`,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/consultation`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/safeguarding`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [...staticPages, ...workbookEntries, ...blogEntries];
}
