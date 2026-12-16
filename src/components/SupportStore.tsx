"use client";

import { useState } from "react";
import { Coffee, Cpu, HeartHandshake, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { PAYMENT_CONFIG, SUPPORT_ITEMS, type SupportItem } from "@/data/portfolio";
import { useCart } from "./CartContext";

const QUICK_TIPS_USD = [10, 25, 50, 100];

function formatPrice(item: SupportItem, currency: "USD" | "NGN") {
  if (currency === "USD") {
    return `$${item.priceUsd}`;
  }
  return `₦${item.priceNgn.toLocaleString("en-NG")}`;
}

export function SupportStore() {
  const { currency, setCurrency, addItem, addCustomTip, totalCount, setDrawerOpen } =
    useCart();
  const [customAmount, setCustomAmount] = useState("15");

  return (
    <section id="support" className="scroll-mt-20 py-10 md:py-14">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
            Support &amp; Sponsor
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Sponsor My Work or Book a Session
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#807b76]">
            Want to support my builds, sponsor an AI coding subscription, or
            book a 1-hour technical session? Add items to your cart and check out
            in seconds.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex rounded-lg border border-[#1c1a19] bg-[#0b0a09] p-1">
            {(["USD", "NGN"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition-all cursor-pointer ${
                  currency === curr
                    ? "bg-white text-[#060504]"
                    : "text-[#807b76] hover:text-white"
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#22201e] bg-[#0b0a09] px-3.5 py-1.5 text-xs font-medium text-[#cbc7c4] transition-colors hover:border-[#3a3734] hover:bg-[#100e0d] hover:text-white cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-white" />
            <span>Cart ({totalCount})</span>
          </button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SUPPORT_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#1c1a19] bg-[#100e0d] p-5 transition-all hover:border-[#3a3734]"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#22201e] bg-[#0b0a09] text-white">
                  {item.id === "coffee-data" ? (
                    <Coffee className="h-4 w-4" />
                  ) : item.id === "ai-subscription" ? (
                    <Sparkles className="h-4 w-4" />
                  ) : item.id === "cloud-credits" ? (
                    <Cpu className="h-4 w-4" />
                  ) : (
                    <HeartHandshake className="h-4 w-4" />
                  )}
                </span>

                {item.badge && (
                  <span className="rounded-full border border-[#22201e] bg-[#0b0a09] px-2.5 py-0.5 font-mono text-[11px] text-[#cbc7c4]">
                    {item.badge}
                  </span>
                )}
              </div>

              <h3 className="text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-[#6e6a65]">
                {item.subtitle}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#807b76]">
                {item.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#1c1a19] pt-4">
              <span className="font-mono text-lg font-bold text-white">
                {formatPrice(item, currency)}
              </span>

              <button
                type="button"
                onClick={() => addItem(item)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#22201e] bg-[#0b0a09] px-3 py-1.5 text-xs font-semibold text-[#cbc7c4] transition-all hover:border-white hover:bg-white hover:text-[#060504] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Tip / Direct Support Card */}
      <div className="mt-6 rounded-2xl border border-[#1c1a19] bg-[#100e0d] p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">
              Send Custom Support
            </h3>
            <p className="mt-1 text-xs text-[#6e6a65]">
              Pick a quick amount or enter any USD value ({PAYMENT_CONFIG.currencyNote}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {QUICK_TIPS_USD.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => addCustomTip(amt)}
                className="rounded-lg border border-[#1f1d1c] bg-[#0b0a09] px-3 py-2 font-mono text-xs font-medium text-[#cbc7c4] transition-colors hover:border-[#3a3734] hover:text-white cursor-pointer"
              >
                +${amt}
              </button>
            ))}

            <div className="flex items-center gap-1.5 pl-1">
              <div className="relative">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#6e6a65]">
                  $
                </span>
                <input
                  type="number"
                  min={1}
                  step="1"
                  aria-label="Custom USD amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-20 rounded-lg border border-[#1f1d1c] bg-[#060504] py-2 pl-6 pr-2 font-mono text-xs text-white focus:border-[#7c7873] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => addCustomTip(Number(customAmount))}
                className="rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#060504] transition-colors hover:bg-[#cbc7c4] cursor-pointer"
              >
                Add Tip
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
