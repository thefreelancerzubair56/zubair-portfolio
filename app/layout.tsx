import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar";
import PageTransition from "./Components/PageTransition";
import Footer from "./Components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zubair-portfolio.vercel.app"),
  title: {
    default: "Zubair | Full-Stack Web Developer in Lahore, Pakistan",
    template: "%s | Zubair",
  },
  description:
    "Zubair is a full-stack web developer in Lahore, Pakistan, building modern websites, CRMs, dashboards, and AI chatbot solutions for businesses and startups.",
  applicationName: "Zubair Portfolio",
  authors: [{ name: "Zubair" }],
  creator: "Zubair",
  publisher: "Zubair",
  keywords: [
    "Zubair",
    "full-stack developer Lahore",
    "web developer Pakistan",
    "Next.js developer",
    "React developer",
    "Node.js developer",
    "CRM developer",
    "chatbot developer",
    "portfolio website",
    "website development Pakistan",
    "custom website developer",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zubair | Full-Stack Web Developer in Lahore, Pakistan",
    description:
      "Full-stack web developer creating scalable websites, dashboards, CRMs, and chatbot systems for businesses and startups.",
    url: "https://zubair-portfolio.vercel.app",
    siteName: "Zubair Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zubair | Full-Stack Web Developer",
    description:
      "Modern business websites, CRMs, and AI chatbot solutions built by a full-stack developer in Lahore, Pakistan.",
    creator: "@zubairdev",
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
      className={`${dmSans.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="font-body bg-bg text-ink antialiased overflow-x-hidden">
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}