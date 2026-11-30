import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import { Footer } from "@/components/nav/Footer";
import { Header } from "@/components/nav/Header";
import { CommandPalette } from "@/components/palette/CommandPalette";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Toaster } from "@/components/ui/Toaster";
import { profiles, site } from "@/content/profile";
import { socialImage } from "@/lib/seo";
import "./globals.css";

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
  fallback: ["ui-monospace", "SF Mono", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    locale: "en_AU",
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [socialImage.url] },
};

export const viewport: Viewport = { themeColor: "#fafafa", colorScheme: "light" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Master of Artificial Intelligence student",
  affiliation: { "@type": "CollegeOrUniversity", name: site.affiliation },
  address: { "@type": "PostalAddress", addressLocality: "Sydney", addressCountry: "AU" },
  knowsAbout: ["Medical image analysis", "Image segmentation", "Uncertainty quantification", "Explainable AI"],
  sameAs: profiles.map((profile) => profile.href),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-small focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          {children}
          <Footer />
          <CommandPalette />
          <Toaster />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
