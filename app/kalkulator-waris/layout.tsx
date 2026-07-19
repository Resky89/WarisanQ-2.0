import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kalkulator Waris (Faraidh)",
  description: "Mulai hitung pembagian warisan keluarga Anda berdasarkan hukum faraidh secara akurat dan transparan sesuai syariat Islam.",
  openGraph: {
    title: "Kalkulator Waris (Faraidh) - WarisanQ",
    description: "Hitung pembagian warisan keluarga Anda berdasarkan hukum faraidh.",
    url: "/kalkulator-waris",
  },
  alternates: {
    canonical: '/kalkulator-waris',
  }
};

export default function KalkulatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const calculatorSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Kalkulator Waris Islam WarisanQ",
    "url": "https://warisanq.web.id/kalkulator-waris",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires HTML5 and JavaScript",
    "description": "Kalkulator pintar untuk menghitung pembagian harta warisan syariah secara akurat berdasarkan hukum Faraidh Mazhab Syafi'i dan Kompilasi Hukum Islam (KHI) di Indonesia.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "IDR"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
      />
      {children}
    </>
  );
}
