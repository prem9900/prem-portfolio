import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageBackdrop } from "@/components/layout/PageBackdrop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Prem · Full-Stack Engineer",
    template: "%s | Prem",
  },
  description:
    "Full-stack engineer shipping production web products in healthcare and analytics — Next.js, TypeScript, Node.js, and system design.",
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "prem" }],
  creator: "prem",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prem.dev",
    siteName: "Prem — Developer Portfolio",
    title: "Prem · Full-Stack Engineer",
    description:
      "Full-Stack Developer specializing in React, Next.js, Node.js, and TypeScript.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prem · Full-Stack Engineer",
    description:
      "Full-Stack Developer specializing in React, Next.js, Node.js, and TypeScript.",
    creator: "@prem",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen text-neutral-900 dark:text-neutral-100 antialiased selection:bg-neutral-900/10 dark:selection:bg-white/10">
        <ThemeProvider>
          <PageBackdrop />
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
