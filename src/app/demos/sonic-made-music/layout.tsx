import type { Metadata } from "next";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SonicMadeMusic | Lagos Record Label, Studio & Beat Catalog",
  description:
    "Radio-ready Afrobeats, Amapiano, and Afro-Trap instrumentals with instant audio previews and transparent licensing.",
};

export default function SonicMadeMusicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={syne.variable}>{children}</div>;
}
