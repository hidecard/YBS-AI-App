import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ybsai.app.arkaryan.net"),
  title: {
    default: "YBS AI — Yangon Bus Service Offline Navigation & Burmese AI Assistant",
    template: "%s | YBS AI",
  },
  description:
    "YBS AI is an offline-first Flutter app for Yangon commuters. Get Burmese-language AI route advice, community-sourced bus updates, live arrival alerts, and a 2-transfer route planner — all without internet.",
  keywords: [
    "YBS AI",
    "Yangon Bus Service",
    "Myanmar Bus",
    "Bus Navigation",
    "Offline Maps",
    "Burmese AI",
    "Yangon Transport",
    "Bus Route Planner",
    "YBS",
    "Yangon",
    "Myanmar",
    "Bus Tracker",
    "Arrival Alerts",
    "Offline Routing",
  ],
  authors: [{ name: "YBS AI Team" }],
  creator: "YBS AI",
  publisher: "YBS AI",
  category: "Transportation",
  classification: "Mobile App",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "YBS AI — Yangon Bus Service with Burmese AI Assistant",
    description:
      "Navigate Yangon's bus network offline with Burmese-language AI assistance, live arrival alerts, and community updates.",
    url: "https://ybsai.app.arkaryan.net",
    siteName: "YBS AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/screenshots/home page.jpg",
        width: 1200,
        height: 630,
        alt: "YBS AI - Yangon Bus Service Offline Navigation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "YBS AI — Yangon Bus Service with Burmese AI Assistant",
    description:
      "Navigate Yangon's bus network offline with Burmese-language AI assistance, live arrival alerts, and community updates.",
    images: ["/screenshots/home page.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "https://ybsai.app.arkaryan.net",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-slate-50 text-slate-900 antialiased pt-16 md:pt-20`}>
        {children}
      </body>
    </html>
  );
}
