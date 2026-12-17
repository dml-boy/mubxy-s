"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChefHat,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  category: "Small Chops" | "Cakes & Pastries" | "Event Trays" | "Drinks";
  price: number;
  portion: string;
  description: string;
  badge?: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "royal-chops-box",
    name: "Royal Small Chops Platter",
    category: "Small Chops",
    price: 18500,
    portion: "Feeds 3–4",
    description: "Puff-puff, spring rolls, samosas, peppered gizzard & crispy chicken wings.",
    badge: "Bestseller",
  },
  {
    id: "meatpie-box",
    name: "Flaky Butter Meat Pies (Box of 6)",
    category: "Cakes & Pastries",
    price: 12000,
    portion: "6 Large Pies",
    description: "Rich shortcrust pastry stuffed with seasoned minced beef, potatoes & carrots.",
  },
  {
    id: "bento-cake",
    name: "Custom Velvet Bento Cake",
    category: "Cakes & Pastries",
    price: 16000,
    portion: "5-inch Cake",
    description: "Moist red velvet sponge with whipped cream cheese frosting & custom message.",
    badge: "Same-Day",
  },
  {
    id: "chicken-pie-box",
    name: "Creamy Chicken & Sausage Rolls Mix",
    category: "Cakes & Pastries",
    price: 14500,
    portion: "8 Pieces",
    description: "4 creamy herb chicken pies + 4 golden flaky sausage rolls baked fresh.",
  },
  {
    id: "jollof-party-tray",
    name: "Smoky Party Jollof & Peppered Chicken Tray",
    category: "Event Trays",
    price: 55000,
    portion: "2.5 Litre Tray",
    description: "Authentic firewood-style Lagos jollof rice with 10 grilled peppered chicken cuts.",
    badge: "Event Favorite",
  },
  {
    id: "asun-tray",
    name: "Spicy Grilled Asun & Plantain Tray",
    category: "Event Trays",
    price: 48000,
    portion: "2 Litre Tray",
    description: "Tender spiced goat meat tossed in habanero peppers with sweet dodo.",
  },
  {
    id: "parfait-pack",
    name: "Greek Yogurt & Granola Parfait (Pack of 2)",
    category: "Cakes & Pastries",
    price: 11000,
    portion: "2 x 350ml",
    description: "Thick unsweetened yogurt layered with toasted honey granola & fresh fruits.",
  },
  {
    id: "zobo-pack",
    name: "Spiced Pineapple Zobo & Tigernut Pack",
    category: "Drinks",
    price: 9500,
    portion: "4 x 500ml",
    description: "Chilled natural hibiscus ginger zobo and creamy date-sweetened tigernut milk.",
  },
];

const CATEGORIES = ["All", "Small Chops", "Cakes & Pastries", "Event Trays", "Drinks"] as const;
const DELIVERY_AREAS = ["Lekki Phase 1", "Victoria Island", "Ikoyi", "Ikeja", "Yaba / Surulere"];

export default function CraveItIndulgeDemoPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [cart, setCart] = useState<Record<string, number>>({ "royal-chops-box": 1 });
  const [customerName, setCustomerName] = useState("");
  const [area, setArea] = useState(DELIVERY_AREAS[0]);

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
      (i) => `• ${i.name} x${i.qty} — ₦${(i.price * i.qty).toLocaleString("en-NG")}`,
    );
    const message = [
      `Hello Crave It Indulge! I'd like to place an order:`,
      ``,
      ...lines,
      ``,
      `Subtotal: ₦${subtotal.toLocaleString("en-NG")}`,
      `Delivery Area: ${area}`,
      customerName ? `Customer Name: ${customerName}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }

  return (
    <div className="min-h-screen bg-[#110c0a] text-stone-100">
      {/* Preview Banner */}
      <div className="border-b border-rose-500/20 bg-rose-500/10 px-4 py-2 text-center text-xs text-rose-200">
        <span>
          Live menu preview built for <strong>Crave It Indulge</strong> by{" "}
          <Link href="/hire" className="underline hover:text-white">
            Alamutu Mubarak
          </Link>{" "}
          · Launch on your domain in 48h
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-800/80 bg-[#110c0a]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500 text-white">
              <ChefHat className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-white">Crave It Indulge</p>
              <p className="text-[11px] text-rose-300">Lagos Pastries, Small Chops &amp; Trays</p>
            </div>
          </div>

          <a
            href="#checkout"
            className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-400"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>
              Order ({totalCount}) · ₦{subtotal.toLocaleString("en-NG")}
            </span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-8">
        <div className="rounded-3xl border border-stone-800 bg-gradient-to-br from-rose-500/15 via-[#1a120f] to-[#110c0a] p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-rose-200">
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-500/15 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" /> Freshly Baked Daily in Lagos
            </span>
            <span className="inline-flex items-center gap-1 text-stone-400">
              <Clock className="h-3.5 w-3.5 text-rose-400" /> Same-day Island &amp; Mainland dispatch
            </span>
          </div>

          <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Skip the DM Wait — Pick Your Box &amp; Order in 30 Seconds.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-400 sm:text-base">
            Tap what you want below, adjust portions, and send your complete order straight to
            WhatsApp with transparent Naira pricing.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? "border-rose-400 bg-rose-500 text-white"
                    : "border-stone-800 bg-[#110c0a] text-stone-400 hover:border-stone-700 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu + Order Summary */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-20 lg:grid-cols-[1.35fr_0.85fr]">
        {/* Menu List */}
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-800 bg-[#18110e] p-5 transition-colors hover:border-rose-500/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-rose-300">
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-rose-200">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 text-base font-bold text-white">{item.name}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">{item.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-stone-800 pt-3.5">
                  <div>
                    <p className="text-base font-bold text-white">
                      ₦{item.price.toLocaleString("en-NG")}
                    </p>
                    <p className="text-[11px] text-stone-500">{item.portion}</p>
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="inline-flex items-center gap-1 rounded-xl bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-400 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-[#110c0a] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="rounded-lg p-1 text-stone-300 hover:bg-stone-800 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-white">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="rounded-lg p-1 text-stone-300 hover:bg-stone-800 cursor-pointer"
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

        {/* Sticky Order Checkout Card */}
        <aside id="checkout" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-stone-800 bg-[#18110e] p-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3.5">
              <h2 className="flex items-center gap-2 text-base font-bold text-white">
                <ShoppingBag className="h-4 w-4 text-rose-400" />
                <span>Your Order Bag</span>
              </h2>
              <span className="text-xs text-stone-400">{totalCount} item(s)</span>
            </div>

            {cartItems.length === 0 ? (
              <p className="py-8 text-center text-xs text-stone-500">
                Tap &ldquo;Add&rdquo; on any platter, pastry box, or tray to build your order.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-stone-800 bg-[#110c0a] px-3 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-white">
                        {item.name} × {item.qty}
                      </p>
                      <p className="text-stone-400">
                        ₦{(item.price * item.qty).toLocaleString("en-NG")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -item.qty)}
                      className="text-[11px] text-stone-500 hover:text-rose-400 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div className="space-y-3 border-t border-stone-800 pt-4">
                  <div>
                    <label className="mb-1 block text-xs text-stone-300">Your Name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Chisom"
                      className="w-full rounded-xl border border-stone-800 bg-[#110c0a] px-3 py-2 text-xs text-white focus:border-rose-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 flex items-center gap-1 text-xs text-stone-300">
                      <MapPin className="h-3 w-3 text-rose-400" />
                      <span>Delivery Area (Lagos)</span>
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full rounded-xl border border-stone-800 bg-[#110c0a] px-3 py-2 text-xs text-white focus:border-rose-400 focus:outline-none"
                    >
                      {DELIVERY_AREAS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-stone-800 pt-4 text-sm">
                  <span className="text-stone-400">Total</span>
                  <span className="text-lg font-bold text-white">
                    ₦{subtotal.toLocaleString("en-NG")}
                  </span>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order on WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
