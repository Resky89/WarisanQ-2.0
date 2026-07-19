import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Penjelasan Mawaris (Fiqh)",
  description: "Pelajari konsep, ketentuan syariat, dan tata cara pembagian waris Islami berdasarkan dalil Al-Qur'an dan Sunnah.",
  openGraph: {
    title: "Penjelasan Mawaris (Fiqh) - WarisanQ",
    description: "Pelajari konsep dan tata cara pembagian waris Islami.",
    url: "/mawaris",
  },
  alternates: {
    canonical: '/mawaris',
  }
};

export default function MawarisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Penjelasan Hukum Mawaris (Fiqh Faraidh)",
    "description": "Pelajari konsep rukun waris, syarat kewarisan, porsi Dzawil Furud, sistem Ashabah, dan pembagian hijab mahjub dalam hukum Islam.",
    "url": "https://warisanq.web.id/mawaris",
    "inLanguage": "id",
    "publisher": {
      "@type": "Organization",
      "name": "WarisanQ",
      "logo": {
        "@type": "ImageObject",
        "url": "https://warisanq.web.id/Logo-WQ.svg"
      }
    },
    "author": {
      "@type": "Organization",
      "name": "WarisanQ Team"
    },
    "datePublished": "2026-01-01T08:00:00+07:00",
    "dateModified": "2026-07-19T08:00:00+07:00"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {children}
    </>
  );
}
