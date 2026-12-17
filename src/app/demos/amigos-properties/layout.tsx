import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Amigos Global Properties | Luxury Real Estate — Lekki & Ikoyi, Lagos",
  description:
    "Curated verified luxury residences, waterfront penthouses, and executive shortlets across Lekki, Ikoyi, and Victoria Island.",
};

export default function AmigosPropertiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={cormorant.variable}>{children}</div>;
}
