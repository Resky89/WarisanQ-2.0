import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kalkulator Waris (Faraidh)",
  description: "Mulai hitung pembagian warisan keluarga Anda berdasarkan hukum faraidh secara akurat dan transparan sesuai syariat Islam.",
  openGraph: {
    title: "Kalkulator Waris (Faraidh) - WarisanQ",
    description: "Hitung pembagian warisan keluarga Anda berdasarkan hukum faraidh.",
    url: "/kalkulator-waris",
  }
};

export default function KalkulatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
