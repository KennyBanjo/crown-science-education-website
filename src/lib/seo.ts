import type { Metadata } from "next";
import { crown } from "@/lib/constants";

export const SITE_NAME = "Crown Science Education";
const SOCIAL_IMAGE = "/opengraph-image";
const SOCIAL_IMAGE_ALT = "Crown Science Education: GCSE and IGCSE Science and Maths tuition, live online";

interface PageMetadataInput {
  title: string;
  description: string;
  /** Path from the site root, e.g. "/consultation". */
  path: string;
  type?: "website" | "article";
}

/**
 * Title, description, canonical URL and social cards for one page.
 * Every page shares the card drawn by `src/app/opengraph-image.tsx`.
 */
export function pageMetadata({ title, description, path, type = "website" }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_GB",
      type,
      images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: SOCIAL_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}

/** Structured data describing Crown as a business, for the homepage. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${crown.siteUrl}/#organization`,
  name: SITE_NAME,
  url: crown.siteUrl,
  logo: `${crown.siteUrl}/images/crown-logo.png`,
  image: `${crown.siteUrl}/opengraph-image`,
  description:
    "Online Science and Maths for Years 7 to 11, including independent study, one-to-one tuition and live exam masterclasses.",
  email: crown.email,
  telephone: crown.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "71-75 Shelton Street, Covent Garden",
    addressLocality: "London",
    postalCode: "WC2H 9JQ",
    addressCountry: "GB",
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
};

/** Renders a JSON-LD script tag. `<` is escaped so content can't close the tag early. */
export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
