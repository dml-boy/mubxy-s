import type { Metadata } from "next";
import { HireSection } from "@/components/HireSection";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Hire & Commission | Alamutu Mubarak",
  description:
    "Employ Alamutu Mubarak for a software engineering role or commission a custom web or mobile project.",
};

export default function HirePage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8 sm:px-10">
      <FadeIn>
        <HireSection />
      </FadeIn>
    </main>
  );
}
