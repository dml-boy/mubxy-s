import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartContext";
import { Footer } from "@/components/Footer";
import {
  AmbientBackdrop,
  CursorGlow,
  PageTransition,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mubxy-s.vercel.app"),
  title: "Alamutu Mubarak | Full-Stack Developer",
  description:
    "Lagos-based Full-Stack Developer building web and mobile products with Node.js, TypeScript, Next.js, React, and React Native. Open to junior roles, internships, and freelance builds.",
  keywords: [
    "Alamutu Mubarak",
    "Full-Stack Developer",
    "Node.js",
    "TypeScript",
    "Next.js",
    "React",
    "React Native",
    "Lagos",
  ],
  openGraph: {
    title: "Alamutu Mubarak | Full-Stack Developer",
    description:
      "Lagos-based Full-Stack Developer building web and mobile products with Node.js, TypeScript, Next.js, React, and React Native. Open to junior roles, internships, and freelance builds.",
    url: "https://mubxy-s.vercel.app",
    siteName: "Alamutu Mubarak",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#002bff] selection:text-white">
        <CartProvider>
          <CursorGlow />
          <ScrollProgressBar />
          <AmbientBackdrop />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
