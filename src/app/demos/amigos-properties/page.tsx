"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  Maximize2,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";

interface Property {
  id: string;
  title: string;
  area: "Lekki Phase 1" | "Ikoyi" | "Victoria Island" | "Chevron";
  type: "For Sale" | "Shortlet";
  priceNgn: string;
  priceSub: string;
  beds: number;
  baths: number;
  sqm: number;
  titleDoc: string;
  accent: string;
  highlights: string[];
}

const PROPERTIES: Property[] = [
  {
    id: "lekki-detached",
    title: "5-Bedroom Smart Detached Duplex with Pool",
    area: "Lekki Phase 1",
    type: "For Sale",
    priceNgn: "₦420,000,000",
    priceSub: "Outright / Milestone Plan",
    beds: 5,
    baths: 6,
    sqm: 480,
    titleDoc: "Governor's Consent",
    accent: "from-amber-500/25 via-stone-900 to-stone-950",
    highlights: ["Private swimming pool", "Home automation", "Fitted kitchen & BQ"],
  },
  {
    id: "ikoyi-penthouse",
    title: "4-Bedroom Waterfront Sky Residence",
    area: "Ikoyi",
    type: "For Sale",
    priceNgn: "₦850,000,000",
    priceSub: "Lagoon View · Banana Island Corridor",
    beds: 4,
    baths: 5,
    sqm: 410,
    titleDoc: "Certificate of Occupancy",
    accent: "from-yellow-400/20 via-zinc-900 to-stone-950",
    highlights: ["24/7 concierge & power", "Private elevator lobby", "Gym & jetty access"],
  },
  {
    id: "vi-shortlet",
    title: "2-Bedroom Luxury Executive Penthouse Suite",
    area: "Victoria Island",
    type: "Shortlet",
    priceNgn: "₦240,000",
    priceSub: "per night · Minimum 2 nights",
    beds: 2,
    baths: 3,
    sqm: 185,
    titleDoc: "Verified Shortlet",
    accent: "from-amber-400/20 via-neutral-900 to-stone-950",
    highlights: ["Starlink Wi-Fi & Inverter", "PS5 + Cinema Lounge", "24/7 gated security"],
  },
  {
    id: "chevron-terrace",
    title: "4-Bedroom Contemporary Terrace Duplex",
    area: "Chevron",
    type: "For Sale",
    priceNgn: "₦165,000,000",
    priceSub: "Gated Estate · Flood-Free Zone",
    beds: 4,
    baths: 5,
    sqm: 310,
    titleDoc: "Governor's Consent",
    accent: "from-orange-400/20 via-stone-900 to-stone-950",
    highlights: ["Stamped concrete compound", "2-car parking", "Walk-in closets"],
  },
  {
    id: "lekki-shortlet",
    title: "3-Bedroom Modern Serviced Loft",
    area: "Lekki Phase 1",
    type: "Shortlet",
    priceNgn: "₦195,000",
    priceSub: "per night · Corporate & Diaspora Ready",
    beds: 3,
    baths: 4,
    sqm: 220,
    titleDoc: "Verified Shortlet",
    accent: "from-amber-500/20 via-zinc-900 to-stone-950",
    highlights: ["Rooftop lounge", "Housekeeping included", "24hr power guarantee"],
  },
  {
    id: "vi-commercial",
    title: "3-Bedroom Luxury Maisonette + Study",
    area: "Victoria Island",
    type: "For Sale",
    priceNgn: "₦540,000,000",
    priceSub: "Prime Eko Atlantic Access",
    beds: 3,
    baths: 4,
    sqm: 340,
    titleDoc: "Certificate of Occupancy",
    accent: "from-yellow-500/20 via-stone-900 to-stone-950",
    highlights: ["Double-volume living room", "Resort pool deck", "High rental yield"],
  },
];

const AREAS = ["All", "Lekki Phase 1", "Ikoyi", "Victoria Island", "Chevron"] as const;
const TYPES = ["All", "For Sale", "Shortlet"] as const;

export default function AmigosPropertiesDemoPage() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const [listingType, setListingType] = useState<(typeof TYPES)[number]>("All");
  const [selected, setSelected] = useState<Property | null>(null);
  const [visitorName, setVisitorName] = useState("");
  const [visitDate, setVisitDate] = useState("This Saturday, 11:00 AM");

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
    const text = [
      `Hello Amigos Global Properties, I'd like to book an inspection via your website:`,
      ``,
      `• Property: ${property.title}`,
      `• Location: ${property.area}, Lagos`,
      `• Price: ${property.priceNgn} (${property.type})`,
      visitorName ? `• Name: ${visitorName}` : null,
      visitDate ? `• Preferred Time: ${visitDate}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  return (
    <div className="min-h-screen bg-[#090807] text-stone-100">
      {/* Subtle Preview Banner */}
      <div className="border-b border-amber-500/20 bg-amber-500/10 px-4 py-2 text-center text-xs text-amber-200">
        <span>
          Live preview concept built for <strong>Amigos Global Properties</strong> by{" "}
          <Link href="/hire" className="underline hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Launch on your custom domain in 48h
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-800/80 bg-[#090807]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-stone-950">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-white">
                Amigos Global Properties
              </p>
              <p className="text-[11px] text-amber-400">Lekki · Ikoyi · Victoria Island</p>
            </div>
          </div>

          <a
            href="#listings"
            className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-stone-950 transition-colors hover:bg-amber-400"
          >
            Browse Listings
          </a>
        </div>
      </header>

      {/* Hero + Search */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-10">
        <div className="rounded-3xl border border-stone-800 bg-gradient-to-br from-amber-500/10 via-[#12100d] to-[#090807] p-7 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Titles · Direct Lagos &amp; Diaspora Inspections
          </span>

          <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Curated Luxury Homes &amp; Shortlets in Lekki, Lagos.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-400 sm:text-base">
            Filter verified properties by neighborhood, compare specs instantly, and lock in a
            private physical or video inspection straight via WhatsApp.
          </p>

          {/* Search & Type Toggle */}
          <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search duplex, penthouse, Ikoyi, Lekki..."
                className="w-full rounded-xl border border-stone-800 bg-[#090807] py-3 pr-4 pl-10 text-sm text-white placeholder:text-stone-500 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-xl border border-stone-800 bg-[#090807] p-1">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setListingType(t)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    listingType === t
                      ? "bg-amber-500 text-stone-950"
                      : "text-stone-400 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Neighborhood Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {AREAS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setArea(a)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  area === a
                    ? "border-amber-400 bg-amber-500/20 text-amber-200"
                    : "border-stone-800 bg-[#090807] text-stone-400 hover:border-stone-700 hover:text-white"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section id="listings" className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            Featured Properties ({filtered.length})
          </h2>
          <span className="text-xs text-stone-400">Tap any card to book inspection</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <article
              key={property.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-800 bg-[#12100d] transition-colors hover:border-amber-500/40"
            >
              <div>
                {/* Architectural Visual Card Header */}
                <div
                  className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${property.accent} p-4`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-stone-950/80 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                      {property.type}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-stone-950/80 px-2.5 py-1 text-[11px] text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {property.titleDoc}
                    </span>
                  </div>

                  <div>
                    <p className="inline-flex items-center gap-1 text-xs text-stone-300">
                      <MapPin className="h-3.5 w-3.5 text-amber-400" />
                      {property.area}, Lagos
                    </p>
                    <p className="mt-1 text-2xl font-bold text-white">{property.priceNgn}</p>
                    <p className="text-[11px] text-stone-400">{property.priceSub}</p>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-semibold leading-snug text-white">
                    {property.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-4 border-y border-stone-800 py-2.5 text-xs text-stone-300">
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5 text-amber-400" />
                      {property.beds} Beds
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bath className="h-3.5 w-3.5 text-amber-400" />
                      {property.baths} Baths
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="h-3.5 w-3.5 text-amber-400" />
                      {property.sqm} sqm
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1 text-xs text-stone-400">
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-semibold text-stone-950 transition-colors hover:bg-amber-400 cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book Inspection</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Inspection Booking Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-stone-800 bg-[#12100d] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Schedule Inspection
                </p>
                <h3 className="mt-1 text-lg font-bold text-white">{selected.title}</h3>
                <p className="text-xs text-stone-400">
                  {selected.area}, Lagos · {selected.priceNgn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-stone-800 p-1.5 text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <label className="mb-1 block text-xs text-stone-300">Your Name</label>
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="e.g., Tunde Bakare"
                  className="w-full rounded-xl border border-stone-800 bg-[#090807] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-stone-300">
                  Preferred Inspection Day &amp; Time
                </label>
                <input
                  type="text"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full rounded-xl border border-stone-800 bg-[#090807] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <a
              href={buildWhatsAppLink(selected)}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Confirm Inspection on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
