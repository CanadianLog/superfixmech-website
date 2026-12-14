import type { Metadata } from "next";
import { HomeSections } from "@/components/sections/home-sections";

export const metadata: Metadata = {
  title: "SuperFix Mechanical | Ottawa Appliance Repair Experts",
  description:
    "Appliance repair in Ottawa by an experienced local technician, with same-day appointments often available. Fridges, washers, dryers, dishwashers, ovens and more, with upfront quotes and a 30-day warranty.",
};

export default function HomePage() {
  return <HomeSections />;
}
