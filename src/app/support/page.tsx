import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionPrimitives";
import { SupportStore } from "@/components/SupportStore";

export const metadata: Metadata = {
  title: "Support & Sponsor | Alamutu Mubarak",
  description:
    "Support Alamutu Mubarak’s open-source & product work, sponsor an AI coding subscription, or book a 1-hour technical session.",
};

export default function SupportPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10">
      <FadeIn>
        <SupportStore />
      </FadeIn>
    </main>
  );
}
