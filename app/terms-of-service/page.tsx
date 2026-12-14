import type { Metadata } from "next";
import { PolicyContent } from "@/components/sections/policy-content";
import { company } from "@/lib/site-data";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Terms of Service | SuperFix Mechanical",
  description:
    "The terms that apply when you use the SuperFix Mechanical website or book appliance repair or installation service.",
};

export default function TermsOfServicePage() {
  return (
    <main>
      <PolicyContent
        title="Terms of Service"
        intro={`Effective Date: December 14, 2026. These terms apply when you use superfixmech.ca or book service with ${company.legalName} ("SuperFix Mechanical", "we", "us"). Our Warranty, Refund, Privacy and SMS policies also apply and are part of these terms. Nothing in these terms limits your rights under Ontario's Consumer Protection Act, 2002 or any other law that protects consumers.`}
        sections={[
          {
            heading: "Booking Requests",
            points: [
              "Sending a booking request through the website does not confirm an appointment. Your appointment is confirmed once we call, text or email you to agree on a time.",
              "Please give accurate contact and address details so we can reach you and arrive at the right place.",
              "If you need to cancel or move an appointment, please let us know as early as possible by phone or text.",
            ],
          },
          {
            heading: "Prices, Quotes and Payment",
            points: [
              `Repairs start with a diagnostic visit. The diagnostic fee is $${company.diagnosticFee} plus tax.`,
              "After diagnosing the problem, we give you a quote. We only start repair work once you approve it, and we won't charge more than the quote without your agreement.",
              `Standard dishwasher, range hood and over-the-range microwave installations are $${company.installPrice} plus tax on existing connections. Extra work, such as new plumbing, wiring or ducting, is quoted before we start.`,
              "Prices on our website can change, but the price we quote you for your job is the price you pay for that work.",
              "Payment is due when the work is complete unless we agree otherwise in writing. Prices are in Canadian dollars, and HST is added where it applies.",
            ],
          },
          {
            heading: "Parts and Appliances",
            points: [
              "Some repairs need parts to be ordered. We'll tell you the expected wait, which depends on the supplier.",
              "We aren't the manufacturer of your appliance. The manufacturer's own warranty is separate from ours, and some manufacturers' warranties may require their authorized service providers.",
              "Our repair warranty is described in our Warranty Policy.",
            ],
          },
          {
            heading: "Safety and Access",
            points: [
              "Please make sure the work area is accessible and safe, and let us know about pets, hazards, or anything unusual before we arrive.",
              "We may decline or stop work that we believe is unsafe, such as gas connections, which must be done by a licensed gas technician.",
            ],
          },
          {
            heading: "Information on This Website",
            points: [
              "Our blog and troubleshooting guides are general information, not professional advice for your specific appliance. Appliances involve electricity, water and sometimes gas. If you try anything yourself, turn off the power first, follow the manufacturer's instructions, and stop and call a professional if you're unsure.",
              "We aren't responsible for damage or injury from repairs you or others carry out based on information on this website.",
              "We try to keep the website accurate and up to date, but it may contain errors, and service availability (such as same-day appointments) is never guaranteed.",
            ],
          },
          {
            heading: "Trademarks and Content",
            points: [
              "Brand names and logos shown on this website belong to their owners and are used only to identify the brands we service. SuperFix Mechanical is an independent company, not affiliated with, endorsed by, or an authorized service provider of any appliance manufacturer unless we say so.",
              "The text, photos and design of this website belong to SuperFix Mechanical or are used with permission. Please don't copy them without asking.",
              "Customer reviews shown on this website come from Google and HomeStars and are displayed as written by the reviewers.",
            ],
          },
          {
            heading: "Our Responsibility",
            points: [
              "We carry out our work with reasonable care and skill. To the extent the law allows, we are not responsible for indirect losses, such as spoiled food or time off work, unless they were caused by our negligence.",
              "Nothing in these terms excludes any responsibility that cannot be excluded by law.",
            ],
          },
          {
            heading: "General",
            points: [
              "These terms are governed by the laws of Ontario and the federal laws of Canada that apply there.",
              "We may update these terms from time to time. The version on this page when you book applies to your job.",
            ],
          },
          {
            heading: "Contact Us",
            points: [
              `${company.legalName}, ${company.address.streetAddress}, ${company.address.locality}, ${company.address.region}.`,
              `Phone: ${company.phone}. Email: ${company.email}.`,
            ],
          },
        ]}
      />
    </main>
  );
}
