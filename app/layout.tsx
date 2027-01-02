import type { Metadata, Viewport } from "next";
import { Figtree, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-iserif" });

const description =
  "Sanni Opeyemi is a full stack developer building AI-powered recruitment and equity-research products with React, Next.js, TypeScript and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanniapp.vercel.app"),
  title: "Sanni Opeyemi · Full Stack Developer",
  description,
  openGraph: {
    title: "Sanni Opeyemi · Full Stack Developer",
    description,
    images: ["/projects/freddie.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className={`${sans.className} min-h-screen bg-[#07080a] antialiased`}>{children}</body>
    </html>
  );
}
