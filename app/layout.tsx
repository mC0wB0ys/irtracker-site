import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://irtracker.app"),
  title: { default: "IR Tracker — Incident clarity when every minute matters", template: "%s — IR Tracker" },
  description: "A local-first incident response tracker for capturing evidence, building timelines, and creating handoff-ready reports.",
  icons: { icon: "/ir-tracker-icon.png", apple: "/ir-tracker-icon.png" },
  openGraph: {
    title: "IR Tracker",
    description: "Incident clarity when every minute matters.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "IR Tracker incident timeline preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IR Tracker",
    description: "Incident clarity when every minute matters.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
