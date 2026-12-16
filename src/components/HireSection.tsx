"use client";

import { useState, type FormEvent } from "react";
import { Briefcase, CheckCircle2, Rocket, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

type InquiryMode = "employ" | "project";

const ROLE_TYPES = [
  "Software Engineering Internship",
  "Junior Full-Stack Developer",
  "Frontend Developer (React / Next.js)",
  "Mobile Developer (React Native / Expo)",
];

const PROJECT_TYPES = [
  "Full-Stack Web App (Next.js / Node.js)",
  "CRM / Admin Dashboard",
  "Mobile App (React Native / Expo)",
  "API, Webhooks & Integrations",
];

const BUDGET_OPTIONS = [
  "₦150k – ₦400k ($100 – $300)",
  "₦400k – ₦1M ($300 – $700)",
  "₦1M – ₦2.5M ($700 – $1,700)",
  "$1,700+ / Retainer",
];

export function HireSection() {
  const [mode, setMode] = useState<InquiryMode>("project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selection, setSelection] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState("2–4 weeks");
  const [details, setDetails] = useState("");
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  function switchMode(next: InquiryMode) {
    setMode(next);
    setSubmittedMailto(null);
    setSelection(next === "employ" ? ROLE_TYPES[0] : PROJECT_TYPES[0]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject =
      mode === "employ"
        ? `[Role Inquiry] ${selection} — ${company || name}`
        : `[Project Inquiry] ${selection} — ${name}`;

    const lines = [
      `Hi Mubarak,`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company / Team: ${company}` : null,
      mode === "employ" ? `Role Type: ${selection}` : `Project Type: ${selection}`,
      mode === "project" ? `Estimated Budget: ${budget}` : null,
      `Timeline: ${timeline}`,
      ``,
      `Details:`,
      details,
    ]
      .filter(Boolean)
      .join("\n");

    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines)}`;

    setSubmittedMailto(mailto);
    window.location.href = mailto;
  }

  return (
    <section id="hire" className="scroll-mt-20 py-10 md:py-14">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6e6a65]">
            Work With Me
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Employ Me or Start a Project
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-[#1c1a19] bg-[#0b0a09] p-1">
          <button
            type="button"
            onClick={() => switchMode("project")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
              mode === "project"
                ? "bg-white text-[#060504]"
                : "text-[#807b76] hover:text-white"
            }`}
          >
            <Rocket className="h-3.5 w-3.5" />
            <span>Give Me a Project</span>
          </button>
          <button
            type="button"
            onClick={() => switchMode("employ")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
              mode === "employ"
                ? "bg-white text-[#060504]"
                : "text-[#807b76] hover:text-white"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Employ / Role</span>
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#1c1a19] bg-[#100e0d] p-6 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="hire-name"
              className="mb-1.5 block font-mono text-xs text-[#cbc7c4]"
            >
              Your Name *
            </label>
            <input
              id="hire-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-[#1f1d1c] bg-[#060504] px-3.5 py-2.5 text-sm text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hire-email"
              className="mb-1.5 block font-mono text-xs text-[#cbc7c4]"
            >
              Your Email *
            </label>
            <input
              id="hire-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-[#1f1d1c] bg-[#060504] px-3.5 py-2.5 text-sm text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hire-company"
              className="mb-1.5 block font-mono text-xs text-[#cbc7c4]"
            >
              Company / Organization
            </label>
            <input
              id="hire-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Optional"
              className="w-full rounded-lg border border-[#1f1d1c] bg-[#060504] px-3.5 py-2.5 text-sm text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hire-type"
              className="mb-1.5 block font-mono text-xs text-[#cbc7c4]"
            >
              {mode === "employ" ? "Role Type" : "Project Type"}
            </label>
            <select
              id="hire-type"
              value={selection}
              onChange={(e) => setSelection(e.target.value)}
              className="w-full rounded-lg border border-[#1f1d1c] bg-[#060504] px-3.5 py-2.5 text-sm text-white focus:border-[#7c7873] focus:outline-none"
            >
              {(mode === "employ" ? ROLE_TYPES : PROJECT_TYPES).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {mode === "project" && (
            <div>
              <label
                htmlFor="hire-budget"
                className="mb-1.5 block font-mono text-xs text-[#cbc7c4]"
              >
                Estimated Budget
              </label>
              <select
                id="hire-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-lg border border-[#1f1d1c] bg-[#060504] px-3.5 py-2.5 text-sm text-white focus:border-[#7c7873] focus:outline-none"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className={mode === "employ" ? "sm:col-span-2" : ""}>
            <label
              htmlFor="hire-timeline"
              className="mb-1.5 block font-mono text-xs text-[#cbc7c4]"
            >
              Target Timeline / Start Date
            </label>
            <input
              id="hire-timeline"
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder="e.g., Immediately, 2–4 weeks, Q1"
              className="w-full rounded-lg border border-[#1f1d1c] bg-[#060504] px-3.5 py-2.5 text-sm text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="hire-details"
              className="mb-1.5 block font-mono text-xs text-[#cbc7c4]"
            >
              {mode === "employ"
                ? "Role Summary & Team Stack *"
                : "Project Brief & Goals *"}
            </label>
            <textarea
              id="hire-details"
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={
                mode === "employ"
                  ? "Tell me about the role, team, and what you're looking for..."
                  : "Describe what you want built, key features, and any existing links..."
              }
              className="w-full rounded-lg border border-[#1f1d1c] bg-[#060504] px-3.5 py-2.5 text-sm text-white placeholder:text-[#615d58] focus:border-[#7c7873] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#6e6a65]">
            Opens your email client pre-filled to{" "}
            <span className="font-mono text-[#cbc7c4]">{PROFILE.email}</span>.
          </p>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#060504] transition-all hover:bg-[#cbc7c4] cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>
              {mode === "employ" ? "Send Role Inquiry" : "Send Project Brief"}
            </span>
          </button>
        </div>

        {submittedMailto && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-[#22201e] bg-[#0b0a09] px-4 py-3 text-xs text-[#cbc7c4]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
            <span>
              Inquiry prepared! If your email app didn’t open automatically,{" "}
              <a href={submittedMailto} className="underline hover:text-white">
                click here to open it
              </a>
              .
            </span>
          </div>
        )}
      </form>
    </section>
  );
}
