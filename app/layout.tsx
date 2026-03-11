import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Matt Vinall — Revenue Engineer",
  description:
    "I build AI-powered systems that generate meetings and close pipeline for B2B companies. Done-for-you LinkedIn and cold email outreach powered by Pipeline Labs.",
  openGraph: {
    title: "Matt Vinall — Revenue Engineer",
    description:
      "The intersection of AI, go-to-market engineering, and business development. Generated $M+ in pipeline for B2B clients.",
    url: "https://pipeline.help",
    siteName: "Pipeline Labs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matt Vinall — Revenue Engineer",
    description:
      "AI-powered GTM systems. Done-for-you LinkedIn + cold email outreach. 5 meetings in 60 days or you don't pay.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
