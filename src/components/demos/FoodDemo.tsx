"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  ChefHat,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Utensils,
  X,
} from "lucide-react";
import { formatDemoPrice, type ClientDemoConfig } from "@/data/clientDemos";

interface MenuItem {
  id: string;
  name: string;
  category: "Small Chops" | "Cakes & Pastries" | "Event Trays" | "Drinks";
  price: number;
  portion: string;
  prepTime: string;
  description: string;
  image: string;
  badge?: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "royal-chops-box",
    name: "Royal Small Chops Platter",
    category: "Small Chops",
    price: 18500,
    portion: "Feeds 3–4",
    prepTime: "45 mins",
    description:
      "Golden puff-puff, crispy beef samosas, vegetable spring rolls, peppered gizzard & glazed wings.",
    image: "/demos/crave/hero-feast.jpg",
    badge: "House Favorite",
  },
  {
    id: "meatpie-box",
    name: "Flaky Butter Meat Pies (Box of 6)",
    category: "Cakes & Pastries",
    price: 12000,
    portion: "6 Large Pies",
    prepTime: "Same-Day",
    description:
      "Rich shortcrust pastry generously filled with slow-simmered spiced minced beef, potatoes & carrots.",
    image: "/demos/crave/pastries.jpg",
    badge: "Freshly Baked",
  },
  {
    id: "bento-cake",
    name: "Signature Red Velvet Bento Cake",
    category: "Cakes & Pastries",
    price: 16000,
    portion: "5-inch Cake",
    prepTime: "2 hrs",
    description:
      "Velvety cocoa sponge layered with whipped cream cheese swirls, crumbs & custom celebration topper.",
    image: "/demos/crave/pastries.jpg",
    badge: "Same-Day Gift",
  },
  {
    id: "jollof-party-tray",
    name: "Smoky Firewood Party Jollof & Chicken",
    category: "Event Trays",
    price: 55000,
    portion: "2.5L Tray · Feeds 8–10",
    prepTime: "2 hrs",
    description:
      "Authentic smoky Lagos jollof served with char-grilled peppered chicken & sweet golden dodo.",
    image: "/demos/crave/jollof-asun.jpg",
    badge: "Event Bestseller",
  },
  {
    id: "asun-tray",
    name: "Spicy Charred Asun & Dodo Tray",
    category: "Event Trays",
    price: 48000,
    portion: "2L Tray · Feeds 6–8",
    prepTime: "90 mins",
    description:
      "Tender smoky goat meat tossed in habanero pepper sauce with caramelized onions and plantain.",
    image: "/demos/crave/jollof-asun.jpg",
  },
  {
    id: "chicken-pie-box",
    name: "Creamy Chicken & Sausage Roll Mix",
    category: "Cakes & Pastries",
    price: 14500,
    portion: "8 Pieces",
    prepTime: "Same-Day",
    description:
      "Four herb-infused creamy chicken pies paired with four crisp golden sausage rolls.",
    image: "/demos/crave/pastries.jpg",
  },
  {
    id: "parfait-pack",
    name: "Greek Yogurt & Berry Granola Parfait",
    category: "Cakes & Pastries",
    price: 11000,
    portion: "2 × 350ml Jars",
    prepTime: "30 mins",
    description:
      "Thick probiotic yogurt layered with toasted honey oat granola, fresh strawberries & blueberries.",
    image: "/demos/crave/drinks-parfait.jpg",
  },
  {
    id: "zobo-pack",
    name: "Spiced Pineapple Zobo (Chilled Bottles)",
    category: "Drinks",
    price: 9500,
    portion: "4 × 500ml",
    prepTime: "Ready Chilled",
    description:
      "Natural hibiscus flower brewed with fresh pineapple, ginger & cloves — zero refined sugar.",
    image: "/demos/crave/drinks-parfait.jpg",
    badge: "Zero Sugar",
  },
];

const CATEGORIES = ["All", "Small Chops", "Cakes & Pastries", "Event Trays", "Drinks"] as const;
const DELIVERY_AREAS = [
  "Lekki Phase 1",
  "Victoria Island",
  "Ikoyi",
  "Ikeja / GRA",
  "Yaba / Surulere",
];

export function FoodDemo({ client }: { client: ClientDemoConfig }) {
  const currency = client.currency ?? "NGN";
  const city = client.city ?? "Lagos";
  const deliveryAreas = client.deliveryAreas ?? DELIVERY_AREAS;
  const isCakeFocused = client.defaultCategory === "Cakes & Pastries";
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>(
    client.defaultCategory ?? "All",
  );
  const [cart, setCart] = useState<Record<string, number>>({
    [isCakeFocused ? "bento-cake" : "royal-chops-box"]: 1,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [area, setArea] = useState(deliveryAreas[0]);
  const [deliveryNote, setDeliveryNote] = useState("");
  const [eventGuests, setEventGuests] = useState("50 Guests");

  const filtered = useMemo(() => {
    return category === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);
  }, [category]);

  function updateQty(id: string, delta: number) {
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  const cartItems = MENU_ITEMS.filter((i) => (cart[i.id] ?? 0) > 0).map((i) => ({
    ...i,
    qty: cart[i.id],
  }));

  const totalCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  function buildWhatsAppOrderUrl() {
    const lines = cartItems.map(
      (i) => `• ${i.name} ×${i.qty} — ${formatDemoPrice(i.price * i.qty, currency)}`,
    );
    const message = [
      `Hello ${client.brandName}! I'd like to place an order:`,
      ``,
      ...lines,
      ``,
      `Order Subtotal: ${formatDemoPrice(subtotal, currency)}`,
      `Delivery Area: ${area}`,
      customerName ? `Customer Name: ${customerName}` : null,
      deliveryNote ? `Note: ${deliveryNote}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${client.phone}?text=${encodeURIComponent(message)}`;
  }

  const cateringUrl = `https://wa.me/${client.phone}?text=${encodeURIComponent(
    `Hello ${client.brandName}! I'd like an event catering quote for ${eventGuests} in ${city}.`,
  )}`;

  const featuredItem = isCakeFocused ? MENU_ITEMS[2] : MENU_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1C1411]">
      {/* Subtle Top Preview Strip */}
      <div className="bg-[#1C1411] px-4 py-2 text-center text-[11px] text-[#E6D9C8]">
        <span>
          Custom storefront preview built for <strong>{client.brandName}</strong> by{" "}
          <Link href="/hire" className="underline text-[#F4B886] hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Ready to launch with your real photos in 3–4 days
        </span>
      </div>

      {/* Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#E6DDD0] bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C2412D] text-[#FAF6F0] shadow-sm">
              <ChefHat className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-lg font-bold leading-none text-[#1C1411]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {client.shortName}
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-[#7A6557]">
                {client.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#catering"
              className="hidden text-xs font-semibold text-[#5C493E] transition-colors hover:text-[#C2412D] sm:inline"
            >
              Event Catering
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C1411] px-4 py-2.5 text-xs font-semibold text-[#FAF6F0] shadow-md transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#F4B886]" />
              <span>
                Bag ({totalCount}) · {formatDemoPrice(subtotal, currency)}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Split Editorial Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C2] bg-[#F2E9DD] px-3.5 py-1.5 text-xs font-medium text-[#8C2D1E]">
              <Flame className="h-3.5 w-3.5 text-[#C2412D]" />
              <span>{client.brandName} · Freshly Prepared in {city}</span>
            </div>

            <h1
              className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-[#1C1411] sm:text-6xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {isCakeFocused
                ? "Signature Cakes, Pastries & Platters — Straight to Your Door."
                : "Gourmet Small Chops, Pastries & Trays — Straight to Your Door."}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C493E]">
              No waiting hours for DM price lists. Customers pick platters, cakes, or party trays
              from {client.brandName} and send an itemized order straight to your WhatsApp in 30
              seconds.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#C2412D] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#C2412D]/20 transition-all hover:bg-[#A63523]"
              >
                <span>Order Today&apos;s Menu</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C5B4] bg-white px-5 py-3.5 text-sm font-semibold text-[#1C1411] transition-colors hover:border-[#1C1411] cursor-pointer"
              >
                <span>View Order Bag ({totalCount})</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#E6DDD0] pt-6 text-xs text-[#5C493E]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Star className="h-4 w-4 fill-[#D99B26] text-[#D99B26]" />
                4.9 / 5 from 300+ {city} orders
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="h-4 w-4 text-[#C2412D]" />
                {city === "Lagos" ? "Same-Day Island & Mainland Dispatch" : "Same-Day Local Dispatch"}
              </span>
            </div>
          </div>

          {/* Hero Editorial Food Photo */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-[#E2D6C7] shadow-2xl shadow-[#1C1411]/10">
              <Image
                src={isCakeFocused ? "/demos/crave/pastries.jpg" : "/demos/crave/hero-feast.jpg"}
                alt={`${client.brandName} ${city} Gourmet Menu`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Floating Order Proof Card */}
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-[#E6DDD0] bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-6 sm:right-auto sm:w-72">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C2412D]">
                Most Ordered Today
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#1C1411]">{featuredItem.name}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-bold text-[#1C1411]">
                  {formatDemoPrice(featuredItem.price, currency)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    updateQty(featuredItem.id, 1);
                    setDrawerOpen(true);
                  }}
                  className="rounded-full bg-[#1C1411] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#C2412D] cursor-pointer"
                >
                  + Quick Add
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="mx-auto max-w-6xl px-5 pt-10 pb-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6DDD0] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2412D]">
              {client.brandName} Menu
            </p>
            <h2
              className="mt-1 text-3xl font-bold text-[#1C1411] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Tap &amp; Build Your Box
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
                    ? "bg-[#1C1411] text-[#FAF6F0] shadow-sm"
                    : "border border-[#DFD2C2] bg-white text-[#5C493E] hover:border-[#1C1411] hover:text-[#1C1411]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Photo-Rich Menu Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DDD0] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F2E9DD]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {item.badge && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#1C1411]/90 px-3 py-1 text-[11px] font-semibold text-[#FAF6F0] backdrop-blur-sm">
                        {item.badge}
                      </span>
                    )}
                    <span className="absolute right-3 bottom-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#5C493E]">
                      {item.prepTime}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#C2412D]">
                      <span>{item.category}</span>
                      <span className="text-[#8A7364]">{item.portion}</span>
                    </div>
                    <h3
                      className="mt-1.5 text-xl font-bold text-[#1C1411]"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C493E]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#F0E8DC] px-5 py-4">
                  <span className="text-lg font-bold text-[#1C1411]">
                    {formatDemoPrice(item.price, currency)}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C2412D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A63523] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add to Order</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#C2412D]/30 bg-[#FAF6F0] px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="rounded-full p-1 text-[#1C1411] hover:bg-[#E6DDD0] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-[#1C1411]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="rounded-full p-1 text-[#1C1411] hover:bg-[#E6DDD0] cursor-pointer"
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

      {/* Event & Corporate Catering Banner */}
      <section id="catering" className="mx-auto max-w-6xl px-5 pb-28">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-[#1C1411] p-7 text-[#FAF6F0] sm:p-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4B886]">
              <Utensils className="h-3.5 w-3.5" /> Birthdays · Bridal Showers · Office Lunches
            </span>
            <h2
              className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Planning a {city} Event? Book {client.brandName} Early.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#D7C9B8]">
              From intimate 20-guest celebrations to 200-guest corporate pop-ups, get custom trays
              and signature packaging delivered hot on time.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-full border border-[#3B2D26] bg-[#291E19] p-1">
                {["20 Guests", "50 Guests", "100+ Guests"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setEventGuests(g)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      eventGuests === g
                        ? "bg-[#F4B886] text-[#1C1411]"
                        : "text-[#D7C9B8] hover:text-white"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <a
                href={cateringUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#0E1A12] transition-colors hover:bg-[#1FB858]"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Request {eventGuests} Quote on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#3B2D26]">
            <Image
              src="/demos/crave/jollof-asun.jpg"
              alt="Smoky Party Jollof Catering Tray"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Sticky Bottom Checkout Bar */}
      {totalCount > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-30 mx-auto max-w-xl px-4">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex w-full items-center justify-between rounded-full bg-[#1C1411] px-5 py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-2xl shadow-black/30 transition-transform hover:scale-[1.01] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C2412D] text-xs font-bold text-white">
                {totalCount}
              </span>
              <span>Review Order &amp; Checkout</span>
            </span>
            <span className="text-[#F4B886]">{formatDemoPrice(subtotal, currency)} →</span>
          </button>
        </div>
      )}

      {/* Slide-Over Order Bag Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#FAF6F0] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E6DDD0] px-6 py-4">
              <h2
                className="text-xl font-bold text-[#1C1411]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Your {client.shortName} Order
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close order bag"
                className="rounded-full border border-[#DFD2C2] p-1.5 text-[#5C493E] hover:text-[#1C1411] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartItems.length === 0 ? (
                <p className="py-16 text-center text-sm text-[#7A6557]">
                  Your bag is empty. Add pastries, platters, or drinks from the menu.
                </p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#1C1411]">{item.name}</p>
                        <p className="text-xs font-semibold text-[#C2412D]">
                          {formatDemoPrice(item.price * item.qty, currency)}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD0] bg-[#FAF6F0] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="p-1 text-[#1C1411] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-bold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="p-1 text-[#1C1411] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-3 border-t border-[#E6DDD0] pt-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C493E]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Chisom"
                        className="w-full rounded-xl border border-[#DFD2C2] bg-white px-3.5 py-2.5 text-sm text-[#1C1411] focus:border-[#C2412D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-[#5C493E]">
                        <MapPin className="h-3.5 w-3.5 text-[#C2412D]" />
                        <span>{city} Delivery Area</span>
                      </label>
                      <select
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full rounded-xl border border-[#DFD2C2] bg-white px-3.5 py-2.5 text-sm text-[#1C1411] focus:border-[#C2412D] focus:outline-none"
                      >
                        {deliveryAreas.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C493E]">
                        Cake Message / Delivery Note (optional)
                      </label>
                      <input
                        type="text"
                        value={deliveryNote}
                        onChange={(e) => setDeliveryNote(e.target.value)}
                        placeholder="e.g., Deliver before 2 PM, write 'Happy Birthday!'"
                        className="w-full rounded-xl border border-[#DFD2C2] bg-white px-3.5 py-2.5 text-sm text-[#1C1411] focus:border-[#C2412D] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-[#E6DDD0] bg-white px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-[#5C493E]">Order Subtotal</span>
                  <span className="text-xl font-bold text-[#1C1411]">
                    {formatDemoPrice(subtotal, currency)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0E1A12] shadow-lg transition-colors hover:bg-[#1FB858]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order to WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
