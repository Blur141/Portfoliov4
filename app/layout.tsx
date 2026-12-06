import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/content";
import { TIER_SCRIPT } from "@/lib/tier";
import { getSiteUrl } from "@/lib/site-url";

/* Fonts are self-hosted at build time by next/font (no runtime request to Google).
   Archivo is loaded with its width axis: "wdth" 125 gives the expanded display cut. */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: site.seo.title,
  description: site.seo.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  keywords: [...site.seo.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ECEAE4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${archivo.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Picks the motion tier before first paint (see lib/tier.ts). */}
        <script dangerouslySetInnerHTML={{ __html: TIER_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-paper text-ink">{children}</body>
    </html>
  );
}
