import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hasil Pembagian Waris",
  description: "Laporan lengkap hasil perhitungan pembagian harta warisan keluarga sesuai hukum faraidh.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: '/kalkulator-waris/hasil',
  }
};

export default function HasilLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
