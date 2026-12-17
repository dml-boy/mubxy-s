"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useCart } from "./CartContext";
import { CommandPalette } from "./CommandPalette";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/about" },
  { label: "Hire", href: "/hire" },
  { label: "Support", href: "/support" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { totalCount, setDrawerOpen } = useCart();

  if (pathname.startsWith("/demos")) return null;

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#1c1a19] bg-[#060504]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition-colors hover:text-[#cbc7c4]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22201e] bg-[#100e0d] font-mono text-xs font-bold text-white">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-[#1c1a19] bg-[#0b0a09] p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active ? "text-[#060504]" : "text-[#807b76] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CommandPalette />

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open support cart"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1f1d1c] bg-[#0b0a09] px-3 py-1.5 text-xs font-medium text-[#cbc7c4] transition-colors hover:border-[#3a3734] hover:bg-[#100e0d] hover:text-white cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-white" />
            <span>{totalCount}</span>
          </button>

          <Link
            href="/hire"
            className="hidden rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-[#060504] transition-all hover:bg-[#cbc7c4] sm:inline-flex"
          >
            Hire Me
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-[#1f1d1c] bg-[#0b0a09] p-2 text-[#cbc7c4] transition-colors hover:border-[#3a3734] hover:text-white md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#1c1a19] bg-[#060504] md:hidden"
          >
            <div className="flex flex-col gap-1.5 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-[#100e0d] text-white"
                      : "text-[#807b76] hover:bg-[#100e0d] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
