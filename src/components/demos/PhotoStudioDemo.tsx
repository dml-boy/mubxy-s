"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Aperture,
  ArrowUpRight,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { formatDemoPrice, type ClientDemoConfig } from "@/data/clientDemos";

interface ShootPackage {
  id: string;
  title: string;
  category:
    | "Editorial Portraits"
    | "Weddings & Pre-Wedding"
    | "Brand & Commercial"
    | "Birthday & Studio";
  price: number;
  duration: string;
  retouchedCount: string;
  turnaround: string;
  outfits: string;
  image: string;
  description: string;
  badge?: string;
}

const PACKAGES: ShootPackage[] = [
  {
    id: "editorial-signature",
    title: "Signature Editorial Portrait Session",
    category: "Editorial Portraits",
    price: 75000,
    duration: "90 mins",
    retouchedCount: "10 High-End Retouched",
    turnaround: "48 hrs",
    outfits: "3 Looks",
    image: "/demos/photo/hero-studio.jpg",
    description:
      "Directed lighting, creative styling guidance, bespoke seamless backdrops, and magazine-grade skin retouching.",
    badge: "Studio Bestseller",
  },
  {
    id: "birthday-luxury",
    title: "Luxury Milestone & Birthday Shoot",
    category: "Birthday & Studio",
    price: 95000,
    duration: "2 hrs",
    retouchedCount: "15 Retouched + All Soft Copies",
    turnaround: "48 hrs",
    outfits: "4 Looks + Props",
    image: "/demos/photo/hero-studio.jpg",
    description:
      "Full champagne studio set, confetti/floral styling option, dedicated lighting assistant, and rush sneak peeks.",
    badge: "Same-Week Delivery",
  },
  {
    id: "pre-wedding-royale",
    title: "Royal Pre-Wedding & Couples Collection",
    category: "Weddings & Pre-Wedding",
    price: 185000,
    duration: "3 hrs",
    retouchedCount: "25 Fine-Art Retouched",
    turnaround: "72 hrs",
    outfits: "4 Outfits (Studio + Outdoor)",
    image: "/demos/photo/commercial-set.jpg",
    description:
      "Story-driven couples direction with studio wardrobe changes plus optional golden-hour outdoor Lagos shoot.",
    badge: "Most Booked",
  },
  {
    id: "wedding-full-day",
    title: "White Wedding & Traditional Full Coverage",
    category: "Weddings & Pre-Wedding",
    price: 350000,
    duration: "Full Day",
    retouchedCount: "250+ Curated Gallery + Photobook",
    turnaround: "5 Days Sneak Peek",
    outfits: "2 Lead Photographers",
    image: "/demos/photo/hero-studio.jpg",
    description:
      "Dual-photographer editorial coverage from morning prep through after-party, private online gallery & luxury print box.",
  },
  {
    id: "brand-lookbook",
    title: "Fashion Lookbook & Product Campaign",
    category: "Brand & Commercial",
    price: 140000,
    duration: "3 hrs",
    retouchedCount: "20 E-Commerce & Campaign Finals",
    turnaround: "72 hrs",
    outfits: "Up to 10 SKUs / Looks",
    image: "/demos/photo/commercial-set.jpg",
    description:
      "Crisp commercial color accuracy, tethered client review on set, and aspect-ratio exports ready for web & billboards.",
    badge: "Commercial Tethered",
  },
  {
    id: "executive-headshot",
    title: "Executive & Corporate Headshot Suite",
    category: "Editorial Portraits",
    price: 45000,
    duration: "45 mins",
    retouchedCount: "5 LinkedIn & Press Finals",
    turnaround: "24 hrs",
    outfits: "2 Looks",
    image: "/demos/photo/hero-studio.jpg",
    description:
      "Confident, natural corporate portraiture with guided posing, instant image selection, and 24-hour digital delivery.",
  },
];

const CATEGORIES = [
  "All",
  "Editorial Portraits",
  "Weddings & Pre-Wedding",
  "Brand & Commercial",
  "Birthday & Studio",
] as const;

export function PhotoStudioDemo({ client }: { client: ClientDemoConfig }) {
  const currency = client.currency ?? "NGN";
  const city = client.city ?? "Lagos";
  const onLocationLabel = `On-Location (+${formatDemoPrice(25000, currency)})`;
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selected, setSelected] = useState<ShootPackage | null>(null);
  const [shootMode, setShootMode] = useState<"studio" | "location">("studio");
  const [clientName, setClientName] = useState("");
  const [shootDate, setShootDate] = useState("This Saturday, 1:00 PM");
  const [moodNote, setMoodNote] = useState("");

  const filtered = useMemo(() => {
    return category === "All"
      ? PACKAGES
      : PACKAGES.filter((item) => item.category === category);
  }, [category]);

  function getTotalEstimate(pkg: ShootPackage) {
    return pkg.price + (shootMode === "location" ? 25000 : 0);
  }

  function buildWhatsAppLink(pkg: ShootPackage) {
    const total = getTotalEstimate(pkg);
    const setupLabel = shootMode === "location" ? onLocationLabel : "In-Studio Session";
    const lines = [
      `Hello ${client.brandName}! I'd like to book a photography session:`,
      ``,
      `• Package: ${pkg.title}`,
      `• Setup: ${setupLabel}`,
      `• Estimated Investment: ${formatDemoPrice(total, currency)}`,
      `• Studio Location: ${client.location}`,
      clientName ? `• Name: ${clientName}` : null,
      shootDate ? `• Preferred Date/Time: ${shootDate}` : null,
      moodNote ? `• Concept / Outfit Notes: ${moodNote}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${client.phone}?text=${encodeURIComponent(lines)}`;
  }

  return (
    <div className="min-h-screen bg-[#0A0A09] text-[#F5F0E6]">
      {/* Preview Attribution */}
      <div className="border-b border-white/10 bg-[#131210] px-4 py-2 text-center text-[11px] text-[#CFC6B8]">
        <span>
          Custom studio portfolio preview built for{" "}
          <strong className="text-white">{client.brandName}</strong> by{" "}
          <Link href="/hire" className="underline text-[#D4B483] hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Launch with your real gallery in 3–4 days
        </span>
      </div>

      {/* Editorial Studio Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A0A09]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D4B483]/40 bg-[#151412] text-[#D4B483]">
              <Aperture className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-xl font-bold leading-none tracking-tight text-[#F5F0E6]"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                {client.shortName}
              </p>
              <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4B483]">
                {client.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#packages"
              className="hidden text-xs font-medium text-[#C5BCB0] hover:text-white sm:inline"
            >
              Rate Card
            </a>
            <button
              type="button"
              onClick={() => setSelected(PACKAGES[0])}
              className="rounded-full bg-[#D4B483] px-4 py-2 text-xs font-bold text-[#0A0A09] transition-colors hover:bg-[#E5CA9E] cursor-pointer"
            >
              Book a Shoot
            </button>
          </div>
        </div>
      </header>

      {/* Full-Bleed Dark Editorial Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#12110F] shadow-2xl">
          <div className="relative h-[430px] sm:h-[490px]">
            <Image
              src="/demos/photo/hero-studio.jpg"
              alt={`${client.brandName} ${city} Photography Studio Lighting`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-[#0A0A09]/55 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-11">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B483]/45 bg-[#0A0A09]/75 px-3.5 py-1 text-[11px] font-semibold text-[#E8CFA6] backdrop-blur-md">
                <Camera className="h-3.5 w-3.5" />
                {client.brandName} · Portraits, Weddings &amp; Campaigns
              </span>

              <h1
                className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.04] text-white sm:text-6xl"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Editorial Visuals Crafted Under Studio Light.
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#CFC6B8]">
                Clients view your shoot packages, compare retouching &amp; turnaround specs, and
                lock in their studio slot straight to your WhatsApp — zero DM price-list delays.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(PACKAGES[0])}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4B483] px-6 py-3 text-xs font-bold text-[#0A0A09] transition-colors hover:bg-[#E5CA9E] cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Reserve Session Slot</span>
                </button>
                <a
                  href="#packages"
                  className="rounded-full border border-white/20 bg-black/50 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm hover:border-[#D4B483]"
                >
                  View Rate Card ({PACKAGES.length})
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Standards Strip */}
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="grid gap-4 border-y border-white/10 py-5 text-xs text-[#C5BCB0] sm:grid-cols-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-[#D4B483]" />
            <span>Tethered Capture &amp; Live Wardrobe Direction</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#D4B483]" />
            <span>Guaranteed 24h–72h Retouched Gallery Delivery</span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-[#D4B483]" />
            <span>{client.location} · Studio &amp; Location Teams</span>
          </div>
        </div>
      </section>

      {/* Packages & Rate Card Grid */}
      <section id="packages" className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4B483]">
              {client.brandName} Rate Card
            </p>
            <h2
              className="mt-1 text-3xl font-bold text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Photography Packages ({filtered.length})
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#D4B483] text-[#0A0A09]"
                    : "border border-white/15 bg-[#12110F] text-[#C5BCB0] hover:border-white/35 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => (
            <article
              key={pkg.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#12110F] transition-all hover:-translate-y-0.5 hover:border-[#D4B483]/45"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#181613]">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md bg-[#0A0A09]/85 px-2.5 py-1 text-[11px] font-semibold text-[#D4B483] backdrop-blur-sm">
                      {pkg.duration}
                    </span>
                    {pkg.badge && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0A0A09]">
                        <CheckCircle2 className="h-3 w-3 text-[#8E6A32]" />
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute right-4 bottom-3 left-4">
                    <p className="text-[11px] uppercase tracking-wider text-[#D4B483]">
                      {pkg.category}
                    </p>
                    <p className="mt-0.5 text-2xl font-bold text-white">
                      {formatDemoPrice(pkg.price, currency)}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <h3
                    className="text-xl font-bold leading-snug text-white"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#AFA699]">{pkg.description}</p>

                  <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-[#DFD7CA]">
                    <p>• {pkg.retouchedCount}</p>
                    <p>• {pkg.outfits}</p>
                    <p>• Delivery: {pkg.turnaround}</p>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => setSelected(pkg)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4B483] px-4 py-3 text-xs font-bold text-[#0A0A09] transition-colors hover:bg-[#E8CFA6] cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book This Package</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Shoot Booking Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#141310] text-[#F5F0E6] shadow-2xl"
          >
            <div className="relative h-40 bg-[#0A0A09]">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="512px"
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141310] to-transparent" />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close booking modal"
                className="absolute top-3 right-3 rounded-full bg-black/70 p-1.5 text-white hover:bg-black cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute right-5 bottom-3 left-5">
                <p className="text-[11px] uppercase tracking-wider text-[#D4B483]">
                  {selected.category} · {selected.duration}
                </p>
                <h3
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  {selected.title}
                </h3>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0A09] p-3.5">
                <div>
                  <p className="text-xs text-[#AFA699]">Estimated Session Fee</p>
                  <p className="text-xl font-bold text-white">
                    {formatDemoPrice(getTotalEstimate(selected), currency)}
                  </p>
                </div>
                <span className="rounded-md bg-[#D4B483]/15 px-2.5 py-1 text-[11px] font-semibold text-[#D4B483]">
                  {selected.turnaround} turnaround
                </span>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "studio" as const, label: "In-Studio Session" },
                    { id: "location" as const, label: onLocationLabel },
                  ]
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setShootMode(mode.id)}
                    className={`rounded-lg border py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      shootMode === mode.id
                        ? "border-[#D4B483] bg-[#D4B483] text-[#0A0A09]"
                        : "border-white/15 bg-[#0A0A09] text-[#CFC6B8]"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your Name (e.g., Damilola Adebayo)"
                  className="w-full rounded-lg border border-white/15 bg-[#0A0A09] px-3.5 py-2.5 text-sm text-white placeholder:text-[#706A60] focus:border-[#D4B483] focus:outline-none"
                />
                <input
                  type="text"
                  value={shootDate}
                  onChange={(e) => setShootDate(e.target.value)}
                  placeholder="Preferred Date & Time"
                  className="w-full rounded-lg border border-white/15 bg-[#0A0A09] px-3.5 py-2.5 text-sm text-white placeholder:text-[#706A60] focus:border-[#D4B483] focus:outline-none"
                />
                <input
                  type="text"
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                  placeholder="Backdrop color, outfits, or shoot mood (optional)"
                  className="w-full rounded-lg border border-white/15 bg-[#0A0A09] px-3.5 py-2.5 text-sm text-white placeholder:text-[#706A60] focus:border-[#D4B483] focus:outline-none"
                />
              </div>

              <a
                href={buildWhatsAppLink(selected)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#0A150E] transition-colors hover:bg-[#1FB858]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Session on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
