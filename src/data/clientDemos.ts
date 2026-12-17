export type DemoTemplate = "real-estate" | "food" | "music" | "photo" | "spa";
export type DemoCurrency = "NGN" | "GBP" | "USD" | "AED";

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
  currency?: DemoCurrency;
  city?: string;
  deliveryAreas?: string[];
  email?: string;
}

export function convertDemoPrice(ngnAmount: number, currency: DemoCurrency = "NGN"): number {
  switch (currency) {
    case "GBP":
      return Math.max(15, Math.round(ngnAmount / 2500) * 5);
    case "USD":
      return Math.max(20, Math.round(ngnAmount / 2000) * 5);
    case "AED":
      return Math.max(75, Math.round(ngnAmount / 550) * 5);
    case "NGN":
    default:
      return ngnAmount;
  }
}

export function formatDemoPrice(ngnAmount: number, currency: DemoCurrency = "NGN"): string {
  const val = convertDemoPrice(ngnAmount, currency);
  switch (currency) {
    case "GBP":
      return `£${val.toLocaleString("en-GB")}`;
    case "USD":
      return `$${val.toLocaleString("en-US")}`;
    case "AED":
      return `AED ${val.toLocaleString("en-US")}`;
    case "NGN":
    default:
      return `₦${val.toLocaleString("en-NG")}`;
  }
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
  // --- Verified Foreign Leads (UK, Dubai/UAE, USA) ---
  {
    slug: "cakes-by-bims",
    brandName: "Cakes by BIMS",
    shortName: "Cakes by BIMS",
    monogram: "CB",
    location: "Manchester · UK",
    city: "Manchester",
    currency: "GBP",
    tagline: "Bespoke Celebration Cakes & Event Bakes — Manchester, UK",
    description:
      "Handcrafted custom cakes, celebration boxes, and event catering platters across Manchester with instant online ordering.",
    phone: "447515971282",
    email: "cakesbybims@gmail.com",
    template: "food",
    defaultCategory: "Cakes & Pastries",
    deliveryAreas: [
      "Manchester City Centre",
      "Didsbury",
      "Salford Quays",
      "Chorlton",
      "Greater Manchester",
    ],
  },
  {
    slug: "bakers-parlour-london",
    brandName: "Bakers Parlour Ltd",
    shortName: "Bakers Parlour Ltd",
    monogram: "BP",
    location: "London · UK",
    city: "London",
    currency: "GBP",
    tagline: "Artisanal Celebration Cakes & Bakery — London, UK",
    description:
      "Made-to-order bespoke cakes, luxury pastry boxes, and London event dessert tables with direct WhatsApp checkout.",
    phone: "447946367078",
    email: "bakersparlour2@gmail.com",
    template: "food",
    defaultCategory: "Cakes & Pastries",
    deliveryAreas: [
      "Central London",
      "Canary Wharf",
      "Kensington & Chelsea",
      "Stratford / East London",
      "Greater London",
    ],
  },
  {
    slug: "the-artisan-cookery",
    brandName: "The Artisan Cookery",
    shortName: "The Artisan Cookery",
    monogram: "AC",
    location: "London · UK",
    city: "London",
    currency: "GBP",
    tagline: "Event Catering, Canapés & Buffets — London, UK",
    description:
      "Executive buffet trays, bespoke canapé boxes, and private London event catering with fast online order requests.",
    phone: "447464263525",
    email: "theartisancookery@gmail.com",
    template: "food",
    defaultCategory: "Event Trays",
    deliveryAreas: [
      "Central London",
      "Mayfair & Soho",
      "Canary Wharf",
      "South London",
      "Greater London",
    ],
  },
  {
    slug: "posh-treats-uk",
    brandName: "Posh Treats",
    shortName: "Posh Treats",
    monogram: "PT",
    location: "Manchester · UK",
    city: "Manchester",
    currency: "GBP",
    tagline: "Luxury Event Catering, Grills & Platters — Manchester, UK",
    description:
      "Gourmet event platters, savory bites, and bespoke celebration catering across Manchester and the UK.",
    phone: "447466261885",
    email: "poshtreatspastries@gmail.com",
    template: "food",
    defaultCategory: "Small Chops",
    deliveryAreas: [
      "Manchester City Centre",
      "Trafford",
      "Salford",
      "Stockport",
      "Nationwide UK Courier",
    ],
  },
  {
    slug: "k-hair-studio-london",
    brandName: "K Hair Studio",
    shortName: "K Hair Studio",
    monogram: "KH",
    location: "King's Cross · London, UK",
    city: "London",
    currency: "GBP",
    tagline: "Luxury Hair Styling & Salon Sanctuary — King's Cross, London",
    description:
      "Silk press, luxury extensions, color transformations, and effortless King's Cross appointment booking.",
    phone: "447904059971",
    email: "khairstudiolondon@gmail.com",
    template: "spa",
  },
  {
    slug: "gazelle-hairdressing",
    brandName: "Gazelle Hairdressing",
    shortName: "Gazelle Hairdressing",
    monogram: "GH",
    location: "Enfield · London, UK",
    city: "London",
    currency: "GBP",
    tagline: "Bespoke Hair Styling & Beauty Lounge — Enfield, London",
    description:
      "Precision hair styling, scalp spa rituals, and instant WhatsApp appointment booking in Enfield, London.",
    phone: "447482724442",
    email: "gazellehairdressing@gmail.com",
    template: "spa",
  },
  {
    slug: "mhair-luxury-dubai",
    brandName: "M.Hair Luxury Beauty Center",
    shortName: "M.Hair Luxury",
    monogram: "MH",
    location: "JBR · Marsa Dubai, UAE",
    city: "Dubai",
    currency: "AED",
    tagline: "VIP Hair Atelier & Beauty Lounge — JBR, Dubai",
    description:
      "Luxury hair artistry, spa rituals, nail artistry, and instant concierge booking at JBR Dubai.",
    phone: "971586994868",
    email: "administration@mahirluxury.com",
    template: "spa",
  },
  {
    slug: "escape-reality-spa-dubai",
    brandName: "Escape Reality Spa",
    shortName: "Escape Reality Spa",
    monogram: "ER",
    location: "Jumeirah Beach Road · Dubai, UAE",
    city: "Dubai",
    currency: "AED",
    tagline: "Luxury Wellness Spa & Hammam Sanctuary — Jumeirah, Dubai",
    description:
      "Private massage suites, Moroccan Hammam rituals, facials, and 1-tap Dubai concierge booking.",
    phone: "971568857997",
    email: "info@dubai-spas.com",
    template: "spa",
  },
  {
    slug: "yh-studios-dxb",
    brandName: "YH Studios DXB",
    shortName: "YH STUDIOS DXB",
    monogram: "YH",
    location: "Barsha Heights · Dubai, UAE",
    city: "Dubai",
    currency: "AED",
    tagline: "Editorial Photography & Commercial Studio — Dubai",
    description:
      "Luxury fashion portraits, commercial brand shoots, and instant session booking in Barsha Heights, Dubai.",
    phone: "971528349964",
    email: "info@yhstudiosdxb.com",
    template: "photo",
  },
  {
    slug: "dubai-shootings",
    brandName: "Dubai Shootings",
    shortName: "DUBAI SHOOTINGS",
    monogram: "DS",
    location: "Downtown Dubai · UAE",
    city: "Dubai",
    currency: "AED",
    tagline: "Concept Editorial & Luxury Portrait Photography — Dubai",
    description:
      "High-fashion Downtown Dubai portraits, couple shoots, and luxury campaign photography with fast online booking.",
    phone: "971523367146",
    email: "info@dubaishootings.com",
    template: "photo",
  },
  {
    slug: "atlanta-studio-12",
    brandName: "Atlanta Studio 12",
    shortName: "ATLANTA STUDIO 12",
    monogram: "A12",
    location: "Green Industrial Way · Atlanta, GA",
    city: "Atlanta",
    currency: "USD",
    tagline: "Recording Studio, Mixing & Beat Store — Atlanta, GA",
    description:
      "Book vocal sessions, mixing & mastering, and license commercial instrumentals at Atlanta Studio 12.",
    phone: "14044550277",
    email: "Atlantastudio12@gmail.com",
    template: "music",
  },
  {
    slug: "mic-studios-atlanta",
    brandName: "The M.I.C Studios Experience",
    shortName: "THE M.I.C STUDIOS",
    monogram: "MIC",
    location: "Greater Atlanta, GA · USA",
    city: "Atlanta",
    currency: "USD",
    tagline: "Editorial Photography & Visual Production — Atlanta, GA",
    description:
      "Portrait sessions, artist press kits, and brand campaigns in Greater Atlanta with instant session booking.",
    phone: "14049815893",
    email: "themicpictures@gmail.com",
    template: "photo",
  },
  {
    slug: "wow-photo-studios-miami",
    brandName: "Wow Photo Studios",
    shortName: "WOW PHOTO STUDIOS",
    monogram: "WP",
    location: "Miami, FL · USA",
    city: "Miami",
    currency: "USD",
    tagline: "Editorial Studio & Commercial Photography — Miami, FL",
    description:
      "Luxury portrait sets, fashion lookbooks, and commercial shoot packages in Miami with 1-tap booking.",
    phone: "17022088282",
    email: "Luvisfreeproductions@gmail.com",
    template: "photo",
  },
  {
    slug: "karlie-co-dallas",
    brandName: "Karlie & Co. Studio",
    shortName: "Karlie & Co. Studio",
    monogram: "KC",
    location: "Dallas Design District, TX · USA",
    city: "Dallas",
    currency: "USD",
    tagline: "Private Grooming & Luxury Styling Suite — Dallas, TX",
    description:
      "Bespoke cuts, scalp & spa treatments, and effortless Dallas Design District appointment booking.",
    phone: "",
    email: "karlieandco.studio@gmail.com",
    template: "spa",
  },
];

export function getClientDemo(slug: string): ClientDemoConfig | undefined {
  return CLIENT_DEMOS.find((item) => item.slug === slug);
}
