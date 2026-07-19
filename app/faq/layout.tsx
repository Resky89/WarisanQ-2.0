import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tanya Jawab (FAQ) & Istilah Mawaris",
  description: "Pertanyaan umum seputar pembagian waris Islam (faraidh), penjelasan Ashabah, Dzawil Furud, Hijab Mahjub, serta cara kerja kalkulator waris.",
  openGraph: {
    title: "Pertanyaan Umum (FAQ) & Istilah Faraidh - WarisanQ",
    description: "Pertanyaan umum seputar pembagian waris Islam (faraidh), penjelasan Ashabah, Dzawil Furud, Hijab Mahjub, serta cara kerja kalkulator waris.",
    url: "/faq",
  },
  alternates: {
    canonical: '/faq',
  }
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apa itu WarisanQ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "WarisanQ adalah aplikasi kalkulator waris syariah online yang membantu Anda menghitung pembagian harta warisan (mawaris/faraidh) berdasarkan ketentuan Fiqh Islam (terutama Mazhab Syafi'i) dan regulasi nasional Kompilasi Hukum Islam (KHI) di Indonesia secara adil, akurat, dan transparan."
        }
      },
      {
        "@type": "Question",
        "name": "Bagaimana cara kerja kalkulator waris syariah di WarisanQ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kalkulator ini bekerja dalam 3 langkah mudah: (1) Masukkan jumlah total harta warisan dan kewajiban pewaris (utang, biaya jenazah, wasiat) untuk menghitung harta bersih (tirkah). (2) Tentukan ahli waris yang ditinggalkan dengan memilih jenis kelamin dan status hubungan keluarga. (3) Dapatkan hasil perhitungan bagian masing-masing ahli waris secara rinci disertai diagram alir pembagian yang transparan."
        }
      },
      {
        "@type": "Question",
        "name": "Apa perbedaan antara hukum waris Kompilasi Hukum Islam (KHI) dan Fiqh Mazhab Syafi'i?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Perbedaan utama terletak pada kodifikasi hukum di Indonesia. Fiqh Mazhab Syafi'i berpedoman pada kaidah fiqh murni (seperti tidak adanya ahli waris pengganti), sementara KHI (Inpres No. 1 Tahun 1991) mengadopsi pranata khusus hukum Indonesia seperti 'Ahli Waris Pengganti' (Pasal 185) untuk anak dari anak yang meninggal lebih dulu, serta Wasiat Wajibah untuk anak/orang tua angkat."
        }
      },
      {
        "@type": "Question",
        "name": "Apa yang dimaksud dengan perhitungan Aul dan Radd?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Aul terjadi jika jumlah pecahan bagian para ahli waris (Dzawil Furud) lebih besar dari 1 (penyebut lebih kecil dari pembilang), sehingga nilai harta kurang. Penyelesaiannya adalah membesarkan asal masalah (penyebut) sehingga bagian setiap ahli waris berkurang secara proporsional. Sebaliknya, Radd terjadi jika harta masih bersisa setelah dibagikan tetapi tidak ada ahli waris ashabah (penerima sisa). Sisa harta tersebut dikembalikan kepada ahli waris Dzawil Furud (selain suami/istri menurut mazhab jumhur)."
        }
      },
      {
        "@type": "Question",
        "name": "Apakah aplikasi ini dapat digunakan untuk pembagian waris non-Muslim?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tidak. WarisanQ dirancang khusus untuk menghitung pembagian waris berdasarkan hukum Islam (faraidh) baik dari fiqh Mazhab Syafi'i maupun aturan perdata Islam di Indonesia (KHI). Untuk non-Muslim, hukum waris diatur dalam Hukum Waris Perdata Barat (KUHPer/BW) atau Hukum Waris Adat setempat."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}
