import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ketentuan Layanan",
  description: "Syarat dan ketentuan penggunaan platform perhitungan warisan Islam online WarisanQ.",
  openGraph: {
    title: "Ketentuan Layanan - WarisanQ",
    description: "Syarat dan ketentuan penggunaan platform perhitungan warisan Islam online WarisanQ.",
    url: "/terms-of-service",
  },
  alternates: {
    canonical: '/terms-of-service',
  }
};

export default function TermsOfServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
