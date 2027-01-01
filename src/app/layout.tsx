import type { Metadata } from "next";
import localFont from "next/font/local";
import { SectionNavigation } from "@/components/layout/section-link";
import { Header } from "@/components/layout/header";
import { Availability } from "@/components/crown/booking-link";
import { Footer } from "@/components/layout/footer";
import { CookieConsentProvider } from "@/lib/consent/use-cookie-consent";
import { CookieConsentBanner } from "@/components/consent/cookie-consent-banner";
import { GoogleAnalytics } from "@/components/consent/google-analytics";
import { WhatsAppWidget } from "@/components/whatsapp-widget";
import "./globals.css";
import "./motion.css";
import { MotionProvider } from "@/components/motion/motion-kit";

// Kept in the project, because builds failed at random when they fetched these from Google.
const libreBaskerville = localFont({
  src: "./fonts/libre-baskerville.woff2",
  variable: "--font-display",
  weight: "400 700",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const outfit = localFont({
  src: "./fonts/outfit.woff2",
  variable: "--font-sans",
  weight: "300 700",
  display: "swap",
});

const SITE_TITLE = "GCSE & IGCSE Science and Maths Tuition Online | Crown Science Education";
const SITE_DESCRIPTION =
  "Online Science and Maths for Years 7–11. Compare independent study, one-to-one tuition and live exam masterclasses, or order a lesson or booklet.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.crowneducation.co.uk"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords:
    "science tutoring, GCSE science, IGCSE science, Year 7 science, Year 8 science, Year 9 science, GCSE Maths tuition, IGCSE Maths, GCSE Maths tutor online, UK tutors, private tutoring",
  authors: [{ name: "Crown Science Education" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Crown Science Education",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: "/images/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${libreBaskerville.variable}`}
    >
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
        >
          Skip to content
        </a>
        <MotionProvider>
          <CookieConsentProvider>
            <GoogleAnalytics />
            <SectionNavigation>
              <Availability />
              <Header />
              <main id="main-content">{children}</main>
              <Footer />
            </SectionNavigation>
            <CookieConsentBanner />
          </CookieConsentProvider>
        </MotionProvider>
        <WhatsAppWidget />
      </body>
    </html>
  );
}
