import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kenali tim pengembang WarisanQ, latar belakang proyek, visi digitalisasi hukum waris Islam (Faraidh), dan komitmen kami terhadap transparansi perhitungan.",
  openGraph: {
    title: "Tentang Kami - WarisanQ",
    description: "Kenali tim pengembang WarisanQ, latar belakang proyek, dan visi kami.",
    url: "/about",
  },
  alternates: {
    canonical: '/about',
  }
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
