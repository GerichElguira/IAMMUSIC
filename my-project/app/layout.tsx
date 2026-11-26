// For adding custom fonts with other frameworks, see:
// https://tailwindcss.com/docs/font-family
import "./globals.css";
import type { Metadata } from "next";
import { Abel, Merriweather, Fira_Code } from "next/font/google";
import Navbar from "@/components/navbar";

const fontSans = Abel({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: "400"
});

const fontSerif = Merriweather({
  subsets: ["latin"],
  variable: "--font-serif",
});

const fontMono = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "iListen — Stream Music Anywhere",
  description: "Simple music streaming frontend built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`flex min-h-screen flex-col bg-background text-foreground font-sans ${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} antialiased`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-card py-6 text-center text-xs text-muted-foreground">
          <div className="mx-auto max-w-6xl px-4">
            © 2026 iListen Music. Built with Next.js & Tailwind CSS.
          </div>
        </footer>
      </body>
    </html>
  );
}