import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dasar Hukum Mawaris",
  description: "Dasar hukum pembagian waris syariah yang dirangkum dari nash-nash agama Islam serta kodifikasi hukum (KHI) yang berlaku di Indonesia.",
  openGraph: {
    title: "Dasar Hukum Mawaris - WarisanQ",
    description: "Dasar hukum pembagian waris syariah dan KHI di Indonesia.",
    url: "/hukum-mawaris",
  }
};

export default function HukumMawarisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
