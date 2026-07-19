import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dasar Hukum Mawaris",
  description: "Dasar hukum pembagian waris syariah yang dirangkum dari nash-nash agama Islam serta kodifikasi hukum (KHI) yang berlaku di Indonesia.",
  openGraph: {
    title: "Dasar Hukum Mawaris - WarisanQ",
    description: "Dasar hukum pembagian waris syariah dan KHI di Indonesia.",
    url: "/hukum-mawaris",
  },
  alternates: {
    canonical: '/hukum-mawaris',
  }
};

export default function HukumMawarisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Dasar Hukum Kewarisan Islam di Indonesia",
    "description": "Dasar hukum pembagian waris syariah yang dirangkum dari nash Al-Qur'an, Hadits, serta Kompilasi Hukum Islam (KHI) di Indonesia.",
    "url": "https://warisanq.web.id/hukum-mawaris",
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
