import type { Metadata } from "next";
import { PolicyContent } from "@/components/sections/policy-content";
import { company } from "@/lib/site-data";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Accessibility | SuperFix Mechanical",
  description:
    "SuperFix Mechanical's commitment to accessible service and an accessible website, and how to ask for help or give feedback.",
};

export default function AccessibilityPage() {
  return (
    <main>
      <PolicyContent
        title="Accessibility"
        intro={`${company.legalName} is committed to providing our services in a way that respects the dignity and independence of people with disabilities, in line with the Accessibility for Ontarians with Disabilities Act (AODA).`}
        sections={[
          {
            heading: "Our Website",
            points: [
              "We aim for our website to meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.",
              "The site can be used with a keyboard and screen reader, images have text descriptions, and text is designed to be readable against its background.",
              "Some content comes from other services, such as the embedded map and reviews, and may not fully meet these standards. If anything on the site is hard to use, please tell us.",
            ],
          },
          {
            heading: "Our Service",
            points: [
              "You can book by phone, text, email or the online form, whichever works best for you.",
              "Service animals and support persons are welcome during service visits.",
              "Tell us when you book if you need us to do anything differently during the visit, and we'll do our best to accommodate you.",
            ],
          },
          {
            heading: "Other Formats and Feedback",
            points: [
              "Our policies, quotes and invoices are available in other formats, such as large print or read aloud by phone, on request.",
              `To ask for another format or give feedback, call ${company.phone} or email ${company.email}. We'll respond within 5 business days.`,
            ],
          },
        ]}
      />
    </main>
  );
}
