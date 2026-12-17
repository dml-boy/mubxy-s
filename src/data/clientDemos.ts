export type DemoTemplate = "real-estate" | "food" | "music" | "photo" | "spa";

export interface ClientDemoConfig {
  slug: string;
  brandName: string;
  shortName: string;
  monogram: string;
  location: string;
  tagline: string;
  description: string;
  phone: string;
  template: DemoTemplate;
  defaultCategory?: "All" | "Small Chops" | "Cakes & Pastries" | "Event Trays" | "Drinks";
}

export const CLIENT_DEMOS: ClientDemoConfig[] = [
  {
    slug: "ramos-real-estate",
    brandName: "Ramos Real Estate Nigeria",
    shortName: "RAMOS REAL ESTATE",
    monogram: "RR",
    location: "Chevron · Lekki · Ikoyi, Lagos",
    tagline: "Luxury Real Estate — Chevron, Lekki & Ikoyi, Lagos",
    description:
      "Curated detached villas, waterfront penthouses, and executive shortlets by Ramos Real Estate Nigeria with instant WhatsApp inspections.",
    phone: "2348133355522",
    template: "real-estate",
  },
  {
    slug: "lambo-homes",
    brandName: "Lambo Homes",
    shortName: "LAMBO HOMES",
    monogram: "LH",
    location: "Lekki Phase 1 · Ikoyi · VI, Lagos",
    tagline: "Signature Residences — Lekki Phase 1, Ikoyi & VI",
    description:
      "Verified luxury homes, smart duplexes, and executive shortlets by Lambo Homes with live deposit estimates and instant WhatsApp tour booking.",
    phone: "2349093272572",
    template: "real-estate",
  },
  {
    slug: "bestrealty-lagos",
    brandName: "BestRealty Estate Management",
    shortName: "BESTREALTY",
    monogram: "BR",
    location: "Ikoyi · Victoria Island · Lekki, Lagos",
    tagline: "Premier Estate Management — Ikoyi, VI & Lekki",
    description:
      "Managed luxury apartments, gated duplexes, and corporate shortlets by BestRealty Estate Management in Lagos.",
    phone: "2348066894470",
    template: "real-estate",
  },
  {
    slug: "waterlushy-realty",
    brandName: "Waterlushy Luxury Real Estate",
    shortName: "WATERLUSHY",
    monogram: "WL",
    location: "Lekki · Ikate · Chevron, Lagos",
    tagline: "Luxury Properties — Lekki, Ikate & Chevron",
    description:
      "Contemporary pool villas, lagoon views, and vetted Governor's Consent listings from Waterlushy Luxury Real Estate.",
    phone: "2347074193496",
    template: "real-estate",
  },
  {
    slug: "lekkikoyi-properties",
    brandName: "Lekkikoyi Properties",
    shortName: "LEKKIKOYI",
    monogram: "LP",
    location: "Ikoyi · Lekki · Banana Island, Lagos",
    tagline: "Private Residences — Ikoyi, Lekki & Banana Island",
    description:
      "High-yield Lagos Island residences, sky penthouses, and diaspora-ready video inspections with Lekkikoyi Properties.",
    phone: "2349062036688",
    template: "real-estate",
  },
  {
    slug: "simons-signature-realty",
    brandName: "Simon's Signature Realty",
    shortName: "SIMON'S SIGNATURE",
    monogram: "SS",
    location: "Lekki · Lagos Island",
    tagline: "Bespoke Real Estate — Lekki & Lagos Island",
    description:
      "Exclusive residential acquisitions and serviced shortlets across Lekki and Lagos Island by Simon's Signature Realty.",
    phone: "2347047428866",
    template: "real-estate",
  },
  {
    slug: "yoh-smallchops",
    brandName: "YOH Smallchops & Foods",
    shortName: "YOH Smallchops & Foods",
    monogram: "YS",
    location: "Ikota Lekki & Magodo, Lagos",
    tagline: "Fresh Small Chops, Platters & Event Catering — Lagos",
    description:
      "Crispy small chops boxes, gourmet pastries, and event catering trays delivered fresh across Lekki & Mainland by YOH Smallchops & Foods.",
    phone: "2348145659677",
    template: "food",
    defaultCategory: "Small Chops",
  },
  {
    slug: "saycheese-cakes",
    brandName: "SayCheese Cakes",
    shortName: "SayCheese Cakes",
    monogram: "SC",
    location: "Surulere · Lagos",
    tagline: "Bespoke Celebration Cakes & Pastries — Surulere, Lagos",
    description:
      "Handcrafted bento cakes, butter meat pies, dessert boxes, and event trays delivered fresh from SayCheese Cakes Surulere.",
    phone: "2348139407530",
    template: "food",
    defaultCategory: "Cakes & Pastries",
  },
  {
    slug: "smallchops-ng",
    brandName: "smallChops.ng",
    shortName: "smallChops.ng",
    monogram: "SN",
    location: "Lekki · Lagos",
    tagline: "Same-Day Small Chops & Party Catering — Lekki, Lagos",
    description:
      "Order crispy small chops platters, grills, and corporate party packs in seconds with instant WhatsApp checkout from smallChops.ng.",
    phone: "2347036289073",
    template: "food",
    defaultCategory: "Small Chops",
  },
  {
    slug: "lara-cake-treats",
    brandName: "Lara Cake & Treats",
    shortName: "Lara Cake & Treats",
    monogram: "LC",
    location: "Agege · Lagos-Wide Delivery",
    tagline: "Artisanal Cakes, Pastries & Party Trays — Lagos",
    description:
      "Celebration cakes, flaky pastries, parfaits, and event catering delivered across Lagos by Lara Cake & Treats.",
    phone: "2348060557045",
    template: "food",
    defaultCategory: "Cakes & Pastries",
  },
  {
    slug: "sambol-productions",
    brandName: "Sambol Productions",
    shortName: "SAMBOL PRODUCTIONS",
    monogram: "SP",
    location: "Ikeja · Lagos",
    tagline: "Recording Studio, Mixing & Beat Production — Ikeja, Lagos",
    description:
      "Book vocal sessions, mixing, mastering, and license radio-ready Afrobeats & Amapiano beats with Sambol Productions in Ikeja.",
    phone: "2347082724137",
    template: "music",
  },
  {
    slug: "msfm-records",
    brandName: "MSFM Records",
    shortName: "MSFM RECORDS",
    monogram: "MR",
    location: "Lekki–Ajah · Lagos",
    tagline: "Music Label, Studio & Licensing Catalog — Lekki–Ajah, Lagos",
    description:
      "Preview studio instrumentals, book Island recording time, and license commercial tracks directly from MSFM Records.",
    phone: "2348071543094",
    template: "music",
  },
  {
    slug: "freaksonar-studio",
    brandName: "Freaksonar Studio",
    shortName: "FREAKSONAR STUDIO",
    monogram: "FS",
    location: "Surulere · Lagos",
    tagline: "Pro Recording Studio & Beat Store — Surulere, Lagos",
    description:
      "Surulere's creative sound house for vocal tracking, mixing, mastering, and instant beat licensing at Freaksonar Studio.",
    phone: "2348084281634",
    template: "music",
  },
  {
    slug: "klink-studios",
    brandName: "Klink Studios",
    shortName: "KLINK STUDIOS",
    monogram: "KS",
    location: "Surulere · Lagos",
    tagline: "Recording, Production & Beat Licensing — Surulere, Lagos",
    description:
      "Preview beats, select WAV + Stems or exclusive licenses, and lock in Surulere studio hours with Klink Studios.",
    phone: "2348058827325",
    template: "music",
  },
  {
    slug: "mastodon-photo-studio",
    brandName: "Mastodon Photo Studio",
    shortName: "MASTODON PHOTO",
    monogram: "MP",
    location: "Ikate · Lekki, Lagos",
    tagline: "Editorial Portrait, Brand & Event Photography — Lekki, Lagos",
    description:
      "Luxury portrait sessions, fashion lookbooks, brand campaigns, and wedding photography in Ikate, Lekki by Mastodon Photo Studio.",
    phone: "2348137277619",
    template: "photo",
  },
  {
    slug: "studio-17-lekki",
    brandName: "Studio 17",
    shortName: "STUDIO 17",
    monogram: "S17",
    location: "Lekki · Lagos Island",
    tagline: "Contemporary Portrait & Commercial Studio — Lekki, Lagos",
    description:
      "Magazine-grade studio portraits, commercial product shoots, and instant WhatsApp shoot booking at Studio 17 Lekki.",
    phone: "2348064807478",
    template: "photo",
  },
  {
    slug: "pyragraph-studios",
    brandName: "Pyragraph Studios",
    shortName: "PYRAGRAPH STUDIOS",
    monogram: "PS",
    location: "Allen Avenue · Ikeja, Lagos",
    tagline: "Fine-Art Portraits & Wedding Photography — Ikeja, Lagos",
    description:
      "Editorial portraits, milestone celebrations, and brand visuals shot on Allen Avenue, Ikeja with Pyragraph Studios.",
    phone: "2348024256295",
    template: "photo",
  },
  {
    slug: "house-of-memory-media",
    brandName: "House of Memory Media",
    shortName: "HOUSE OF MEMORY",
    monogram: "HM",
    location: "Awolowo Way · Ikeja, Lagos",
    tagline: "Photography & Visual Storytelling Studio — Ikeja, Lagos",
    description:
      "Timeless portraits, corporate headshots, and luxury event coverage on Awolowo Way, Ikeja by House of Memory Media.",
    phone: "2349019117978",
    template: "photo",
  },
  {
    slug: "whitneywhyt-beauty-spa",
    brandName: "WhitneyWhyt Beauty & Spa",
    shortName: "WhitneyWhyt Beauty & Spa",
    monogram: "WW",
    location: "Lekki Phase 1 · Lagos",
    tagline: "Luxury Hair Salon, Nail Bar & Calm Essence Spa — Lekki Phase 1",
    description:
      "All-in-one Lekki Phase 1 sanctuary for hair styling, massages, facials, lashes, and instant WhatsApp appointment booking.",
    phone: "2347070610642",
    template: "spa",
  },
  {
    slug: "johnny-salon-spa",
    brandName: "Johnny Salon & Spa",
    shortName: "Johnny Salon & Spa",
    monogram: "JS",
    location: "Mega Plaza · Victoria Island, Lagos",
    tagline: "Executive Hair Styling, Facials & Wellness Spa — Victoria Island",
    description:
      "High-craft grooming, deep-tissue spa rituals, facials, and effortless Victoria Island appointment booking at Johnny Salon & Spa.",
    phone: "2348080808805",
    template: "spa",
  },
];

export function getClientDemo(slug: string): ClientDemoConfig | undefined {
  return CLIENT_DEMOS.find((item) => item.slug === slug);
}
