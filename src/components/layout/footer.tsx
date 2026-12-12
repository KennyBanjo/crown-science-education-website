import Link from "next/link";
import { Instagram } from "lucide-react";
import { crown } from "@/lib/constants";

const footerNavigation = {
  explore: [
    { name: "Teaching method", href: "/#method" },
    { name: "Learning journey", href: "/#journey" },
    { name: "Progress & communication", href: "/#progress" },
    { name: "Tutor", href: "/#tutor" },
    { name: "Testimonials", href: "/#testimonials" },
  ],
  resources: [
    { name: "Book a consultation", href: "/consultation" },
    { name: "Portal login", href: "https://app.togeverapp.com/login?t=family" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  policies: [
    { name: "Privacy policy", href: "/privacy" },
    { name: "Cookie preferences", href: "/cookie-preferences" },
    { name: "Terms of service", href: "/terms" },
    { name: "Safeguarding", href: "/safeguarding" },
  ],
};

export function Footer() {
  return (
    <footer className="section-divider border-border bg-background">
      <div className="page-container section-tight">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
          <div className="space-y-4">
            <p className="font-display text-xl">Crown Science Education</p>
            <p className="text-sm text-muted-foreground">
              Specialist Science and Maths tuition for Year 7 to GCSE and IGCSE
              students. All sessions are taught live online, so students can join
              from anywhere in the UK.
            </p>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>71-75 Shelton Street, Covent Garden</p>
              <p>London, WC2H 9JQ</p>
              <p>
                <a href={crown.phoneHref} className="link-underline hover:text-foreground">
                  {crown.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${crown.email}`} className="link-underline hover:text-foreground">
                  {crown.email}
                </a>
              </p>
            </div>
            <a
              href={crown.instagramUrl}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span className="link-underline">Follow us on Instagram</span>
            </a>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {footerNavigation.explore.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="link-underline hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">Resources</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {footerNavigation.resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="link-underline hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">Policies</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {footerNavigation.policies.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="link-underline hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Crown Science Education. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
