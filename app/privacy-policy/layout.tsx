import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Kebijakan privasi platform WarisanQ. Kami berkomitmen melindungi privasi data keluarga dan rincian harta waris yang Anda kalkulasikan.",
  openGraph: {
    title: "Kebijakan Privasi - WarisanQ",
    description: "Kebijakan privasi data pengguna aplikasi kalkulator waris syariah WarisanQ.",
    url: "/privacy-policy",
  },
  alternates: {
    canonical: '/privacy-policy',
  }
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
