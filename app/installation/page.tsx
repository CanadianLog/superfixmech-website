import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { company, installationPages } from "@/lib/site-data";

const summaryByInstallation: Record<string, string> = {
  "washer-installation":
    "Proper hookup, levelling, and leak testing so your new washer runs quietly and drains correctly from day one.",
  "dryer-installation":
    "Safe venting, electrical hookup, and load testing for new dryer installs, including dryer-vent checks.",
  "dishwasher-installation":
    "Water line, drain, and electrical hookup for new dishwashers, with a full cycle test before we leave.",
  "range-hood-installation":
    "Mounting, ducting, and electrical connection for new range hoods, including ventilation checks for proper airflow.",
  "otr-microwave-installation":
    "Secure mounting, venting, and electrical hookup for over-the-range microwaves, matched to your cabinet and range clearance.",
};

export const metadata: Metadata = {
  title: "Appliance Installation Ottawa | SuperFix Mechanical",
  description:
    "Professional appliance installation in Ottawa for washers, dryers, dishwashers, range hoods, and OTR microwaves. An experienced technician, with same-day appointments often available.",
};

export default function InstallationPage() {
  return (
    <main>
      <PageHero
        title="Appliance Installation Services"
        subtitle="Browse our installation categories and choose the appliance install you need."
      />
      <Section className="pb-0 md:pb-0">
        <Link
          href="/dishwasher-microwave-installation"
          className="mx-auto flex max-w-5xl flex-col items-start gap-3 rounded-2xl border border-[#d9b557] bg-[#f4c542] p-6 text-[#2f2512] transition hover:bg-[#e9b82f] md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em]">Flat-rate install</p>
            <p className="mt-1 text-2xl font-extrabold">
              Dishwasher or OTR microwave: ${company.installPrice} flat
            </p>
            <p className="mt-1 text-sm text-[#5f4714]">
              Old unit out, new one in and tested
              {company.installHaulAwayIncluded ? ", with haul-away included" : ""}.
            </p>
          </div>
          <span className="rounded-full bg-[#2f2512] px-5 py-2.5 text-sm font-bold text-white">
            See what&apos;s included →
          </span>
        </Link>
      </Section>
      <Section>
        <div className="text-center">
          <Badge>Installation Catalog</Badge>
          <h2 className="mt-4 text-3xl font-extrabold text-[#3b2b0f] md:text-4xl">
            Find Your Appliance Type
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {installationPages.map((installation) => (
            <Card key={installation.slug} className="overflow-hidden p-0">
              <Image
                src={`/service-photos/${installation.slug}.jpg`}
                alt={installation.name}
                width={1125}
                height={2000}
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#5f4714]">{installation.name}</h3>
                <p className="mt-2 text-sm leading-7 text-[#7e6b45]">
                  {summaryByInstallation[installation.slug]}
                </p>
                <Link
                  href={`/installation/${installation.slug}`}
                  className="mt-4 inline-block text-sm font-semibold text-[#7a5d1f] hover:underline"
                >
                  Open installation page
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand />
    </main>
  );
}
