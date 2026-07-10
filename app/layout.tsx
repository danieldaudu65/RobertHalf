import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    default: "JobBoard",
    template: "%s | JobBoard",
  },

  description:
    "Find your next job or hire top talent. Explore opportunities across tech, design, marketing, finance, and Web3.",

  keywords: [
    "Jobs",
    "Hiring",
    "Careers",
    "Remote Jobs",
    "Software Jobs",
    "Web3 Jobs",
    "Design Jobs",
    "Marketing Jobs",
    "Finance Jobs",
    "Recruitment",
  ],

  authors: [{ name: "JobBoard" }],

  creator: "JobBoard",

  applicationName: "JobBoard",

  openGraph: {
    title: "JobBoard",
    description:
      "Discover jobs and hire talented professionals across multiple industries.",
    url: "https://jobboard.com",
    siteName: "JobBoard",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "JobBoard",
    description:
      "Find jobs and hire top talent across tech, design, marketing and more.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#050505] text-white antialiased">
        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}