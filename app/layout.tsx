import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matniyozov Mansurbek | Premium Frontend Architect Portfolio",
  description: "Explore the cybernetic portfolio of Matniyozov Mansurbek, a Creative Frontend Engineer specialized in high-performance React, Next.js, and interactive HTML5 Canvas experiences.",
};

type NewType = {
  children: React.ReactNode;
};

export default function RootLayout({
  children,
}: NewType) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#030712] text-[#e2e8f0] antialiased">
        {children}
      </body>
    </html>
  );
}
