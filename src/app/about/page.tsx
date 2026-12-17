"use client";

import Image from "next/image";
import { Briefcase, Code2, GraduationCap, Printer } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { SpotlightCard } from "@/components/SpotlightCard";
import { EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-10 md:py-20">
      <FadeIn>
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#22201e] bg-[#100e0d] shadow-xl">
              <Image
                src="/images/mubarak.jpg"
                alt={PROFILE.name}
                fill
                sizes="112px"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="max-w-xl space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
                Background
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Experience &amp; Technical Stack
              </h1>
              <p className="text-sm leading-relaxed text-[#807b76] sm:text-base">
                {PROFILE.bio}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[#1f1d1c] bg-[#0b0a09] px-4 py-2 text-xs font-medium text-[#cbc7c4] transition-colors hover:border-[#3a3734] hover:bg-[#100e0d] hover:text-white cursor-pointer print:hidden"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save PDF Resume</span>
          </button>
        </div>
      </FadeIn>

      {/* Experience Timeline */}
      <section className="pb-16">
        <h2 className="mb-8 font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
          Work Experience
        </h2>

        <div className="relative space-y-8 border-l border-[#1c1a19] pl-6 sm:pl-8">
          {EXPERIENCE.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.08}>
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#3a3734] bg-[#060504] sm:-left-[39px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <SpotlightCard className="p-6">
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                        <Briefcase className="h-4 w-4 text-[#cbc7c4]" />
                        <span>{item.role}</span>
                      </h3>
                      <p className="text-sm font-medium text-[#cbc7c4]">
                        {item.company}{" "}
                        <span className="text-[#3a3734]">·</span>{" "}
                        <span className="text-[#807b76]">{item.type}</span>
                      </p>
                    </div>

                    <span className="rounded-full border border-[#1c1a19] bg-[#0b0a09] px-3 py-1 font-mono text-xs text-[#cbc7c4]">
                      {item.period}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm leading-relaxed text-[#807b76]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6e6a65]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="border-t border-[#1c1a19] py-14">
        <h2 className="mb-8 font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
          Education
        </h2>

        <div className="space-y-5">
          {EDUCATION.map((edu, idx) => (
            <FadeIn key={edu.id} delay={idx * 0.08}>
              <SpotlightCard className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                      <GraduationCap className="h-4 w-4 text-[#cbc7c4]" />
                      <span>{edu.degree}</span>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#cbc7c4]">
                      {edu.institution}{" "}
                      <span className="text-[#3a3734]">·</span>{" "}
                      <span className="text-[#807b76]">{edu.details}</span>
                    </p>
                  </div>

                  <span className="rounded-full border border-[#1c1a19] bg-[#0b0a09] px-3 py-1 font-mono text-xs text-[#cbc7c4]">
                    {edu.period}
                  </span>
                </div>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section
        id="skills"
        className="scroll-mt-20 border-t border-[#1c1a19] pt-14"
      >
        <h2 className="mb-8 font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
          Skills &amp; Tech Stack
        </h2>

        <StaggerGrid className="grid gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <StaggerItem key={group.title}>
              <SpotlightCard className="h-full p-6">
                <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                  <Code2 className="h-4 w-4 text-[#cbc7c4]" />
                  <span>{group.title}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#1c1a19] bg-[#0b0a09] px-3 py-1.5 text-xs font-medium text-[#cbc7c4] transition-colors hover:border-[#3a3734] hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </main>
  );
}
