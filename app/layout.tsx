import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollInitializer from "@/components/layout/ScrollInitializer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://warisanq.vercel.app'),
  title: {
    default: "WarisanQ - Kalkulator Waris Islam Sesuai Syariat",
    template: "%s | WarisanQ",
  },
  description: "Aplikasi kalkulator waris syariah online berdasarkan hukum waris Islam (faraidh) dan Kompilasi Hukum Islam (KHI) Indonesia. Hitung warisan dengan mudah dan akurat.",
  keywords: ["kalkulator waris", "faraidh", "warisan islam", "pembagian harta warisan", "hukum waris islam", "khi", "warisanq", "kalkulator faraidh"],
  authors: [{ name: "WarisanQ Team" }],
  openGraph: {
    title: "WarisanQ - Kalkulator Waris Islam",
    description: "Hitung pembagian harta warisan sesuai syariat Islam (faraidh) dengan mudah, cepat, dan akurat.",
    url: "/",
    siteName: "WarisanQ",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WarisanQ - Kalkulator Waris Islam",
    description: "Kalkulator pembagian harta warisan sesuai syariat Islam (Faraidh).",
  },
  icons: {
    icon: "/Logo-WQ.svg",
    apple: "/Logo-WQ.svg",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F6F0] text-[#1B2921]">
        <ScrollInitializer />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
