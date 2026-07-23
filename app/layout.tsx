import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const publicOrigin = basePath
  ? "https://mc0wb0ys.github.io/irtracker-site"
  : "https://ir-tracker.mttmeyersusaf.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(publicOrigin),
  title: { default: "IR Tracker — Incident clarity when every minute matters", template: "%s — IR Tracker" },
  description: "A local-first incident response tracker for capturing evidence, building timelines, and creating handoff-ready reports.",
  icons: { icon: `${basePath}/ir-tracker-icon.png`, apple: `${basePath}/ir-tracker-icon.png` },
  openGraph: {
    title: "IR Tracker",
    description: "Incident clarity when every minute matters.",
    type: "website",
    images: [{ url: `${basePath}/og.png`, width: 1200, height: 630, alt: "IR Tracker incident timeline preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IR Tracker",
    description: "Incident clarity when every minute matters.",
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
