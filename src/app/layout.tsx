import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "YBS AI (Yangon Bus Service) - Offline Bus Navigation with Burmese AI Assistant",
  description:
    "YBS AI is an offline-first Flutter app for navigating Yangon's bus network with Burmese-language AI assistance, community updates, and live arrival alerts.",
  keywords: [
    "YBS AI",
    "Yangon Bus Service",
    "Myanmar Bus",
    "Bus Navigation",
    "Offline Maps",
    "Burmese AI",
    "Yangon Transport",
    "Bus Route Planner",
  ],
  openGraph: {
    title: "YBS AI - Yangon Bus Service with AI Assistant",
    description:
      "Navigate Yangon's bus network offline with Burmese-language AI assistance, live arrival alerts, and community updates.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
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
