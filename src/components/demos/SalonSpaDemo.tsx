"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Clock,
  Flower2,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { formatDemoPrice, type ClientDemoConfig } from "@/data/clientDemos";

interface Treatment {
  id: string;
  name: string;
  category: "Hair & Styling" | "Massage & Spa" | "Facials & Glow" | "Nails & Lashes";
  price: number;
  duration: string;
  durationMins: number;
  description: string;
  badge?: string;
}

const TREATMENTS: Treatment[] = [
  {
    id: "silk-press-install",
    name: "Signature Silk Press & Steam Treatment",
    category: "Hair & Styling",
    price: 38000,
    duration: "90 mins",
    durationMins: 90,
    description:
      "Deep botanical hydration steam, scalp detox massage, precision blow-dry, and mirror-shine silk press.",
    badge: "Client Favorite",
  },
  {
    id: "lace-frontal-install",
    name: "HD Lace Frontal Install & Custom Styling",
    category: "Hair & Styling",
    price: 55000,
    duration: "2 hrs",
    durationMins: 120,
    description:
      "Seamless hairline customization, protective braid-down, glueless melt, and signature waves or sleek bone-straight finish.",
    badge: "Red Carpet Ready",
  },
  {
    id: "swedish-calm-ritual",
    name: "Calm Essence Aromatherapy Massage",
    category: "Massage & Spa",
    price: 45000,
    duration: "75 mins",
    durationMins: 75,
    description:
      "Warm essential oil full-body massage with hot stone tension release and quiet candlelit suite recovery.",
    badge: "Most Booked",
  },
  {
    id: "deep-tissue-hammam",
    name: "Moroccan Hammam & Deep Tissue Ritual",
    category: "Massage & Spa",
    price: 85000,
    duration: "2 hrs",
    durationMins: 120,
    description:
      "Full black-soap steam exfoliation, rhassoul clay wrap, and restorative deep tissue bodywork.",
    badge: "Luxury Suite",
  },
  {
    id: "glass-skin-facial",
    name: "24K Hydra-Glow Glass Skin Facial",
    category: "Facials & Glow",
    price: 48000,
    duration: "60 mins",
    durationMins: 60,
    description:
      "Gentle enzyme resurfacing, ultrasonic pore extraction, hyaluronic cryo-infusion, and LED collagen therapy.",
    badge: "Instant Glow",
  },
  {
    id: "vitamin-c-peel",
    name: "Brightening Vitamin C & Dermaplaning Facial",
    category: "Facials & Glow",
    price: 42000,
    duration: "60 mins",
    durationMins: 60,
    description:
      "Removes dull surface texture, brightens hyperpigmentation, and leaves skin luminous under makeup or bare.",
  },
  {
    id: "biab-luxury-mani-pedi",
    name: "Luxury BIAB Manicure & Spa Jelly Pedicure",
    category: "Nails & Lashes",
    price: 28000,
    duration: "75 mins",
    durationMins: 75,
    description:
      "Cuticle perfection, strengthening Builder Gel finish, warm botanical soak, foot scrub, and reflexology.",
  },
  {
    id: "hybrid-lash-set",
    name: "Wispy Hybrid Lash Extensions & Brow Lamination",
    category: "Nails & Lashes",
    price: 35000,
    duration: "90 mins",
    durationMins: 90,
    description:
      "Featherlight custom lash mapping tailored to your eye shape paired with sculpted brow shaping.",
  },
];

const CATEGORIES = [
  "All",
  "Hair & Styling",
  "Massage & Spa",
  "Facials & Glow",
  "Nails & Lashes",
] as const;

const TIME_SLOTS = [
  "Today · 2:00 PM",
  "Tomorrow · 11:00 AM",
  "Tomorrow · 3:30 PM",
  "This Friday · 1:00 PM",
  "This Saturday · 10:30 AM",
];

export function SalonSpaDemo({ client }: { client: ClientDemoConfig }) {
  const currency = client.currency ?? "NGN";
  const city = client.city ?? "Lagos";
  const usesEmail = !client.phone && Boolean(client.email);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [bag, setBag] = useState<Record<string, number>>({ "swedish-calm-ritual": 1 });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [therapistNote, setTherapistNote] = useState("");

  const filtered = useMemo(() => {
    return category === "All"
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === category);
  }, [category]);

  function updateQty(id: string, delta: number) {
    setBag((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  const bookedItems = TREATMENTS.filter((t) => (bag[t.id] ?? 0) > 0).map((t) => ({
    ...t,
    qty: bag[t.id],
  }));

  const totalCount = bookedItems.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = bookedItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const totalMins = bookedItems.reduce((sum, i) => sum + i.durationMins * i.qty, 0);

  function buildBookingActionUrl() {
    const lines = bookedItems.map(
      (i) =>
        `• ${i.name} ×${i.qty} (${i.duration}) — ${formatDemoPrice(i.price * i.qty, currency)}`,
    );
    const msg = [
      `Hello ${client.brandName}! I'd like to book an appointment:`,
      ``,
      ...lines,
      ``,
      `Estimated Total: ${formatDemoPrice(totalPrice, currency)} (~${totalMins} mins)`,
      `Preferred Slot: ${timeSlot}`,
      guestName ? `Guest Name: ${guestName}` : null,
      therapistNote ? `Preferences / Note: ${therapistNote}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    if (usesEmail && client.email) {
      return `mailto:${client.email}?subject=${encodeURIComponent(
        `Appointment Booking — ${client.brandName}`,
      )}&body=${encodeURIComponent(msg)}`;
    }
    return `https://wa.me/${client.phone}?text=${encodeURIComponent(msg)}`;
  }

  return (
    <div className="min-h-screen bg-[#FBF8F4] text-[#241E1A]">
      {/* Subtle Top Preview Strip */}
      <div className="bg-[#241E1A] px-4 py-2 text-center text-[11px] text-[#EADFD3]">
        <span>
          Custom salon &amp; spa booking preview built for{" "}
          <strong>{client.brandName}</strong> by{" "}
          <Link href="/hire" className="underline text-[#D9A78C] hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Launch with your real treatment menu in 3–5 days
        </span>
      </div>

      {/* Serene Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#EAE0D5] bg-[#FBF8F4]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B58468] text-white shadow-sm">
              <Flower2 className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-lg font-bold leading-none text-[#241E1A]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {client.shortName}
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-[#8C6D59]">
                {client.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#241E1A] px-4 py-2.5 text-xs font-semibold text-[#FBF8F4] shadow-md transition-transform hover:scale-[1.02] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D9A78C]" />
            <span>
              Booking Bag ({totalCount}) · {formatDemoPrice(totalPrice, currency)}
            </span>
          </button>
        </div>
      </header>

      {/* Split Editorial Sanctuary Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-8 pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2D4C6] bg-[#F4ECE3] px-3.5 py-1.5 text-xs font-medium text-[#8C5A41]">
              <Sparkles className="h-3.5 w-3.5 text-[#B58468]" />
              <span>{client.brandName} · Private Luxury Wellness</span>
            </div>

            <h1
              className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-[#241E1A] sm:text-6xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Hair, Glow &amp; Tranquility — Booked in 30 Seconds.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5F5046]">
              Explore transparent treatment pricing, pair your salon &amp; spa rituals together,
              and lock in your preferred {city} time slot{" "}
              {usesEmail ? "straight by email" : "straight to WhatsApp"} with zero back-and-forth.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#treatments"
                className="inline-flex items-center gap-2 rounded-full bg-[#B58468] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#B58468]/25 transition-all hover:bg-[#9C6C51]"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#D8C9BA] bg-white px-5 py-3.5 text-sm font-semibold text-[#241E1A] transition-colors hover:border-[#241E1A] cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#B58468]" />
                <span>Book Appointment ({totalCount})</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#EAE0D5] pt-6 text-xs text-[#5F5046]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Star className="h-4 w-4 fill-[#D4A054] text-[#D4A054]" />
                4.9 / 5 Client Sanctuary Rating
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="h-4 w-4 text-[#B58468]" />
                {client.location}
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-[#E6DACD] shadow-2xl shadow-[#241E1A]/10">
              <Image
                src="/demos/spa/hero-spa.jpg"
                alt={`${client.brandName} Luxury Spa Sanctuary`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241E1A]/50 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-[#EAE0D5] bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-6 sm:right-auto sm:w-72">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B58468]">
                Signature Sanctuary Ritual
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#241E1A]">
                Calm Essence Aromatherapy Massage
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-bold text-[#241E1A]">
                  {formatDemoPrice(45000, currency)} · 75 mins
                </span>
                <button
                  type="button"
                  onClick={() => {
                    updateQty("swedish-calm-ritual", 1);
                    setDrawerOpen(true);
                  }}
                  className="rounded-full bg-[#241E1A] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#B58468] cursor-pointer"
                >
                  + Add
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Menu */}
      <section id="treatments" className="mx-auto max-w-6xl px-5 pt-10 pb-28">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EAE0D5] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B58468]">
              {client.brandName} Menu
            </p>
            <h2
              className="mt-1 text-3xl font-bold text-[#241E1A] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Curated Beauty &amp; Spa Treatments
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? "bg-[#241E1A] text-[#FBF8F4] shadow-sm"
                    : "border border-[#E2D4C6] bg-white text-[#5F5046] hover:border-[#241E1A] hover:text-[#241E1A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((item) => {
            const qty = bag[item.id] ?? 0;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-[#EAE0D5] bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B58468]">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="rounded-full bg-[#F4ECE3] px-2.5 py-0.5 text-[11px] font-semibold text-[#8C5A41]">
                          {item.badge}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#EAE0D5] px-2.5 py-0.5 text-[11px] font-medium text-[#5F5046]">
                        <Clock className="h-3 w-3 text-[#B58468]" />
                        {item.duration}
                      </span>
                    </div>
                  </div>

                  <h3
                    className="mt-2.5 text-xl font-bold text-[#241E1A]"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  >
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5F5046]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F2EAE0] pt-4">
                  <span className="text-lg font-bold text-[#241E1A]">
                    {formatDemoPrice(item.price, currency)}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#B58468] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9C6C51] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add to Booking</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#B58468]/40 bg-[#FBF8F4] px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-full p-1 text-[#241E1A] hover:bg-[#EAE0D5] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label={`Add ${item.name}`}
                        className="rounded-full p-1 text-[#241E1A] hover:bg-[#EAE0D5] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sticky Bottom Appointment Bar */}
      {totalCount > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-30 mx-auto max-w-xl px-4">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex w-full items-center justify-between rounded-full bg-[#241E1A] px-5 py-3.5 text-sm font-semibold text-[#FBF8F4] shadow-2xl shadow-black/25 transition-transform hover:scale-[1.01] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B58468] text-xs font-bold text-white">
                {totalCount}
              </span>
              <span>Confirm Appointment (~{totalMins} mins)</span>
            </span>
            <span className="text-[#D9A78C]">{formatDemoPrice(totalPrice, currency)} →</span>
          </button>
        </div>
      )}

      {/* Slide-Over Appointment Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#FBF8F4] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EAE0D5] px-6 py-4">
              <div>
                <h2
                  className="text-xl font-bold text-[#241E1A]"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  Your {client.shortName} Booking
                </h2>
                <p className="text-[11px] text-[#8C6D59]">
                  Estimated session time: ~{totalMins} mins
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close appointment drawer"
                className="rounded-full border border-[#E2D4C6] p-1.5 text-[#5F5046] hover:text-[#241E1A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {bookedItems.length === 0 ? (
                <p className="py-16 text-center text-sm text-[#8C6D59]">
                  Your booking list is empty. Add hair, massage, facial, or nail treatments first.
                </p>
              ) : (
                <div className="space-y-4">
                  {bookedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#EAE0D5] bg-white p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#241E1A]">{item.name}</p>
                        <p className="text-xs font-semibold text-[#B58468]">
                          {item.duration} · {formatDemoPrice(item.price * item.qty, currency)}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE0D5] bg-[#FBF8F4] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="p-1 text-[#241E1A] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-bold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="p-1 text-[#241E1A] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-3 border-t border-[#EAE0D5] pt-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5F5046]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g., Amaka Obi"
                        className="w-full rounded-xl border border-[#E2D4C6] bg-white px-3.5 py-2.5 text-sm text-[#241E1A] focus:border-[#B58468] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-[#5F5046]">
                        <Calendar className="h-3.5 w-3.5 text-[#B58468]" />
                        <span>Preferred Day &amp; Time Slot</span>
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full rounded-xl border border-[#E2D4C6] bg-white px-3.5 py-2.5 text-sm text-[#241E1A] focus:border-[#B58468] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5F5046]">
                        Stylist / Therapist Preference (optional)
                      </label>
                      <input
                        type="text"
                        value={therapistNote}
                        onChange={(e) => setTherapistNote(e.target.value)}
                        placeholder="e.g., Quiet suite, warm lavender oil, bridal prep"
                        className="w-full rounded-xl border border-[#E2D4C6] bg-white px-3.5 py-2.5 text-sm text-[#241E1A] focus:border-[#B58468] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {bookedItems.length > 0 && (
              <div className="border-t border-[#EAE0D5] bg-white px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-[#5F5046]">Appointment Total</span>
                  <span className="text-xl font-bold text-[#241E1A]">
                    {formatDemoPrice(totalPrice, currency)}
                  </span>
                </div>

                <a
                  href={buildBookingActionUrl()}
                  target={usesEmail ? undefined : "_blank"}
                  rel={usesEmail ? undefined : "noreferrer"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0E1A12] shadow-lg transition-colors hover:bg-[#1FB858]"
                >
                  {usesEmail ? <Mail className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
                  <span>
                    {usesEmail ? "Confirm Booking via Email" : "Confirm Booking on WhatsApp"}
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
