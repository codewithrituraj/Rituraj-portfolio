import type { Metadata } from "next";
import { Outfit, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rituraj | Web Developer & AI Builder",
  description:
    "Portfolio of Rituraj, a B.Tech CSE (AI & ML) student building web applications and AI-powered solutions.",
  keywords: [
    "Rituraj",
    "Ritu Raj Sanjay",
    "Web Developer",
    "AI Builder",
    "Portfolio",
    "B.Tech CSE",
    "AI & ML",
    "S-VYASA",
    "Intellipaat",
  ],
  authors: [{ name: "Rituraj (Ritu Raj Sanjay)" }],
  openGraph: {
    title: "Rituraj | Web Developer & AI Builder",
    description:
      "Portfolio of Rituraj, a B.Tech CSE (AI & ML) student building web applications and AI-powered solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rituraj | Web Developer & AI Builder",
    description:
      "Portfolio of Rituraj, a B.Tech CSE (AI & ML) student building web applications and AI-powered solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#05050a] font-sans text-white antialiased selection:bg-violet-500/30 selection:text-violet-200">
        {children}
      </body>
    </html>
  );
}
