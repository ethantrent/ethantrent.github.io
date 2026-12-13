import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppChrome } from "@/components/AppChrome";
import { siteConfig, siteUrl } from "@/data/site";
import { themeBootScript } from "@/lib/theme";

const geist = localFont({
  src: "./fonts/geist-normal.woff2", variable: "--font-geist",
  weight: "100 900", display: "swap",
});
const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteConfig.title, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title, description: siteConfig.description, url: "/",
    siteName: siteConfig.name, locale: "en_US", type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ethan Trent · Product, software, and life in Dallas–Fort Worth" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#171B1E" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geist.variable} ${instrument.variable} h-full`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootScript }} /></head>
      <body className="flex min-h-full flex-col bg-bg font-sans text-fg antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
