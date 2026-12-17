"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Code2, Heart, MessageSquare, Sparkles, TrendingUp } from "lucide-react";

export function ProjectVisualPreview({ projectId }: { projectId: string }) {
  const [role, setRole] = useState<"Admin" | "Teacher" | "Parent">("Admin");
  const [ictRole, setIctRole] = useState<"Student" | "Teacher">("Student");
  const [liked, setLiked] = useState(false);

  if (projectId === "whatsapp-crm") {
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-[#1c1a19] bg-[#060504] p-3.5">
        <div className="mb-2.5 flex items-center justify-between border-b border-[#1c1a19] pb-2">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#cbc7c4]">
            <MessageSquare className="h-3 w-3 text-[#002bff]" />
            <span>Inbox · Meta Cloud API</span>
          </div>
          <span className="rounded-full border border-[#22201e] bg-[#100e0d] px-2 py-0.5 font-mono text-[9px] text-white">
            Webhook 200 OK
          </span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-[#100e0d] px-2.5 py-1.5 text-[#cbc7c4]">
            <span>+234 803 ••• 4192</span>
            <span className="text-[10px] text-[#6e6a65]">Qualified</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#1c1a19] px-2.5 py-1.5 text-[#807b76]">
            <span>Campaign #14 · Scheduled</span>
            <span className="inline-flex items-center gap-1 text-[10px] text-white">
              <Check className="h-2.5 w-2.5" /> Deduplicated
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "reachsales") {
    const bars = [38, 62, 48, 82, 70, 95, 88];
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-[#1c1a19] bg-[#060504] p-3.5">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#cbc7c4]">
            <TrendingUp className="h-3 w-3 text-[#002bff]" />
            <span>Outreach Velocity</span>
          </span>
          <span className="font-mono text-[10px] text-white">+142 leads</span>
        </div>
        <div className="flex h-14 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: "20%" }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className={`flex-1 rounded-sm ${
                i === bars.length - 2 ? "bg-white" : "bg-[#22201e]"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "datahub-admin") {
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-[#1c1a19] bg-[#060504] p-3.5 font-mono text-[10px]">
        <div className="mb-2 flex items-center justify-between text-[#6e6a65]">
          <span>OPERATOR CONSOLE</span>
          <span className="text-[#cbc7c4]">Export CSV</span>
        </div>
        <div className="space-y-1.5">
          {[
            { plan: "Pro Tier", quota: "10,000 / mo", active: true },
            { plan: "Starter", quota: "2,500 / mo", active: false },
          ].map((row) => (
            <div
              key={row.plan}
              className="flex items-center justify-between rounded-lg border border-[#1c1a19] bg-[#100e0d] px-2.5 py-1.5"
            >
              <span className="text-white">{row.plan}</span>
              <span className="text-[#807b76]">{row.quota}</span>
              <span
                className={`h-2 w-2 rounded-full ${
                  row.active ? "bg-white" : "bg-[#3a3734]"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "school-management") {
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-[#1c1a19] bg-[#060504] p-3.5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="inline-flex rounded-md border border-[#1c1a19] bg-[#100e0d] p-0.5">
            {(["Admin", "Teacher", "Parent"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setRole(r);
                }}
                className={`rounded px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer ${
                  role === r
                    ? "bg-white text-[#060504]"
                    : "text-[#6e6a65] hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <span className="font-mono text-[9px] text-[#807b76]">
            BullMQ · Redis
          </span>
        </div>
        <div className="rounded-lg border border-[#1c1a19] bg-[#100e0d] px-3 py-2 font-mono text-[11px] text-[#cbc7c4]">
          {role === "Admin" && "Tenant metrics & fee receipts queued"}
          {role === "Teacher" && "Excel class results uploaded (42 rows)"}
          {role === "Parent" && "Term report & WhatsApp receipt delivered"}
        </div>
      </div>
    );
  }

  if (projectId === "mubxy-roam") {
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-[#1c1a19] bg-[#060504] p-3.5">
        <div className="flex items-center justify-between rounded-lg border border-[#1c1a19] bg-[#100e0d] p-2.5">
          <div>
            <p className="text-xs font-medium text-white">Lekki Loft · Lagos</p>
            <p className="font-mono text-[10px] text-[#807b76]">
              Expo Router · Reanimated
            </p>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.8 }}
            onClick={(e) => {
              e.preventDefault();
              setLiked((prev) => !prev);
            }}
            aria-label="Favorite listing"
            className="rounded-full border border-[#22201e] bg-[#060504] p-2 cursor-pointer"
          >
            <Heart
              className={`h-3.5 w-3.5 transition-colors ${
                liked ? "fill-white text-white" : "text-[#6e6a65]"
              }`}
            />
          </motion.button>
        </div>
      </div>
    );
  }

  if (projectId === "ict-learner-ng") {
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-[#1c1a19] bg-[#060504] p-3.5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="inline-flex rounded-md border border-[#1c1a19] bg-[#100e0d] p-0.5">
            {(["Student", "Teacher"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setIctRole(r);
                }}
                className={`rounded px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer ${
                  ictRole === r
                    ? "bg-white text-[#060504]"
                    : "text-[#6e6a65] hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#cbc7c4]">
            <Sparkles className="h-2.5 w-2.5 text-[#002bff]" />
            Gemini AI · QStash
          </span>
        </div>
        <div className="rounded-lg border border-[#1c1a19] bg-[#100e0d] px-3 py-2 font-mono text-[11px] text-[#cbc7c4]">
          {ictRole === "Student"
            ? "Live Editor, Whiteboard & AI Tutor Ready"
            : "Module Analytics & Cohort Progress Synced"}
        </div>
      </div>
    );
  }

  if (projectId === "creator-card-api") {
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-[#1c1a19] bg-[#060504] p-3.5 font-mono text-[10px]">
        <div className="mb-2 flex items-center justify-between text-[#6e6a65]">
          <span className="inline-flex items-center gap-1.5 text-[#cbc7c4]">
            <Code2 className="h-3 w-3 text-[#002bff]" />
            <span>REST · Layered Service</span>
          </span>
          <span className="text-white">201 Created</span>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-lg border border-[#1c1a19] bg-[#100e0d] px-2.5 py-1.5">
            <span className="text-white">POST /api/creators</span>
            <span className="text-[#807b76]">Slug Checked</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#1c1a19] px-2.5 py-1.5 text-[#807b76]">
            <span>VSL + Access Guard</span>
            <span className="text-[#cbc7c4]">Soft-Delete</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
