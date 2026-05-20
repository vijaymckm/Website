import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

// Modern sans display + body — chosen for the same neutral, editorial
// feel as General Sans / Satoshi / Inter Tight.
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.brand.url),
  title: {
    default: `${site.brand.name} — ${site.brand.tagline}`,
    template: `%s — ${site.brand.name}`,
  },
  description: site.brand.description,
  keywords: [
    "creative agency",
    "branding",
    "web design",
    "digital marketing",
    "content production",
    "Chennai",
    "JAS Studios",
  ],
  authors: [{ name: site.brand.name, url: site.brand.url }],
  creator: site.brand.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.brand.url,
    siteName: site.brand.name,
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description: site.brand.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description: site.brand.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="bg-ink-0 text-white antialiased">{children}</body>
    </html>
  );
}
