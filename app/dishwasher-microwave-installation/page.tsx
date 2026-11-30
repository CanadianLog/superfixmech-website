import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { serviceAreaPages } from "@/lib/service-areas";
import { company } from "@/lib/site-data";

const PATH = "/dishwasher-microwave-installation";
const price = `$${company.installPrice}`;
const haulAway = company.installHaulAwayIncluded;

export const metadata: Metadata = {
  title: `Dishwasher & OTR Microwave Installation Ottawa | ${price} Flat | SuperFix Mechanical`,
  description: `Dishwasher and over-the-range microwave installation in Ottawa for ${price} flat plus tax. Old unit out, new one in, connected and tested in one visit${haulAway ? ", with haul-away of the old appliance included" : ""}. Call ${company.phone}.`,
  alternates: { canonical: PATH },
};

const packages = [
  {
    name: "Dishwasher installation",
    image: "/service-photos/dishwasher-installation.jpg",
    imageAlt: "Frigidaire dishwasher being installed by SuperFix Mechanical in an Ottawa kitchen",
    detailHref: "/installation/dishwasher-installation",
    items: [
      "Old dishwasher shut off, disconnected and pulled out",
      "New unit hooked up to your water supply, drain and power",
      "Slid into place, levelled and secured under the counter",
      "Full test cycle, checked for leaks and proper draining",
      ...(haulAway ? ["Old dishwasher hauled away, no extra charge"] : []),
    ],
  },
  {
    name: "Over-the-range microwave installation",
    image: "/service-photos/otr-microwave-installation.jpg",
    imageAlt: "Over-the-range microwave mounted above a range by SuperFix Mechanical",
    detailHref: "/installation/otr-microwave-installation",
    items: [
      "Old microwave taken down safely",
      "Wall plate and top-cabinet mounting set for the new model",
      "Vented outside or set to recirculate, to match your kitchen",
      "Plugged in and tested before we leave",
      ...(haulAway ? ["Old microwave hauled away, no extra charge"] : []),
    ],
  },
];

const steps = [
  {
    title: "Book your install",
    text: `Call ${company.phone} or book online. Tell us the appliance, the brand and your area, and we'll confirm the ${price} price and a time that suits you.`,
  },
  {
    title: "We do the swap",
    text: "We bring the tools, remove the old appliance and install the new one in a single visit, on your existing connections.",
  },
  {
    title: "Tested and tidy",
    text: `We run the appliance to make sure everything works, show you the basics${haulAway ? " and take the old unit with us" : ""}.`,
  },
];

const extras = [
  "A new water shut-off valve or supply line",
  "A new or moved electrical outlet, or hardwiring changes",
  "New ducting, or cutting cabinets to fit a different size",
  "Countertop or cabinet modifications",
];

const faq = [
  {
    question: `Is ${price} the total price?`,
    answer: `${price} is the flat price for a standard dishwasher or over-the-range microwave install, plus HST. It covers removing the old unit${haulAway ? ", hauling it away" : ""} and installing the new one on your existing connections. If your kitchen needs extra work, we tell you the price before we start, so there are no surprises.`,
  },
  {
    question: "What counts as a standard install?",
    answer:
      "Replacing an existing dishwasher or over-the-range microwave in the same spot, using the existing water shut-off, drain, outlet and venting. Most swaps are standard installs.",
  },
  {
    question: "Do you supply the appliance?",
    answer:
      "No. You buy the appliance from the store of your choice and we install it. Book us for the day it's delivered, or any time after.",
  },
  {
    question: "Which brands do you install?",
    answer:
      "All major brands, including Bosch, KitchenAid, Whirlpool, Samsung, LG, GE, Frigidaire and Maytag.",
  },
  {
    question: "Do you install other appliances?",
    answer: `Yes. Range hoods are also ${price} on existing ducting and power, and we install washers and dryers too. Call with the model and we'll confirm the price before we come out.`,
  },
  {
    question: "When are you available?",
    answer: `We're open ${company.hours.label.toLowerCase()}. Call or book online and we'll offer you the earliest time we have.`,
  },
];

export default function DishwasherMicrowaveInstallationPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Installation", path: "/installation" },
          { name: "Dishwasher & Microwave Installation", path: PATH },
        ])}
      />
      <JsonLd
        data={{
          ...serviceSchema({
            name: "Dishwasher and over-the-range microwave installation in Ottawa",
            path: PATH,
            description: metadata.description as string,
            serviceType: "Appliance installation",
          }),
          offers: {
            "@type": "Offer",
            price: String(company.installPrice),
            priceCurrency: "CAD",
            description: "Flat price before tax for a standard install on existing connections",
          },
        }}
      />

      <PageHero
        title={`Dishwasher & Microwave Installation: ${price} Flat`}
        subtitle={`Ottawa and area. Old unit out, new one in, hooked up and tested in one visit${haulAway ? ", with haul-away of your old appliance included" : ""}.`}
        showCta
        ctaLabel="Book Your Install"
      />

      <Section className="py-10 md:py-14">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { big: price, small: "Flat price, plus HST" },
            { big: "1 visit", small: "Old out, new in, tested" },
            haulAway
              ? { big: "Included", small: "Haul-away of your old unit" }
              : { big: "All brands", small: "Bosch, LG, Samsung and more" },
            { big: "7 days", small: company.hours.label },
          ].map((tile) => (
            <div
              key={tile.small}
              className="rounded-2xl border border-[#ead8a4] bg-[#fffdf6] p-5 text-center"
            >
              <p className="text-3xl font-extrabold text-[#3b2b0f]">{tile.big}</p>
              <p className="mt-1 text-sm text-[#7e6b45]">{tile.small}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-7 text-[#5f4714]">
          Got a new dishwasher or over-the-range microwave on the way? We handle the whole swap for
          one flat price: we take out the old appliance, install the new one on your existing
          connections and test it before we leave.
          {haulAway ? " The old unit leaves with us, so there's nothing to drag to the curb." : ""}
        </p>
      </Section>

      <Section className="bg-[#fffdf5]">
        <div className="text-center">
          <Badge>What&apos;s included</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-[#3b2b0f] md:text-4xl">
            One price, the full swap
          </h2>
        </div>
        <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2">
          {packages.map((pkg) => (
            <Card key={pkg.name} className="overflow-hidden border-[#f1dfab] p-0">
              <Image
                src={pkg.image}
                alt={pkg.imageAlt}
                width={1125}
                height={2000}
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold text-[#3b2b0f]">{pkg.name}</h3>
                  <p className="shrink-0 text-xl font-extrabold text-[#5f4714]">{price}</p>
                </div>
                <ul className="mt-4 space-y-2">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-[#7e6b45]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6a52d]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={pkg.detailHref}
                  className="mt-4 inline-block text-sm font-semibold text-[#7a5d1f] hover:underline"
                >
                  More about this install →
                </Link>
              </div>
            </Card>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-5xl rounded-2xl border border-[#ead8a4] bg-white p-6">
          <h3 className="text-lg font-bold text-[#3b2b0f]">Quoted before we start</h3>
          <p className="mt-1 text-sm leading-6 text-[#7e6b45]">
            The flat price covers a straight swap on existing connections. If your kitchen needs any
            of the following, we&apos;ll give you the price up front and only go ahead with your OK:
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {extras.map((extra) => (
              <li key={extra} className="flex gap-2 text-sm text-[#7e6b45]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6a52d]" />
                {extra}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="text-center">
          <Badge>How it works</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-[#3b2b0f] md:text-4xl">
            Booked, installed, done
          </h2>
        </div>
        <ol className="mx-auto mt-8 grid max-w-5xl gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-[#ead8a4] bg-[#fffdf6] p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4c542] text-lg font-extrabold text-[#2f2512]">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#3b2b0f]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#7e6b45]">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/online-booking" variant="primary">
            Book Your Install
          </Button>
          <Button href="tel:+16133667009" variant="outline">
            Call {company.phone}
          </Button>
        </div>
      </Section>

      <Section className="bg-[#fffdf5]">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-extrabold text-[#3b2b0f] md:text-3xl">
            Installing across Ottawa and area
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#7e6b45]">
            We&apos;re open {company.hours.label.toLowerCase()}. Not sure if we cover your street?
            Call and ask.
          </p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            <li className="rounded-full border border-[#eedca7] bg-white px-3 py-1.5 text-sm font-semibold text-[#5f4714]">
              Ottawa
            </li>
            {serviceAreaPages.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/service-areas/${area.slug}`}
                  className="block rounded-full border border-[#eedca7] bg-white px-3 py-1.5 text-sm font-semibold text-[#5f4714] hover:bg-[#fff7da]"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FaqList items={faq} title="Installation questions" />
      <CtaBand
        title={`New appliance? Installed for ${price} flat.`}
        subtitle={`Old unit out, new one in, tested${haulAway ? " and hauled away" : ""}. Book online or call ${company.phone}.`}
      />
    </main>
  );
}
