import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionPrimitives";
import { ProjectShowcase } from "@/components/ProjectShowcase";

export const metadata: Metadata = {
  title: "Projects | Alamutu Mubarak",
  description:
    "Explore full-stack web, CRM, admin, and React Native mobile projects built by Alamutu Mubarak.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-10 md:py-20">
      <FadeIn>
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
            Portfolio Archive
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects &amp; Case Studies
          </h1>
          <p className="text-sm leading-relaxed text-[#807b76] sm:text-base">
            Filter by category or open any project’s case study to see the
            architecture, integrations, and engineering problems solved.
          </p>
        </div>

        <ProjectShowcase />
      </FadeIn>
    </main>
  );
}
