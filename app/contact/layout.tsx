import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description: "Hubungi tim WarisanQ untuk pertanyaan, feedback, kemitraan, atau konsultasi terkait pembagian harta waris syariah online.",
  openGraph: {
    title: "Hubungi Kami - WarisanQ",
    description: "Hubungi tim WarisanQ untuk pertanyaan, feedback, atau konsultasi terkait hukum waris.",
    url: "/contact",
  },
  alternates: {
    canonical: '/contact',
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
