import type { Metadata } from "next";
import { BookingLink } from "@/components/crown/booking-link";
import { crown } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us | Crown Science Education",
  description: "Get in touch with Crown Science Education about GCSE and IGCSE Science and Maths tuition. Call us or send an email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="page-container">
      <section className="chapter border-t-0">
        <h1>Contact us</h1>
        <div className="divide-y divide-line text-lg">
          <div className="pb-6">
            <a className="text-link text-xl md:text-2xl" href={crown.phoneHref}>{crown.phone}</a>
            <p>Monday to Friday, 9am to 5pm</p>
          </div>
          <div className="py-6">
            <a className="text-link text-xl md:text-2xl" href={`mailto:${crown.email}`}>{crown.email}</a>
            <p>We aim to reply within 48 hours.</p>
          </div>
          <div className="pt-6">
            <h2 className="font-sans !text-xl font-medium">Office address</h2>
            <address className="mt-3 not-italic">Crown Education Hub Ltd<br />71–75 Shelton Street, Covent Garden<br />London WC2H 9JQ</address>
          </div>
        </div>
      </section>
      <section className="chapter">
        <h2>Talk to Taiwo</h2>
        <div>
          <p className="mb-5 text-lg">All lessons take place live online across the UK. Start with a free call to discuss your child’s Science and Maths, followed by a paid assessment if you decide to continue.</p>
          <BookingLink />
        </div>
      </section>
    </div>
  );
}
