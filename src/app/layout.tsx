import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import "./globals.css";


export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    type: "profile",
    title: site.title,
    description: site.description,
    images: [{ url: asset("og.jpg"), width: 1200, height: 630, alt: "Sri Sai Hemanth Bollepalli, medical AI researcher, " }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [asset("og.jpg")] },
  icons: { icon: asset("icon.svg") },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

/**
 * Runs before first paint. Decides whether scroll-driven motion is allowed, so the pinned hero
 * layout is in place before hydration (no jump, correct scroll restoration on reload).
 * If the app script never takes over, a timer falls back to the static, fully readable layout.
 */

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
