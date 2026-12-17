"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { FadeIn, MaskedHeadline } from "@/components/MotionPrimitives";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { SpotlightCard } from "@/components/SpotlightCard";
import { EXPERIENCE, PROFILE, PROJECTS } from "@/data/portfolio";

const ROTATING_SPECIALTIES = [
  "Full-Stack Web Apps",
  "WhatsApp & CRM Pipelines",
  "React Native & Expo",
  "APIs, Queues & Realtime",
];

const EDITORIAL_INDEX = [
  {
    num: "01",
    title: "Work Experience & Resume",
    meta: "Skyestudio · FlexiSAF · STORIHUB",
    href: "/about",
  },
  {
    num: "02",
    title: "Employ Me or Commission a Project",
    meta: "Internships · Junior Roles · Freelance Builds",
    href: "/hire",
  },
  {
    num: "03",
    title: "Sponsor & Support Store",
    meta: "AI Subscriptions · Tips · 1-Hour Tech Sessions",
    href: "/support",
  },
];

export default function HomePage() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROTATING_SPECIALTIES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="mx-auto w-full max-w-7xl px-6 sm:px-10">
      {/* Editorial Asymmetric Hero */}
      <section className="py-14 md:py-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#1c1a19] pb-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#cbc7c4]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              {PROFILE.availability}
            </span>

            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6e6a65]">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
          </div>

          <span className="hidden font-mono text-xs text-[#6e6a65] sm:inline">
            Press <kbd className="rounded border border-[#22201e] bg-[#100e0d] px-1.5 py-0.5 text-[#cbc7c4]">Ctrl K</kbd> to navigate
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 8 columns: Editorial Statement & Bio */}
          <div className="space-y-7 lg:col-span-8">
            <MaskedHeadline
              text="Building web & mobile products that ship cleanly."
              className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-base leading-relaxed text-[#807b76] sm:text-lg"
            >
              {PROFILE.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#060504] transition-all hover:bg-[#cbc7c4]"
                >
                  <span>Explore Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/hire"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1f1d1c] bg-[#0b0a09] px-4 py-2.5 text-sm font-medium text-[#cbc7c4] transition-colors hover:border-[#3a3734] hover:bg-[#100e0d] hover:text-white"
                >
                  <span>Hire / Commission</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <CopyEmailButton email={PROFILE.email} />

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-[#1f1d1c] bg-[#0b0a09] p-2.5 text-[#807b76] transition-colors hover:border-[#3a3734] hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-[#1f1d1c] bg-[#0b0a09] p-2.5 text-[#807b76] transition-colors hover:border-[#3a3734] hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right 4 columns: Personal Identity & Live Focus */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-4 border-b border-[#1c1a19] pb-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#22201e] bg-[#060504]">
                  <Image
                    src="/images/mubarak.jpg"
                    alt={PROFILE.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-xs text-[#807b76]">
                    {PROFILE.title}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs">
                <div>
                  <span className="text-[#6e6a65]">Currently focused on</span>
                  <div className="mt-1 h-5 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={ROTATING_SPECIALTIES[roleIdx]}
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="text-white"
                      >
                        {ROTATING_SPECIALTIES[roleIdx]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="border-t border-[#1c1a19] pt-3">
                  <span className="text-[#6e6a65]">Recent Experience</span>
                  <p className="mt-1 text-[#cbc7c4]">
                    {EXPERIENCE[0].company} · {EXPERIENCE[1].company}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* Selected Work with Interactive UI Previews */}
      <FadeIn>
        <section className="border-t border-[#1c1a19] py-16">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
                Selected Work
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Platforms, Dashboards &amp; Apps
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#cbc7c4] transition-colors hover:text-white"
            >
              <span>View all {PROJECTS.length} projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ProjectShowcase limit={4} />
        </section>
      </FadeIn>

      {/* Editorial Index List */}
      <FadeIn>
        <section className="border-t border-[#1c1a19] py-14">
          <div className="divide-y divide-[#1c1a19] border-y border-[#1c1a19]">
            {EDITORIAL_INDEX.map((row) => (
              <Link
                key={row.num}
                href={row.href}
                className="group flex flex-col justify-between gap-2 py-6 transition-colors hover:bg-[#100e0d]/60 sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex items-center gap-5">
                  <span className="font-mono text-xs text-[#6e6a65]">
                    {row.num}
                  </span>
                  <span className="text-lg font-semibold text-white transition-colors group-hover:text-[#cbc7c4]">
                    {row.title}
                  </span>
                </div>
                <div className="flex items-center gap-3 pl-9 sm:pl-0">
                  <span className="font-mono text-xs text-[#6e6a65]">
                    {row.meta}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#807b76] transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </FadeIn>
    </main>
  );
}
