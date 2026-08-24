import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AccessForge — Make Your Website Accessible",
  description:
    "Discover accessibility problems on your website and get clear recommendations for fixing them.",
  applicationName: "AccessForge",
  keywords: [
    "web accessibility",
    "WCAG",
    "accessibility scan",
    "toegankelijkheid",
    "website audit",
  ],
  openGraph: {
    title: "AccessForge — Make Your Website Accessible",
    description:
      "Discover accessibility problems on your website and get clear recommendations for fixing them.",
    siteName: "AccessForge",
    type: "website",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "AccessForge — Make Your Website Accessible",
    description:
      "Discover accessibility problems on your website and get clear recommendations for fixing them.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05070e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
