import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { AmbientBackground } from "@/components/effects/ambient-background";
import { BootScreen } from "@/components/effects/boot-screen";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans-ui",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gazinafisrafi.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gazi Nafis Rafi | Full-Stack Developer",
    template: "%s | Gazi Nafis Rafi",
  },
  description:
    "Portfolio of Gazi Nafis Rafi — a full-stack developer building fast, typed web products with Next.js, Node, PostgreSQL and LLM-backed features.",
  keywords: [
    "Gazi Nafis Rafi",
    "Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "AI Engineer",
    "LangChain",
    "Portfolio",
  ],
  authors: [{ name: "Gazi Nafis Rafi" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Gazi Nafis Rafi",
    title: "Gazi Nafis Rafi | Full-Stack Developer",
    description:
      "Building fast, typed web products with Next.js, Node and LLM-backed features.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gazi Nafis Rafi | Full-Stack Developer",
    description:
      "Building fast, typed web products with Next.js, Node and LLM-backed features.",
  },
  icons: {
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="scanlines noise-overlay">
        <AppProviders>
          <BootScreen />
          <AmbientBackground />
          <ScrollProgress />
          <CustomCursor />
          {children}
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
