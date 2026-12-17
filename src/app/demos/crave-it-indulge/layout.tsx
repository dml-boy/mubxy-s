import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Crave It Indulge | Artisanal Pastries, Small Chops & Catering — Lagos",
  description:
    "Same-day gourmet small chops, flaky meat pies, bento cakes, and smoky party jollof trays delivered across Lagos.",
};

export default function CraveItIndulgeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={playfair.variable}>{children}</div>;
}
