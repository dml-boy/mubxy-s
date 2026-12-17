"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  CheckCircle2,
  Globe,
  MapPin,
  Maximize2,
  MessageCircle,
  Search,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";
import type { ClientDemoConfig } from "@/data/clientDemos";

interface Property {
  id: string;
  title: string;
  area: "Lekki Phase 1" | "Ikoyi" | "Victoria Island" | "Chevron";
  type: "For Sale" | "Shortlet";
  priceValue: number;
  priceNgn: string;
  priceSub: string;
  beds: number;
  baths: number;
  sqm: number;
  titleDoc: string;
  image: string;
  highlights: string[];
}

const PROPERTIES: Property[] = [
  {
    id: "lekki-detached",
    title: "5-Bedroom Architectural Pool Villa",
    area: "Lekki Phase 1",
    type: "For Sale",
    priceValue: 420000000,
    priceNgn: "₦420,000,000",
    priceSub: "Outright or 6-Month Milestone Plan",
    beds: 5,
    baths: 6,
    sqm: 480,
    titleDoc: "Governor's Consent",
    image: "/demos/amigos/hero-lekki-villa.jpg",
    highlights: ["Infinity pool & sunken lounge", "Smart KNX lighting", "Chef's kitchen & BQ"],
  },
  {
    id: "ikoyi-penthouse",
    title: "4-Bedroom Lagoon Sky Penthouse",
    area: "Ikoyi",
    type: "For Sale",
    priceValue: 850000000,
    priceNgn: "₦850,000,000",
    priceSub: "Panoramic Lagoon View · Private Lift",
    beds: 4,
    baths: 5,
    sqm: 410,
    titleDoc: "Certificate of Occupancy",
    image: "/demos/amigos/ikoyi-penthouse.jpg",
    highlights: ["24/7 concierge & power", "Private elevator lobby", "Jetty & residents lounge"],
  },
  {
    id: "vi-shortlet",
    title: "3-Bedroom Executive Waterfront Residence",
    area: "Victoria Island",
    type: "Shortlet",
    priceValue: 260000,
    priceNgn: "₦260,000",
    priceSub: "per night · Corporate & Diaspora Ready",
    beds: 3,
    baths: 4,
    sqm: 220,
    titleDoc: "Verified Shortlet",
    image: "/demos/amigos/ikoyi-penthouse.jpg",
    highlights: ["Starlink Wi-Fi & 24h Power", "Private balcony sunset view", "Armed estate security"],
  },
  {
    id: "chevron-duplex",
    title: "4-Bedroom Marble-Island Contemporary Duplex",
    area: "Chevron",
    type: "For Sale",
    priceValue: 185000000,
    priceNgn: "₦185,000,000",
    priceSub: "Gated Estate · Flood-Free Elevated Plot",
    beds: 4,
    baths: 5,
    sqm: 330,
    titleDoc: "Governor's Consent",
    image: "/demos/amigos/vi-interior.jpg",
    highlights: ["Double-volume glass lounge", "Bookmatched waterfall island", "3-car parking"],
  },
  {
    id: "lekki-shortlet",
    title: "2-Bedroom Designer Courtyard Loft",
    area: "Lekki Phase 1",
    type: "Shortlet",
    priceValue: 185000,
    priceNgn: "₦185,000",
    priceSub: "per night · Minimum 2 nights",
    beds: 2,
    baths: 3,
    sqm: 175,
    titleDoc: "Verified Shortlet",
    image: "/demos/amigos/vi-interior.jpg",
    highlights: ["Walk-in rain showers", "Daily housekeeping", "Minutes to Admiralty Way"],
  },
  {
    id: "vi-villa",
    title: "5-Bedroom Glass Courtyard Estate",
    area: "Victoria Island",
    type: "For Sale",
    priceValue: 640000000,
    priceNgn: "₦640,000,000",
    priceSub: "Prime Eko Atlantic Corridor",
    beds: 5,
    baths: 6,
    sqm: 520,
    titleDoc: "Certificate of Occupancy",
    image: "/demos/amigos/hero-lekki-villa.jpg",
    highlights: ["Private cinema & gym", "Resort pool deck", "Strong USD/NGN rental yield"],
  },
];

const AREAS = ["All", "Lekki Phase 1", "Ikoyi", "Victoria Island", "Chevron"] as const;
const TYPES = ["All", "For Sale", "Shortlet"] as const;

export function RealEstateDemo({ client }: { client: ClientDemoConfig }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const [listingType, setListingType] = useState<(typeof TYPES)[number]>("All");
  const [selected, setSelected] = useState<Property | null>(null);
  const [visitorName, setVisitorName] = useState("");
  const [visitDate, setVisitDate] = useState("This Saturday, 11:00 AM");
  const [tourMode, setTourMode] = useState<"In-Person Tour" | "Live Video Tour">("In-Person Tour");
  const [nights, setNights] = useState(3);

  const filtered = useMemo(() => {
    return PROPERTIES.filter((item) => {
      const matchesArea = area === "All" || item.area === area;
      const matchesType = listingType === "All" || item.type === listingType;
      const matchesQuery =
        !query.trim() ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.area.toLowerCase().includes(query.toLowerCase());
      return matchesArea && matchesType && matchesQuery;
    });
  }, [area, listingType, query]);

  function buildWhatsAppLink(property: Property) {
    const estLine =
      property.type === "Shortlet"
        ? `• Stay Estimate (${nights} nights): ₦${(property.priceValue * nights).toLocaleString("en-NG")}`
        : `• Initial 30% Commitment Deposit: ₦${Math.round(property.priceValue * 0.3).toLocaleString("en-NG")}`;

    const text = [
      `Hello ${client.brandName}, I'd like to schedule a ${tourMode}:`,
      ``,
      `• Property: ${property.title}`,
      `• Location: ${property.area}, Lagos`,
      `• Listed Price: ${property.priceNgn}`,
      estLine,
      visitorName ? `• Name: ${visitorName}` : null,
      visitDate ? `• Preferred Time: ${visitDate}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${client.phone}?text=${encodeURIComponent(text)}`;
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141414]">
      {/* Subtle Preview Attribution */}
      <div className="bg-[#0E0E0E] px-4 py-2 text-center text-[11px] text-[#D8CBB8]">
        <span>
          Custom real estate preview built for <strong>{client.brandName}</strong> by{" "}
          <Link href="/hire" className="underline text-[#D4B075] hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Launch with your live listings in 3–5 days
        </span>
      </div>

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#E5DFD5] bg-[#F7F5F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0E0E0E] text-[#C5A267]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-xl font-bold leading-none tracking-tight text-[#0E0E0E]"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                {client.shortName}
              </p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8E7346]">
                {client.location}
              </p>
            </div>
          </div>

          <a
            href="#portfolio"
            className="rounded-md bg-[#0E0E0E] px-4 py-2 text-xs font-semibold tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#292622]"
          >
            View Residences
          </a>
        </div>
      </header>

      {/* Full-Bleed Architectural Hero */}
      <section className="relative mx-auto max-w-6xl px-5 pt-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#0E0E0E] shadow-2xl">
          <div className="relative h-[430px] sm:h-[490px]">
            <Image
              src="/demos/amigos/hero-lekki-villa.jpg"
              alt={`${client.brandName} Luxury Detached Villa in Lagos`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/45 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A267]/50 bg-[#0E0E0E]/70 px-3 py-1 text-[11px] font-medium text-[#E5C996] backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5" />
                {client.brandName} · Verified Lagos Portfolio
              </span>

              <h1
                className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.05] text-white sm:text-6xl"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Private Residences in Lekki, Ikoyi &amp; Victoria Island.
              </h1>
              <p className="mt-2.5 max-w-xl text-sm text-[#D6D0C6]">
                Curated luxury homes and executive shortlets with direct WhatsApp inspections and
                live diaspora video walk-throughs.
              </p>
            </div>
          </div>

          {/* Search & Filter Dock */}
          <div className="border-t border-white/10 bg-[#141311] p-4 sm:px-8 sm:py-5">
            <div className="grid gap-3 md:grid-cols-[1fr_auto]">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9B9386]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search villa, penthouse, Ikoyi, Lekki..."
                  className="w-full rounded-lg border border-white/10 bg-[#0E0E0E] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#787268] focus:border-[#C5A267] focus:outline-none"
                />
              </div>

              <div className="inline-flex rounded-lg border border-white/10 bg-[#0E0E0E] p-1">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setListingType(t)}
                    className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      listingType === t
                        ? "bg-[#C5A267] text-[#0E0E0E]"
                        : "text-[#B6AFA4] hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setArea(a)}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    area === a
                      ? "bg-white text-[#0E0E0E]"
                      : "border border-white/10 text-[#B6AFA4] hover:border-white/30 hover:text-white"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Assurance Bar */}
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="grid gap-4 border-y border-[#E5DFD5] py-5 text-xs text-[#4C4740] sm:grid-cols-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#9C7B43]" />
            <span>100% Vetted Titles &amp; Legal Due Diligence</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Video className="h-4 w-4 text-[#9C7B43]" />
            <span>Live WhatsApp Video Tours for Diaspora Buyers</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-[#9C7B43]" />
            <span>Direct Developer Pricing · NGN &amp; USD Options</span>
          </div>
        </div>
      </section>

      {/* Magazine-Style Property Grid */}
      <section id="portfolio" className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E7346]">
              {client.brandName} Collection
            </p>
            <h2
              className="mt-1 text-3xl font-bold text-[#0E0E0E] sm:text-4xl"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Available Listings ({filtered.length})
            </h2>
          </div>
          <span className="text-xs text-[#6B645B]">Click any residence for specs &amp; booking</span>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <article
              key={property.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5DFD5] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#141311]">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md bg-[#0E0E0E]/85 px-2.5 py-1 text-[11px] font-semibold text-[#E5C996] backdrop-blur-sm">
                      {property.type}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1E5631]">
                      <CheckCircle2 className="h-3 w-3" />
                      {property.titleDoc}
                    </span>
                  </div>

                  <div className="absolute right-4 bottom-3 left-4">
                    <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E5DFD5]">
                      <MapPin className="h-3 w-3 text-[#C5A267]" />
                      {property.area}, Lagos
                    </p>
                    <p className="mt-0.5 text-2xl font-bold text-white">{property.priceNgn}</p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[11px] text-[#787268]">{property.priceSub}</p>
                  <h3
                    className="mt-1 text-xl font-bold leading-snug text-[#0E0E0E]"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {property.title}
                  </h3>

                  <div className="mt-3.5 flex items-center gap-4 border-y border-[#EFEAE2] py-2.5 text-xs font-medium text-[#4C4740]">
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5 text-[#9C7B43]" />
                      {property.beds} Beds
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bath className="h-3.5 w-3.5 text-[#9C7B43]" />
                      {property.baths} Baths
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="h-3.5 w-3.5 text-[#9C7B43]" />
                      {property.sqm} sqm
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1 text-xs text-[#6B645B]">
                    {property.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => setSelected(property)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E0E0E] px-4 py-3 text-xs font-semibold tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#9C7B43] hover:text-white cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Schedule Private Inspection</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VIP Inspection & Estimator Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E5DFD5] bg-[#F7F5F0] shadow-2xl"
          >
            <div className="relative h-44 bg-[#0E0E0E]">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="512px"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 rounded-full bg-black/60 p-1.5 text-white hover:bg-black cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute right-5 bottom-3 left-5 text-white">
                <p className="text-[11px] uppercase tracking-wider text-[#E5C996]">
                  {selected.area} · {selected.titleDoc}
                </p>
                <h3
                  className="text-2xl font-bold"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  {selected.title}
                </h3>
              </div>
            </div>

            <div className="p-6">
              {/* Interactive Shortlet / Deposit Estimator */}
              <div className="mb-4 rounded-xl border border-[#E5DFD5] bg-white p-3.5">
                {selected.type === "Shortlet" ? (
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#4C4740]">
                        Stay Estimator ({nights} nights)
                      </p>
                      <p className="text-lg font-bold text-[#0E0E0E]">
                        ₦{(selected.priceValue * nights).toLocaleString("en-NG")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setNights((n) => Math.max(2, n - 1))}
                        className="rounded-md border border-[#DFD2C2] px-2.5 py-1 text-xs font-bold cursor-pointer"
                      >
                        −
                      </button>
                      <span className="text-xs font-semibold">{nights} nights</span>
                      <button
                        type="button"
                        onClick={() => setNights((n) => n + 1)}
                        className="rounded-md border border-[#DFD2C2] px-2.5 py-1 text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#4C4740]">
                        30% Commitment Plan Estimate
                      </p>
                      <p className="text-lg font-bold text-[#0E0E0E]">
                        ₦{Math.round(selected.priceValue * 0.3).toLocaleString("en-NG")}
                      </p>
                    </div>
                    <span className="rounded-md bg-[#F7F5F0] px-2.5 py-1 text-[11px] font-semibold text-[#8E7346]">
                      Total: {selected.priceNgn}
                    </span>
                  </div>
                )}
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2">
                {(["In-Person Tour", "Live Video Tour"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTourMode(m)}
                    className={`rounded-lg border py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      tourMode === m
                        ? "border-[#0E0E0E] bg-[#0E0E0E] text-white"
                        : "border-[#DFD2C2] bg-white text-[#4C4740]"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Your Name (e.g., Tunde Bakare)"
                  className="w-full rounded-lg border border-[#DFD2C2] bg-white px-3.5 py-2.5 text-sm text-[#0E0E0E] focus:border-[#9C7B43] focus:outline-none"
                />
                <input
                  type="text"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full rounded-lg border border-[#DFD2C2] bg-white px-3.5 py-2.5 text-sm text-[#0E0E0E] focus:border-[#9C7B43] focus:outline-none"
                />
              </div>

              <a
                href={buildWhatsAppLink(selected)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#0E1A12] transition-colors hover:bg-[#1FB858]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send VIP Inspection Request on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
