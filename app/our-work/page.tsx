import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Our Work | SuperFix Mechanical",
  description:
    "Photos from real appliance repair and installation jobs completed by SuperFix Mechanical in Ottawa.",
};

// Every photo here is from one of our own jobs. Captions only describe what the photo shows.
const jobs = [
  {
    photo: "/service-photos/dishwasher-installation.jpg",
    title: "Frigidaire dishwasher installation",
    text: "A new Frigidaire dishwasher being installed in a Nepean kitchen.",
    href: "/installation/dishwasher-installation",
  },
  {
    photo: "/service-photos/otr-microwave-installation.jpg",
    title: "Over-the-range microwave installation",
    text: "A new microwave mounted above the range, with the tools still on the counter.",
    href: "/installation/otr-microwave-installation",
  },
  {
    photo: "/service-photos/cooktop-repair.jpg",
    title: "Smooth-top range repair",
    text: "All four elements heating again after the repair.",
    href: "/repair/cooktop-repair",
  },
  {
    photo: "/service-photos/fridge-evaporator-service.jpg",
    title: "Fridge repair",
    text: "The freezer's back panel removed to get at the frosted-up evaporator coils.",
    href: "/repair/fridge-repair",
  },
  {
    photo: "/service-photos/dishwasher-repair.jpg",
    title: "Whirlpool dishwasher repair",
    text: "A Whirlpool dishwasher back in place after the repair.",
    href: "/repair/dishwasher-repair",
  },
  {
    photo: "/service-photos/washer-repair.jpg",
    title: "Front-load washer repair",
    text: "The washer's top and front panels off to reach the parts inside.",
    href: "/repair/washer-repair",
  },
  {
    photo: "/service-photos/dryer-heater-test.jpg",
    title: "Dryer repair",
    text: "The dryer's back panel removed to test the heating parts.",
    href: "/repair/dryer-repair",
  },
  {
    photo: "/service-photos/washer-installation.jpg",
    title: "Stacked washer and dryer installation",
    text: "A stacked laundry pair installed in a closet space.",
    href: "/installation/washer-installation",
  },
  {
    photo: "/service-photos/range-hood-installation.jpg",
    title: "Range hood installation",
    text: "A stainless under-cabinet range hood installed above the stove.",
    href: "/installation/range-hood-installation",
  },
];

export default function OurWorkPage() {
  return (
    <main>
      <PageHero
        title="Our Work"
        subtitle="Real photos from appliance repair and installation jobs around Ottawa."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <Card key={job.photo} className="overflow-hidden p-0">
              <Image
                src={job.photo}
                alt={job.title}
                width={1125}
                height={2000}
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <div className="p-5">
                <h2 className="text-xl font-extrabold text-[#3b2b0f]">{job.title}</h2>
                <p className="mt-2 text-sm leading-7 text-[#7e6b45]">{job.text}</p>
                <Link href={job.href} className="mt-2 inline-block text-sm font-semibold text-[#7a5d1f] hover:underline">
                  About this service →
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
