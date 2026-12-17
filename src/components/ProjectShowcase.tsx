"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, FolderGit2, Globe, Lock, Wrench } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { SpotlightCard } from "./SpotlightCard";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & Web",
  "Admin & CRM",
  "Mobile",
];

export function ProjectShowcase({ limit }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "border-white text-[#060504]"
                  : "border-[#1c1a19] bg-[#0b0a09] text-[#807b76] hover:border-[#3a3734] hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-white"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className={`grid gap-6 md:grid-cols-2 ${limit ? "" : "xl:grid-cols-3"}`}
      >
        {visible.map((project, index) => (
          <motion.div
            layout
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <SpotlightCard className="h-full p-6">
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        <Link
                          href={`/projects/${project.id}`}
                          className="transition-colors hover:text-[#cbc7c4]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="font-mono text-xs text-[#6e6a65]">
                        {project.role}
                      </p>
                    </div>

                    {project.status && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#22201e] bg-[#0b0a09] px-2.5 py-0.5 font-mono text-[11px] text-[#cbc7c4]">
                        {project.status === "Private Work" && (
                          <Lock className="h-3 w-3" />
                        )}
                        {project.status === "In Development" && (
                          <Wrench className="h-3 w-3" />
                        )}
                        {project.status === "Live Demo" && (
                          <Globe className="h-3 w-3" />
                        )}
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-[#807b76]">
                    {project.description}
                  </p>

                  <ProjectVisualPreview projectId={project.id} />

                  <ul className="mb-5 space-y-1.5 text-xs leading-relaxed text-[#6e6a65]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#cbc7c4]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 border-t border-[#1c1a19] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#1c1a19] bg-[#0b0a09] px-2 py-0.5 font-mono text-[11px] text-[#cbc7c4]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white transition-colors hover:text-[#cbc7c4]"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <div className="flex items-center gap-4">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#cbc7c4] transition-colors hover:text-white"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#807b76] transition-colors hover:text-white"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>Repo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
