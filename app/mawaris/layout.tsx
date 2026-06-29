import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Penjelasan Mawaris (Fiqh)",
  description: "Pelajari konsep, ketentuan syariat, dan tata cara pembagian waris Islami berdasarkan dalil Al-Qur'an dan Sunnah.",
  openGraph: {
    title: "Penjelasan Mawaris (Fiqh) - WarisanQ",
    description: "Pelajari konsep dan tata cara pembagian waris Islami.",
    url: "/mawaris",
  }
};

export default function MawarisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
