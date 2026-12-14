export const company = {
  name: "SuperFixMech",
  phone: "613-366-7009",
  email: "service@superfixmech.ca",
  legalName: "SuperFix Mechanical Inc.",
  address: {
    streetAddress: "200 Bay Street",
    locality: "Ottawa",
    region: "ON",
    country: "CA",
  },
  url: "https://superfixmech.ca",
  /** Phone and service hours, the same every day of the week. */
  hours: { label: "Every day, 8 am to 8 pm", opens: "08:00", closes: "20:00" },
  /** Flat diagnostic fee in CAD, before tax. */
  diagnosticFee: 89,
  /** Flat price in CAD, before tax, for a standard dishwasher, range hood or OTR microwave install on existing connections. */
  installPrice: 195,
  /** Whether hauling away the old unit is included in the flat-rate dishwasher and OTR microwave install. */
  installHaulAwayIncluded: true,
  googleMaps: "https://maps.google.com/?cid=7860337456778361550",
  social: [
    "https://maps.google.com/?cid=7860337456778361550",
    "https://www.facebook.com/profile.php?id=61592087580776",
    "https://www.instagram.com/superfixmechanical/",
    "https://homestars.com/profile/superfix-mechanical-inc",
  ],
};

/** The SuperFix CRM. The website's booking form and reviews section talk to it. */
export const crmUrl = process.env.NEXT_PUBLIC_CRM_URL || "https://superfix-crm.onrender.com";

/** Default social share image (1200x630), used by Open Graph and Twitter cards. */
export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "SuperFix Mechanical: appliance repair and installation in Ottawa. Call 613-366-7009.",
};

/** Update when site content meaningfully changes; used for sitemap lastmod. */
export const siteLastUpdated = "2026-11-15";

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const servicePages = [
  { slug: "fridge-repair", name: "Fridge Repair" },
  { slug: "dishwasher-repair", name: "Dishwasher Repair" },
  { slug: "cooktop-repair", name: "Cooktop Repair" },
  { slug: "range-hood-repair", name: "Range Hood Repair" },
  { slug: "washer-repair", name: "Washer Repair" },
  { slug: "dryer-repair", name: "Dryer Repair" },
  { slug: "microwave-repair", name: "Microwave Repair" },
  { slug: "oven-repair", name: "Oven Repair" },
];

export const installationPages = [
  { slug: "washer-installation", name: "Washer Installation" },
  { slug: "dryer-installation", name: "Dryer Installation" },
  { slug: "dishwasher-installation", name: "Dishwasher Installation" },
  { slug: "range-hood-installation", name: "Range Hood Installation" },
  { slug: "otr-microwave-installation", name: "OTR Microwave Installation" },
];

export const legalPages = [
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/warranty", label: "Warranty Policy" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/terms-and-condition", label: "SMS Terms" },
  { href: "/accessibility", label: "Accessibility" },
];

export const brandNames = [
  "Samsung",
  "Roper",
  "Panasonic",
  "NuTone",
  "Maytag",
  "LG",
  "GE",
  "KitchenAid",
  "Kenmore",
  "JennAir",
];
