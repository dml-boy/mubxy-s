"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play, Terminal } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

type TabId = "profile" | "stack" | "cli";

const COMMAND_OUTPUTS: Record<string, string[]> = {
  whoami: [
    "Alamutu Mubarak — Full-Stack Developer (Lagos, NG)",
    "Building web & mobile products with Node.js, TS, React & RN.",
  ],
  projects: [
    "→ WhatsApp CRM (Next.js, Supabase, Meta Cloud API)",
    "→ ICT Learner NG (Next.js, MongoDB, Gemini AI, Live Demo)",
    "→ ReachSales (Next.js, Express, MongoDB, Socket.IO, Agenda)",
    "→ DataHub Admin Console & School Management Platform",
    "→ Mubxy Roam (React Native, Expo Router, Reanimated)",
  ],
  stack: [
    "Primary: Node.js, TypeScript, Next.js, React, React Native",
    "Infra/Queues: Supabase, PostgreSQL, MongoDB, BullMQ, Redis",
  ],
  hire: [
    "Status: Open to junior roles, internships & freelance builds.",
    "Email: alamutumubarak01@gmail.com | Remote & Lagos.",
  ],
};

export function InteractiveTerminal() {
  const [tab, setTab] = useState<TabId>("profile");
  const [cmdInput, setCmdInput] = useState("whoami");
  const [cmdHistory, setCmdHistory] = useState<
    { cmd: string; lines: string[] }[]
  >([
    {
      cmd: "whoami",
      lines: COMMAND_OUTPUTS.whoami,
    },
  ]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  function runCommand(cmd: string) {
    const clean = cmd.trim().toLowerCase();
    if (!clean) return;
    const output = COMMAND_OUTPUTS[clean] ?? [
      `Unknown command: "${clean}". Try: whoami, projects, stack, hire`,
    ];
    setCmdHistory((prev) => [...prev.slice(-2), { cmd: clean, lines: output }]);
    setCmdInput("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    runCommand(cmdInput);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 950 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div style={{ rotateX, rotateY }}>
        <SpotlightCard className="p-5 shadow-2xl shadow-black/70">
          {/* Header with clickable tabs */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1c1a19] pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3a3734]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#6e6a65]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-[#1c1a19] bg-[#060504] p-0.5">
              {(
                [
                  { id: "profile", label: "mubarak.ts" },
                  { id: "stack", label: "stack.json" },
                  { id: "cli", label: "interactive cli" },
                ] as const
              ).map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      active ? "text-[#060504]" : "text-[#807b76] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="terminal-tab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        className="absolute inset-0 rounded-md bg-white"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <Terminal className="hidden h-4 w-4 text-[#807b76] sm:block" />
          </div>

          <AnimatePresence mode="wait">
            {tab === "profile" && (
              <motion.pre
                key="profile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="overflow-x-auto font-mono text-xs leading-relaxed text-[#cbc7c4]"
              >
                <code>{`export const developer = {
  name: "Alamutu Mubarak",
  base: "Lagos, Nigeria",
  remote: true,
  focus: [
    "CRM & Admin Dashboards",
    "APIs, Webhooks & Queues",
    "Web & React Native Apps",
  ],
  status: "Open to junior roles, internships & freelance",
};`}</code>
                <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[#002bff] align-middle" />
              </motion.pre>
            )}

            {tab === "stack" && (
              <motion.pre
                key="stack"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="overflow-x-auto font-mono text-xs leading-relaxed text-[#cbc7c4]"
              >
                <code>{`{
  "frontend": ["Next.js", "React", "TypeScript", "Tailwind"],
  "mobile": ["React Native", "Expo", "Reanimated"],
  "backend": ["Node.js", "Express", "NestJS", "Supabase"],
  "queues": ["BullMQ", "Redis", "Agenda", "Socket.IO"]
}`}</code>
              </motion.pre>
            )}

            {tab === "cli" && (
              <motion.div
                key="cli"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 font-mono text-xs"
              >
                <div className="flex flex-wrap gap-1.5">
                  {Object.keys(COMMAND_OUTPUTS).map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="rounded-md border border-[#22201e] bg-[#060504] px-2 py-1 text-[11px] text-[#cbc7c4] transition-colors hover:border-white hover:text-white cursor-pointer"
                    >
                      $ {cmd}
                    </button>
                  ))}
                </div>

                <div className="max-h-36 space-y-2 overflow-y-auto rounded-xl border border-[#1c1a19] bg-[#060504] p-3">
                  {cmdHistory.map((entry, idx) => (
                    <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                      <p className="text-white">$ {entry.cmd}</p>
                      {entry.lines.map((line) => (
                        <p key={line} className="text-[#807b76]">
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    placeholder="Type: whoami, projects, stack, hire..."
                    className="flex-1 rounded-lg border border-[#1f1d1c] bg-[#060504] px-3 py-1.5 text-xs text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Run command"
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#060504] hover:bg-[#cbc7c4] cursor-pointer"
                  >
                    <Play className="h-3 w-3" />
                    <span>Run</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </motion.div>
    </motion.div>
  );
}
