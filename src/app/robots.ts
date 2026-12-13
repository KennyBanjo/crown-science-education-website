import type { MetadataRoute } from "next";
import { crown } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${crown.siteUrl}/sitemap.xml`,
  };
}
