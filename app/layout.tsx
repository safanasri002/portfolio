import type { Metadata } from "next";
import { Fraunces, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Safa Nasri — Portfolio",
  description:
    "Safa Nasri, final-year computer engineering student at ENSIT passionate about AI and data. Projects in LLM agents, RAG, time-series forecasting, and fraud detection. Seeking a 6-month final-year internship from January 2027.",
  openGraph: {
    title: "Safa Nasri — Portfolio",
    description:
      "Computer engineering student passionate about AI and data: LLMs, RAG, machine learning, and MLOps.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
