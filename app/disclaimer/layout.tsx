import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer & Sanggahan Hukum",
  description: "Sanggahan hukum penggunaan aplikasi kalkulator waris Islam WarisanQ. Informasi hasil perhitungan bersifat edukasi dan rujukan awal.",
  openGraph: {
    title: "Disclaimer & Sanggahan Hukum - WarisanQ",
    description: "Sanggahan hukum penggunaan aplikasi kalkulator waris Islam WarisanQ.",
    url: "/disclaimer",
  },
  alternates: {
    canonical: '/disclaimer',
  }
};

export default function DisclaimerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
