"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { PAYMENT_CONFIG, PROFILE } from "@/data/portfolio";
import { useCart } from "./CartContext";

export function CartDrawer() {
  const {
    items,
    currency,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalUsd,
    totalNgn,
  } = useCart();

  const [supporterName, setSupporterName] = useState("");
  const [supporterNote, setSupporterNote] = useState("");
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const formattedTotal =
    currency === "USD"
      ? `$${totalUsd.toLocaleString("en-US")}`
      : `₦${totalNgn.toLocaleString("en-NG")}`;

  function buildOrderMailto() {
    const itemLines = items
      .map(
        (i) =>
          `- ${i.title} x${i.quantity} (${
            currency === "USD"
              ? `$${i.priceUsd * i.quantity}`
              : `₦${(i.priceNgn * i.quantity).toLocaleString("en-NG")}`
          })`,
      )
      .join("\n");

    const subject = `[Support / Order] ${formattedTotal} from ${
      supporterName || "Supporter"
    }`;
    const body = [
      `Hi Mubarak,`,
      ``,
      `I'd like to complete the following support / order from your portfolio:`,
      ``,
      itemLines,
      ``,
      `Total: ${formattedTotal} (${currency})`,
      supporterName ? `From: ${supporterName}` : null,
      supporterNote ? `Note: ${supporterNote}` : null,
      ``,
      `Please share your preferred payment link or transfer details.`,
    ]
      .filter(Boolean)
      .join("\n");

    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  function handleCheckout() {
    if (items.length === 0) return;

    const liveUrl =
      currency === "NGN"
        ? PAYMENT_CONFIG.paystackUrl || PAYMENT_CONFIG.flutterwaveUrl
        : PAYMENT_CONFIG.stripeOrBmacUrl || PAYMENT_CONFIG.paystackUrl;

    if (liveUrl) {
      window.open(liveUrl, "_blank", "noopener,noreferrer");
      setOrderSubmitted(true);
      return;
    }

    window.location.href = buildOrderMailto();
    setOrderSubmitted(true);
  }

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#1c1a19] bg-[#060504] shadow-2xl"
            role="dialog"
            aria-label="Support Cart"
          >
            <div className="flex items-center justify-between border-b border-[#1c1a19] px-6 py-4">
              <div className="flex items-center gap-2 text-white">
                <ShoppingBag className="h-4 w-4 text-white" />
                <h2 className="text-base font-semibold">Support Cart</h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close cart"
                className="rounded-lg border border-[#1f1d1c] p-1.5 text-[#807b76] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="mb-3 h-10 w-10 text-[#22201e]" />
                  <p className="text-sm font-medium text-[#cbc7c4]">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-xs text-[#6e6a65]">
                    Add a coffee boost, AI subscription, or session from the
                    Support page.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#1c1a19] bg-[#100e0d] p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">
                          {item.title}
                        </p>
                        <p className="font-mono text-xs text-[#cbc7c4]">
                          {currency === "USD"
                            ? `$${item.priceUsd * item.quantity}`
                            : `₦${(item.priceNgn * item.quantity).toLocaleString("en-NG")}`}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.title}`}
                          className="rounded-md border border-[#22201e] bg-[#0b0a09] p-1 text-[#cbc7c4] hover:border-[#3a3734] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.title}`}
                          className="rounded-md border border-[#22201e] bg-[#0b0a09] p-1 text-[#cbc7c4] hover:border-[#3a3734] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="ml-1 rounded-md p-1 text-[#6e6a65] hover:text-white cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}

                  <div className="space-y-3 border-t border-[#1c1a19] pt-4">
                    <div>
                      <label
                        htmlFor="supporter-name"
                        className="mb-1 block font-mono text-[11px] text-[#807b76]"
                      >
                        Your Name (optional)
                      </label>
                      <input
                        id="supporter-name"
                        type="text"
                        value={supporterName}
                        onChange={(e) => setSupporterName(e.target.value)}
                        placeholder="Alex"
                        className="w-full rounded-lg border border-[#1f1d1c] bg-[#0b0a09] px-3 py-2 text-xs text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="supporter-note"
                        className="mb-1 block font-mono text-[11px] text-[#807b76]"
                      >
                        Message / Note (optional)
                      </label>
                      <textarea
                        id="supporter-note"
                        rows={2}
                        value={supporterNote}
                        onChange={(e) => setSupporterNote(e.target.value)}
                        placeholder="Keep shipping great work!"
                        className="w-full rounded-lg border border-[#1f1d1c] bg-[#0b0a09] px-3 py-2 text-xs text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-3 border-t border-[#1c1a19] bg-[#0b0a09] px-6 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#807b76]">Total ({currency})</span>
                  <span className="font-mono text-lg font-bold text-white">
                    {formattedTotal}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#060504] transition-colors hover:bg-[#cbc7c4] cursor-pointer"
                >
                  {PAYMENT_CONFIG.paystackUrl ||
                  PAYMENT_CONFIG.flutterwaveUrl ||
                  PAYMENT_CONFIG.stripeOrBmacUrl ? (
                    <>
                      <span>Proceed to Payment</span>
                      <ExternalLink className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      <span>Request Payment Link / Checkout</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full text-center text-xs text-[#6e6a65] hover:text-white cursor-pointer"
                >
                  Clear cart
                </button>

                {orderSubmitted && (
                  <div className="flex items-start gap-2 rounded-lg border border-[#22201e] bg-[#100e0d] p-2.5 text-xs text-[#cbc7c4]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
                    <span>
                      Checkout details prepared! Thank you for supporting
                      Mubarak’s work.
                    </span>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
