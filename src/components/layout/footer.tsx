import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/components/layout/section-link";
import { crown } from "@/lib/constants";

const footerLink = "inline-flex min-h-11 min-w-11 items-center underline decoration-transparent transition-colors hover:decoration-current focus-visible:decoration-current motion-reduce:transition-none";

const footerNavigation = [
  {
    title: "Explore",
    links: [
      { name: "Independent study", href: "/independent-study" },
      { name: "One-to-one", href: "/one-to-one" },
      { name: "Masterclasses", href: "/masterclasses" },
      { name: "Years 7 and 8", href: "/masterclasses#foundations" },
      { name: "Reviews", href: "/#reviews" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Book a consultation", href: "/consultation" },
      { name: "Booklets", href: "/workbooks" },
      { name: "Portal login", href: crown.portalUrl },
      { name: "YouTube", href: crown.youtubeUrl },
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
    <footer className="bg-white text-ink">
      <div className="page-container space-y-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5 md:max-lg:break-words">
            <Link href="/" className="inline-block">
              <Image
                src="/images/crown-logo.png"
                alt="Crown Science Education"
                width={800}
                height={400}
                className="h-20 w-auto"
              />
            </Link>
            <p className="max-w-sm text-base leading-relaxed">
              Online Science and Maths for Years 7 to 11 across the UK, with
              independent study, one-to-one tuition and live exam masterclasses.
            </p>
            <div className="text-base leading-6">
              <p>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
              <p>
                <a href={crown.phoneHref} className={footerLink}>
                  {crown.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${crown.email}`} className={footerLink}>
                  {crown.email}
                </a>
              </p>
              {crown.instagramUrl !== "#" && (
                <a href={crown.instagramUrl} className="text-link">Follow us on Instagram</a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:col-span-7">
            {footerNavigation.map((column) => (
              <div key={column.title} className="space-y-2">
                <p className="text-lg font-bold text-ink">
                  {column.title}
                </p>
                <ul className="text-base leading-6">
                  {column.links.map((item) => (
                    <li key={item.name}>
                      <SectionLink
                        href={item.href}
                        className={footerLink}
                      >
                        {item.name}
                      </SectionLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-line pt-8 text-base leading-6">
          &copy; {new Date().getFullYear()} Crown Science Education. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
