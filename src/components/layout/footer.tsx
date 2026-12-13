import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { crown } from "@/lib/constants";

const footerNavigation = [
  {
    title: "Explore",
    links: [
      { name: "How it works", href: "/#how-it-works" },
      { name: "Programmes", href: "/#programmes" },
      { name: "Courses", href: "/#courses" },
      { name: "About Taiwo", href: "/#about-taiwo" },
      { name: "Reviews", href: "/#reviews" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Book a consultation", href: "/consultation" },
      { name: "Workbooks", href: "/workbooks" },
      { name: "Portal login", href: crown.portalUrl },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Policies",
    links: [
      { name: "Privacy policy", href: "/privacy" },
      { name: "Cookie preferences", href: "/cookie-preferences" },
      { name: "Terms of service", href: "/terms" },
      { name: "Safeguarding", href: "/safeguarding" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-soft text-[#F4EFF2]">
      <div className="page-container space-y-12 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <Link href="/" className="inline-block rounded-xl bg-cream p-3">
              <Image
                src="/images/crown-logo.png"
                alt="Crown Science Education"
                width={1660}
                height={1000}
                className="h-11 w-auto"
              />
            </Link>
            <p className="max-w-sm text-[15px] leading-6 text-ink-faint">
              Specialist Science and Maths tuition for Year 7 to GCSE and IGCSE
              students. All sessions are taught live online, so students can
              join from anywhere in the UK.
            </p>
            <div className="space-y-1.5 text-[15px] leading-6 text-ink-faint">
              <p>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
              <p>
                <a href={crown.phoneHref} className="transition-colors hover:text-marigold">
                  {crown.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${crown.email}`} className="transition-colors hover:text-marigold">
                  {crown.email}
                </a>
              </p>
              <a
                href={crown.instagramUrl}
                className="inline-flex items-center gap-2 transition-colors hover:text-marigold"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Follow us on Instagram
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {footerNavigation.map((column) => (
              <div key={column.title} className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.08em] text-marigold">
                  {column.title}
                </p>
                <ul className="space-y-2.5 text-[15px] leading-6 text-ink-faint">
                  {column.links.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="transition-colors duration-200 hover:text-marigold"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/15 pt-8 text-[13px] leading-[18px] text-ink-faint">
          &copy; {new Date().getFullYear()} Crown Science Education. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
