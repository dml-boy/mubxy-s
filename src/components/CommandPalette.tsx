"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Command,
  Copy,
  FolderGit2,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { useCart } from "./CartContext";

interface ActionItem {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const { setDrawerOpen } = useCart();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const actions: ActionItem[] = [
    {
      id: "home",
      label: "Go to Home",
      hint: "/",
      run: () => router.push("/"),
    },
    {
      id: "projects",
      label: "Explore All Projects",
      hint: "/projects",
      run: () => router.push("/projects"),
    },
    {
      id: "about",
      label: "Experience & Resume",
      hint: "/about",
      run: () => router.push("/about"),
    },
    {
      id: "hire",
      label: "Employ or Commission a Project",
      hint: "/hire",
      run: () => router.push("/hire"),
    },
    {
      id: "support",
      label: "Sponsor & Support Store",
      hint: "/support",
      run: () => router.push("/support"),
    },
    {
      id: "cart",
      label: "Open Support Cart",
      hint: "Drawer",
      run: () => setDrawerOpen(true),
    },
    {
      id: "copy-email",
      label: copied ? "Email Copied!" : `Copy Email (${PROFILE.email})`,
      hint: "Clipboard",
      run: () => {
        navigator.clipboard?.writeText(PROFILE.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      },
    },
    ...PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      label: `Case Study: ${p.title}`,
      hint: p.category,
      run: () => router.push(`/projects/${p.id}`),
    })),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="hidden items-center gap-1.5 rounded-lg border border-[#1f1d1c] bg-[#0b0a09] px-2.5 py-1.5 font-mono text-[11px] text-[#807b76] transition-colors hover:border-[#3a3734] hover:text-white sm:inline-flex cursor-pointer"
      >
        <Command className="h-3 w-3" />
        <span>K</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#22201e] bg-[#0b0a09] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[#1c1a19] px-4 py-3">
                <Search className="h-4 w-4 text-[#6e6a65]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a page, project, or action..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-[#615d58] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded p-1 text-[#6e6a65] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto p-2">
                {filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      item.run();
                      if (item.id !== "copy-email") setOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs text-[#cbc7c4] transition-colors hover:bg-[#100e0d] hover:text-white cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      {item.id.startsWith("project-") ? (
                        <FolderGit2 className="h-3.5 w-3.5 text-[#6e6a65]" />
                      ) : item.id === "cart" ? (
                        <ShoppingBag className="h-3.5 w-3.5 text-[#6e6a65]" />
                      ) : item.id === "copy-email" ? (
                        <Copy className="h-3.5 w-3.5 text-[#6e6a65]" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 text-[#6e6a65]" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#6e6a65]">
                      {item.hint}
                    </span>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="py-6 text-center text-xs text-[#6e6a65]">
                    No matching commands.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
