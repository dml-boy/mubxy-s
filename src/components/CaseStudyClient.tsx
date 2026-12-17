"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
} from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FolderGit2,
  Globe,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { Project } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

function CountUpMetric({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono text-4xl font-bold text-white sm:text-5xl">
      {display}
      {suffix}
    </span>
  );
}

const PIPELINE_STEPS = [
  { label: "01 · Incoming Payload", detail: "Signature & schema verified", ms: "12ms" },
  { label: "02 · Normalize & Dedupe", detail: "E.164 phone / idempotency key checked", ms: "18ms" },
  { label: "03 · Queue & Persist", detail: "Committed to DB / background worker", ms: "29ms" },
  { label: "04 · Client Synced", detail: "Real-time UI state updated", ms: "41ms" },
];

function LivePipelineSimulator({ project }: { project: Project }) {
  const [activeStep, setActiveStep] = useState<number>(4);
  const [running, setRunning] = useState(false);

  function triggerRun() {
    if (running) return;
    setRunning(true);
    setActiveStep(0);

    PIPELINE_STEPS.forEach((_, idx) => {
      setTimeout(() => {
        setActiveStep(idx + 1);
        if (idx === PIPELINE_STEPS.length - 1) {
          setRunning(false);
        }
      }, (idx + 1) * 380);
    });
  }

  return (
    <SpotlightCard className="p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-white">
            <Activity className="h-3.5 w-3.5 text-[#002bff]" />
            <span>Interactive System Flow</span>
          </span>
          <p className="mt-1 text-xs text-[#807b76]">
            Simulate how <span className="text-white">{project.title}</span>{" "}
            processes an event end-to-end.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={triggerRun}
          disabled={running}
          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#060504] transition-colors hover:bg-[#cbc7c4] disabled:opacity-60 cursor-pointer"
        >
          {running ? (
            <>
              <RotateCcw className="h-3.5 w-3.5 animate-spin" />
              <span>Running...</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Simulate Event</span>
            </>
          )}
        </motion.button>
      </div>

      <div className="space-y-2.5">
        {PIPELINE_STEPS.map((step, idx) => {
          const done = activeStep > idx;
          const current = activeStep === idx && running;
          return (
            <motion.div
              key={step.label}
              animate={{
                borderColor: done
                  ? "rgba(255,255,255,0.22)"
                  : current
                    ? "rgba(0,43,255,0.6)"
                    : "rgba(28,26,25,1)",
                backgroundColor: done ? "rgba(16,14,13,1)" : "rgba(6,5,4,0.8)",
              }}
              className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[11px] transition-colors ${
                    done
                      ? "border-white bg-white text-[#060504]"
                      : current
                        ? "border-[#002bff] bg-[#002bff]/20 text-white"
                        : "border-[#22201e] text-[#6e6a65]"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </span>
                <div>
                  <p className="font-mono text-xs font-medium text-white">
                    {step.label}
                  </p>
                  <p className="text-[11px] text-[#6e6a65]">{step.detail}</p>
                </div>
              </div>

              <span className="font-mono text-[11px] text-[#807b76]">
                {done ? step.ms : current ? "..." : "—"}
              </span>
            </motion.div>
          );
        })}
      </div>
    </SpotlightCard>
  );
}

const BOARD_STAGES = ["Queued", "Processing", "Delivered"] as const;

function InteractiveStateSwitcher({ project }: { project: Project }) {
  const [stage, setStage] = useState<(typeof BOARD_STAGES)[number]>("Delivered");

  const stagePayload: Record<(typeof BOARD_STAGES)[number], string> = {
    Queued: `{ "service": "${project.id}", "status": "queued", "retries": 0 }`,
    Processing: `{ "service": "${project.id}", "status": "processing", "worker": "node-1" }`,
    Delivered: `{ "service": "${project.id}", "status": "delivered", "http": 200 }`,
  };

  return (
    <SpotlightCard className="p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
            Live State Inspector
          </span>
          <p className="mt-1 text-xs text-[#807b76]">
            Switch execution states to inspect the live payload transition.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#1c1a19] bg-[#060504] p-1">
          {BOARD_STAGES.map((item) => {
            const active = stage === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setStage(item)}
                className={`relative rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  active ? "text-[#060504]" : "text-[#807b76] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`stage-pill-${project.id}`}
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-white"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-between gap-3 rounded-xl border border-[#1c1a19] bg-[#060504] p-4 font-mono text-xs text-[#cbc7c4]"
        >
          <span className="overflow-x-auto">{stagePayload[stage]}</span>
          <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
        </motion.div>
      </AnimatePresence>
    </SpotlightCard>
  );
}

function BeforeAfterSlider({ project }: { project: Project }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  function updateFromClientX(clientX: number) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(92, Math.max(8, pct)));
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      className="relative select-none overflow-hidden rounded-2xl border border-[#1c1a19] bg-[#100e0d]"
    >
      {/* Base Layer: After */}
      <div className="min-h-[260px] bg-[#100e0d] p-8 sm:p-10">
        <div className="flex justify-end">
          <span className="inline-block rounded-full border border-[#3a3734] bg-[#0b0a09] px-3 py-1 font-mono text-[11px] text-white">
            After · {project.caseStudy.afterTitle}
          </span>
        </div>
        <ul className="mt-6 ml-auto max-w-md space-y-3 text-sm text-[#cbc7c4]">
          {project.caseStudy.afterPoints.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Clipped Overlay Layer: Before */}
      <div
        className="absolute inset-0 bg-[#060504] p-8 sm:p-10"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <span className="inline-block rounded-full border border-[#22201e] bg-[#100e0d] px-3 py-1 font-mono text-[11px] text-[#807b76]">
          Before · {project.caseStudy.beforeTitle}
        </span>
        <ul className="mt-6 max-w-md space-y-3 text-sm text-[#6e6a65]">
          {project.caseStudy.beforePoints.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#615d58]" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Draggable Vertical Divider */}
      <div
        style={{ left: `${sliderPos}%` }}
        onMouseDown={() => setDragging(true)}
        onTouchMove={(e) => {
          if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
        }}
        className="absolute inset-y-0 z-20 -ml-px w-0.5 cursor-ew-resize bg-white/70"
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Drag to compare before and after"
          className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#060504] text-white shadow-xl cursor-ew-resize"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}

export function CaseStudyClient({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const [nextHover, setNextHover] = useState(false);

  function handleHeroMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({ x: relX * 36, y: relY * 24 });
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 md:py-16">
      {/* 1. Hero Section & Initial Load */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden rounded-3xl border border-[#1c1a19] bg-[#0b0a09] p-7 sm:p-10 md:p-12"
      >
        <motion.div
          animate={{ x: cursorOffset.x, y: cursorOffset.y }}
          transition={{ type: "spring", stiffness: 90, damping: 24 }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#002bff]/12 blur-[110px]"
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.95fr] lg:items-center">
          <div className="space-y-5">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#807b76] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Projects</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#22201e] bg-[#100e0d] px-3 py-1 font-mono text-xs text-white">
                {project.category}
              </span>
              <span className="rounded-full border border-[#1c1a19] bg-[#060504] px-3 py-1 font-mono text-xs text-[#807b76]">
                {project.caseStudy.timeline}
              </span>
              {project.status && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#1c1a19] bg-[#060504] px-3 py-1 font-mono text-xs text-[#cbc7c4]">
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

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
              >
                {project.title}
              </motion.h1>
            </div>

            <p className="font-mono text-sm text-[#cbc7c4]">{project.role}</p>
            <p className="text-sm leading-relaxed text-[#807b76] sm:text-base">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#060504] hover:bg-[#cbc7c4]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1f1d1c] bg-[#100e0d] px-4 py-2 text-xs font-medium text-[#cbc7c4] hover:border-[#3a3734] hover:text-white"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>Repository</span>
                </a>
              )}
              <Link
                href="/hire"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#22201e] bg-[#100e0d] px-4 py-2 text-xs font-medium text-white hover:border-[#3a3734]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Commission Similar</span>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <SpotlightCard className="p-5 shadow-2xl shadow-black/60">
              <div className="mb-4 flex items-center justify-between border-b border-[#1c1a19] pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3a3734]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6e6a65]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white" />
                </div>
                <span className="font-mono text-[11px] text-[#6e6a65]">
                  {project.id}.preview
                </span>
              </div>
              <div className="space-y-3">
                {project.highlights.map((h, i) => (
                  <div
                    key={h}
                    className="rounded-xl border border-[#1c1a19] bg-[#060504] p-3 text-xs leading-relaxed text-[#cbc7c4]"
                  >
                    <span className="mr-2 font-mono text-white">
                      0{i + 1}
                    </span>
                    {h}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* 2. The Problem & Goal */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 grid gap-8 border-t border-[#1c1a19] pt-14 md:grid-cols-[1fr_1fr_0.8fr]"
      >
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
            The Problem
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#807b76]">
            {project.caseStudy.problem}
          </p>
        </div>

        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
            The Goal
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#cbc7c4]">
            {project.caseStudy.goal}
          </p>
        </div>

        <SpotlightCard className="flex flex-col justify-center p-6">
          <CountUpMetric
            target={project.caseStudy.metricValue}
            suffix={project.caseStudy.metricSuffix}
          />
          <p className="mt-2 text-xs leading-relaxed text-[#6e6a65]">
            {project.caseStudy.metricLabel}
          </p>
        </SpotlightCard>
      </motion.section>

      {/* 3. Interactive Architecture Simulator */}
      <section className="mt-16 border-t border-[#1c1a19] pt-14">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
              System Architecture
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Interactive Flow &amp; State
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#807b76]">
              Test the event pipeline and state transitions powering{" "}
              <span className="text-white">{project.title}</span>.
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[#1c1a19] bg-[#0b0a09] px-2.5 py-1 font-mono text-xs text-[#cbc7c4]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <LivePipelineSimulator project={project} />
            <InteractiveStateSwitcher project={project} />
          </div>
        </div>
      </section>

      {/* 4. Before & After Drag Comparison */}
      <section className="mt-16 border-t border-[#1c1a19] pt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
              Transformation
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Before &amp; After
            </h2>
          </div>
          <span className="font-mono text-xs text-[#6e6a65]">
            Drag handle to compare
          </span>
        </div>

        <BeforeAfterSlider project={project} />
      </section>

      {/* 5. Outcomes & Next Project Footer */}
      <section className="mt-16 border-t border-[#1c1a19] pt-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
          Outcomes
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {project.caseStudy.outcomes.map((outcome) => (
            <SpotlightCard key={outcome.value} className="p-6">
              <p className="font-mono text-2xl font-bold text-white">
                {outcome.value}
              </p>
              <p className="mt-1.5 text-sm text-[#807b76]">{outcome.label}</p>
            </SpotlightCard>
          ))}
        </div>

        <Link
          href={`/projects/${nextProject.id}`}
          onMouseEnter={() => setNextHover(true)}
          onMouseLeave={() => setNextHover(false)}
          className="group relative mt-10 block overflow-hidden rounded-2xl border border-[#1c1a19] bg-[#100e0d] p-7 transition-colors hover:border-[#3a3734]"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#6e6a65]">
                Next Case Study
              </p>
              <h3 className="mt-1 text-xl font-bold text-white transition-colors group-hover:text-[#cbc7c4] sm:text-2xl">
                {nextProject.title}
              </h3>
            </div>
            <ArrowRight className="h-6 w-6 text-[#807b76] transition-transform group-hover:translate-x-1.5 group-hover:text-white" />
          </div>

          <AnimatePresence>
            {nextHover && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <p className="mt-3 text-xs text-[#807b76]">
                  {nextProject.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </section>
    </main>
  );
}
