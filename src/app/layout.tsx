import type { Metadata } from "next";
import { Geist, Geist_Mono, Amiri_Quran } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const amiriQuran = Amiri_Quran({
  weight: "400",
  variable: "--font-amiri-quran",
  subsets: ["arabic", "latin"]
});

export const metadata: Metadata = {
  title: "Quranic Wallpapers",
  description: "Generate beautiful wallpapers with Quranic verses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          ${amiriQuran.variable}
          antialiased dark
        `}
      >
        {children}
      </body>
    </html>
  );
}
