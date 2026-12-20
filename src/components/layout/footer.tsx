import Image from "next/image";
import Link from "next/link";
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
    <footer className="text-ink">
      <div className="page-container space-y-10 border-t border-ink py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/crown-logo.png"
                alt="Crown Science Education"
                width={1660}
                height={1000}
                className="h-16 w-auto"
              />
            </Link>
            <p className="max-w-sm text-[15px] leading-6 text-ink-muted">
              Specialist Science and Maths tuition for Year 7 to GCSE and IGCSE
              students. All sessions are taught live online, so students can
              join from anywhere in the UK.
            </p>
            <div className="space-y-1.5 text-[15px] leading-6 text-ink-muted">
              <p>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
              <p>
                <a href={crown.phoneHref} className="transition-colors hover:underline">
                  {crown.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${crown.email}`} className="transition-colors hover:underline">
                  {crown.email}
                </a>
              </p>
              {crown.instagramUrl !== "#" && (
                <a href={crown.instagramUrl} className="text-link">Follow us on Instagram</a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {footerNavigation.map((column) => (
              <div key={column.title} className="space-y-3">
                <p className="text-base font-semibold text-ink">
                  {column.title}
                </p>
                <ul className="space-y-2.5 text-[15px] leading-6 text-ink-muted">
                  {column.links.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="transition-colors duration-200 hover:underline"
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

        <div className="border-t border-line pt-8 text-[13px] leading-[18px] text-ink-muted">
          &copy; {new Date().getFullYear()} Crown Science Education. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
