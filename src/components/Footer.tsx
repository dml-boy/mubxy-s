"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/demos")) return null;

  return (
    <footer className="border-t border-[#1c1a19] bg-[#060504] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
          <p className="text-xs text-[#6e6a65]">
            {PROFILE.location} · {PROFILE.availability}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#7c7873]">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <Link href="/projects" className="transition-colors hover:text-white">
            Projects
          </Link>
          <Link href="/about" className="transition-colors hover:text-white">
            Experience
          </Link>
          <Link href="/hire" className="transition-colors hover:text-white">
            Hire
          </Link>
          <Link href="/support" className="transition-colors hover:text-white">
            Support
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="rounded-lg border border-[#1f1d1c] bg-[#0b0a09] p-2 text-[#807b76] transition-colors hover:border-[#3a3734] hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-[#1f1d1c] bg-[#0b0a09] p-2 text-[#807b76] transition-colors hover:border-[#3a3734] hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-[#1f1d1c] bg-[#0b0a09] p-2 text-[#807b76] transition-colors hover:border-[#3a3734] hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
