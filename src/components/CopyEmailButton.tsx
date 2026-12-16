"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "primary" | "secondary";
}

export function CopyEmailButton({
  email,
  variant = "secondary",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  const styles =
    variant === "primary"
      ? "border-[#22201e] bg-[#100e0d] text-white hover:border-[#3a3734] hover:bg-[#161514]"
      : "border-[#1f1d1c] bg-[#0b0a09] text-[#cbc7c4] hover:border-[#3a3734] hover:bg-[#100e0d] hover:text-white";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all cursor-pointer ${styles}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-white" />
          <span>Email copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
