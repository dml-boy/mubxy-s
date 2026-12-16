import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyClient } from "@/components/CaseStudyClient";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

async function ProjectDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const idx = PROJECTS.findIndex((p) => p.id === id);

  if (idx === -1) {
    notFound();
  }

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return <CaseStudyClient project={project} nextProject={nextProject} />;
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto my-16 h-72 max-w-5xl animate-pulse rounded-3xl border border-[#1c1a19] bg-[#100e0d] px-6" />
      }
    >
      <ProjectDetailLoader params={params} />
    </Suspense>
  );
}
