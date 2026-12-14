import type { Metadata } from "next";
import { PolicyContent } from "@/components/sections/policy-content";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Privacy Policy | SuperFix Mechanical",
  description:
    "How SuperFix Mechanical Inc. collects, uses, and protects your information on our website and through SMS messaging.",
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PolicyContent
        title="Privacy Policy"
        intro="Effective Date: January 1st, 2026. Last updated: December 14, 2026. SuperFix Mechanical Inc. (we, us, our) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect and use information when you use our website, request service, or opt in to receive SMS (text) messages from us related to our appliance repair services across Ottawa."
        sections={[
          {
            heading: "Information We Collect",
            points: [
              "Your phone number.",
              "Your consent to receive SMS messages.",
              "Your name and basic contact details.",
              "Service address (if provided).",
              "Email address (if provided).",
              "Details about your appliance, the problem, and your preferred appointment time.",
              "Records of the work we do, such as quotes, invoices, payments, and photos of the appliance or installation.",
            ],
          },
          {
            heading: "How We Collect Your Information",
            points: [
              "When you contact us directly (phone, website, or in person).",
              "When you request a service or quote.",
              "When you opt in to receive SMS updates.",
              "Through our website or booking systems.",
              "From third-party platforms (for example, referrals or service marketplaces).",
            ],
          },
          {
            heading: "How We Use Information",
            points: [
              "Send appointment confirmations and reminders.",
              "Provide service updates and technician arrival notifications.",
              "Respond to inquiries and support requests.",
              "Send invoices, receipts, and service-related communications.",
              "Operate and improve our services.",
              "Message frequency may vary. Message and data rates may apply.",
              "We do not send spam or unrelated marketing messages.",
            ],
          },
          {
            heading: "Information Collected Through Our Website",
            points: [
              "Booking and contact form submissions (such as your name, phone number, address, and service details) are stored in our own customer management system so we can respond to your request and schedule your service.",
              "If you use the live chat, your messages are handled by our chat provider (Tawk.to).",
              "Our hosting provider (Cloudflare) processes basic technical data, such as IP address and browser type, to deliver and secure the website.",
              "Our home page shows an embedded Google Map and our Google and HomeStars reviews. When these load, Google may receive basic technical data such as your IP address, under Google's own privacy policy.",
            ],
          },
          {
            heading: "Service Providers We Use",
            points: [
              "We only share what each provider needs to do its job, and they may only use it to provide that service to us.",
              "Customer management system: stores your booking requests, appointments, quotes, invoices and service history.",
              "Twilio: sends appointment texts and lets us receive your replies.",
              "Google Workspace: our business email.",
              "Helcim: processes card payments. Your card details are handled by Helcim under its own security standards.",
              "QuickBooks (Intuit): our bookkeeping, including invoices and payments.",
              "Our calendar provider: appointment times and addresses are synced to our scheduling calendar.",
            ],
          },
          {
            heading: "Storage Outside Canada",
            points: [
              "Some of our service providers store or process information on servers outside Canada, including in the United States. While there, your information may be accessible to courts, law enforcement and national security authorities of that country under its laws.",
            ],
          },
          {
            heading: "How Long We Keep Information",
            points: [
              "We keep customer and job records, including invoices, for as long as needed to provide service and honour warranties, and at least as long as tax law requires (generally six years for business records in Canada).",
              "Booking requests that never become a job are deleted or anonymized within 24 months.",
              "You can ask us to delete your information sooner, unless we must keep it by law.",
            ],
          },
          {
            heading: "Cookies and Analytics",
            points: [
              "With your consent, we use Google Analytics to understand how visitors use our website. It uses cookies and collects information such as pages viewed, approximate location, and device type.",
              "Analytics cookies are only set if you click Accept on our cookie banner. You can change your choice at any time using the Cookie Settings link in the website footer.",
              "The website works the same whether you accept or decline analytics cookies.",
              "What we store on your device: your cookie choice (saved in your browser so we don't ask again); Google Analytics cookies such as _ga, which last up to 2 years and are only set after you click Accept; and, if you use the live chat, cookies from our chat provider that keep your conversation open. Our hosting provider may also set a short-lived security cookie to protect the site from bots.",
              "You can also delete or block cookies in your browser settings.",
            ],
          },
          {
            heading: "Opt-Out Instructions",
            points: [
              "You can opt out at any time by replying STOP to any message.",
              "After opting out, you will no longer receive SMS messages unless you opt in again.",
              "For help, reply HELP or contact us below.",
            ],
          },
          {
            heading: "Disclosure of Your Information",
            points: [
              "We may share your information only when necessary with service providers (for example, scheduling or SMS platforms).",
              "We may share your information with technicians or contractors performing services.",
              "We may disclose information to legal authorities if required by law.",
              "We do not sell your personal information.",
              "We do not share your phone number for marketing purposes.",
              "We do not share SMS consent with third parties or affiliates.",
            ],
          },
          {
            heading: "Your Choices and Rights",
            points: [
              "You may request access to, or correction of, the personal information we hold about you.",
              "You may withdraw your consent to SMS messages, analytics cookies, or other uses at any time, subject to legal or contractual limits.",
              "To make a request, email service@superfixmech.ca. We will respond within 30 days.",
              "If you're not satisfied with our response, you can contact the Office of the Privacy Commissioner of Canada.",
            ],
          },
          {
            heading: "Protection of Your Information",
            points: [
              "We take reasonable safeguards to protect your personal information from unauthorized access or disclosure.",
            ],
          },
          {
            heading: "Policy Updates",
            points: [
              "We may update this Privacy Policy periodically. Updates will be posted or communicated where required.",
            ],
          },
          {
            heading: "Contact Us",
            points: [
              "SuperFix Mechanical Inc., 200 Bay Street, Ottawa, ON.",
              "Our owner acts as our Privacy Officer and is responsible for how we handle personal information. Contact them at service@superfixmech.ca.",
              "Text HELP to: 613-366-7009.",
              "Email: service@superfixmech.ca.",
              "Phone: 613-366-7009.",
            ],
          },
        ]}
      />
    </main>
  );
}
