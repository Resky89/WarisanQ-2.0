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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://warisanq.web.id'),
  title: {
    default: "WarisanQ - Kalkulator Waris Islam Sesuai Syariat",
    template: "%s | WarisanQ",
  },
  description: "Aplikasi kalkulator waris syariah online berdasarkan hukum waris Islam (faraidh) dan Kompilasi Hukum Islam (KHI) Indonesia. Hitung warisan dengan mudah dan akurat.",
  keywords: ["kalkulator waris", "faraidh", "warisan islam","warisan", "pembagian harta warisan", "hukum waris islam", "khi", "warisanq", "kalkulator faraidh", "WarisanQ", "Mawaris", "Kalkulator Warisan"],
  authors: [
    { name: "Muhammad Resky Prabowo Sutejo", url: "https://reskyprabowo.my.id" },
    { name: "Fauzan Taslim Hidayat", url: "https://fauzantaslim.my.id" }
  ],
  openGraph: {
    title: "WarisanQ - Kalkulator Waris Islam",
    description: "Hitung pembagian harta warisan sesuai syariat Islam (faraidh) dengan mudah, cepat, dan akurat.",
    url: "/",
    siteName: "WarisanQ",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'WarisanQ - Kalkulator Waris Islam Sesuai Syariat',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WarisanQ - Kalkulator Waris Islam",
    description: "Kalkulator pembagian harta warisan sesuai syariat Islam (Faraidh).",
    images: ['/opengraph-image'],
  },
  icons: {
    icon: [
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/Logo-WQ.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
    other: [
      { rel: 'android-chrome', url: '/android-chrome-192.png', sizes: '192x192' },
      { rel: 'android-chrome', url: '/android-chrome-512.png', sizes: '512x512' },
    ],
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "WarisanQ",
    "url": "https://warisanq.web.id",
    "logo": "https://warisanq.web.id/Logo-WQ.svg",
    "description": "Aplikasi kalkulator waris syariah online berdasarkan hukum waris Islam (faraidh) dan Kompilasi Hukum Islam (KHI) Indonesia. Hitung warisan dengan mudah dan akurat.",
    "sameAs": [
      "https://github.com/Resky89/WarisanQ-2.0"
    ]
  };

  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F6F0] text-[#1B2921]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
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
