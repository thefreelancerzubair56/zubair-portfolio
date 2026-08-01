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
  title: "Zubair — Web Programmer & Full-Stack Developer",
  description:
    "Portfolio of Zubair, a full-stack developer based in lahore,Pakistan.",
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