'use client';

import React, { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { Search, HelpCircle, Book, MessageSquare, Info } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

interface GlossaryItem {
  term: string;
  arabic: string;
  definition: string;
}

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const faqs: FaqItem[] = [
    {
      question: 'Apa itu WarisanQ?',
      answer: 'WarisanQ 2.0 adalah aplikasi kalkulator waris syariah online yang membantu Anda menghitung pembagian harta warisan (mawaris/faraidh) berdasarkan ketentuan Fiqh Islam (terutama Mazhab Syafi\'i) dan regulasi nasional Kompilasi Hukum Islam (KHI) di Indonesia secara adil, akurat, dan transparan.'
    },
    {
      question: 'Bagaimana cara kerja kalkulator waris syariah di WarisanQ?',
      answer: 'Kalkulator ini bekerja dalam 3 langkah mudah: (1) Masukkan jumlah total harta warisan dan kewajiban pewaris (utang, biaya jenazah, wasiat) untuk menghitung harta bersih (tirkah). (2) Tentukan ahli waris yang ditinggalkan dengan memilih jenis kelamin dan status hubungan keluarga. (3) Dapatkan hasil perhitungan bagian masing-masing ahli waris secara rinci disertai diagram alir pembagian yang transparan.'
    },
    {
      question: 'Apa perbedaan antara hukum waris Kompilasi Hukum Islam (KHI) dan Fiqh Mazhab Syafi\'i?',
      answer: 'Perbedaan utama terletak pada kodifikasi hukum di Indonesia. Fiqh Mazhab Syafi\'i berpedoman pada kaidah fiqh murni (seperti tidak adanya ahli waris pengganti), sementara KHI (Inpres No. 1 Tahun 1991) mengadopsi pranata khusus hukum Indonesia seperti "Ahli Waris Pengganti" (Pasal 185) untuk anak dari anak yang meninggal lebih dulu, serta Wasiat Wajibah untuk anak/orang tua angkat.'
    },
    {
      question: 'Apa yang dimaksud dengan perhitungan Aul dan Radd?',
      answer: 'Aul terjadi jika jumlah pecahan bagian para ahli waris (Dzawil Furud) lebih besar dari 1 (penyebut lebih kecil dari pembilang), sehingga nilai harta kurang. Penyelesaiannya adalah membesarkan asal masalah (penyebut) sehingga bagian setiap ahli waris berkurang secara proporsional. Sebaliknya, Radd terjadi jika harta masih bersisa setelah dibagikan tetapi tidak ada ahli waris ashabah (penerima sisa). Sisa harta tersebut dikembalikan kepada ahli waris Dzawil Furud (selain suami/istri menurut mazhab jumhur).'
    },
    {
      question: 'Apakah aplikasi ini dapat digunakan untuk pembagian waris non-Muslim?',
      answer: 'Tidak. WarisanQ dirancang khusus untuk menghitung pembagian waris berdasarkan hukum Islam (faraidh) baik dari fiqh Mazhab Syafi\'i maupun aturan perdata Islam di Indonesia (KHI). Untuk non-Muslim, hukum waris diatur dalam Hukum Waris Perdata Barat (KUHPer/BW) atau Hukum Waris Adat setempat.'
    }
  ];

  const glossary: GlossaryItem[] = [
    {
      term: 'Faraidh',
      arabic: 'الفرائض',
      definition: 'Ilmu yang mempelajari tentang perhitungan dan pembagian harta peninggalan orang yang meninggal dunia kepada ahli waris yang berhak sesuai hukum Islam.'
    },
    {
      term: 'Tirkah',
      arabic: 'التركة',
      definition: 'Seluruh harta peninggalan pewaris setelah dikurangi biaya pengurusan jenazah, pelunasan utang, dan penunaian wasiat yang sah.'
    },
    {
      term: 'Dzawil Furud',
      arabic: 'ذوو الفروض',
      definition: 'Ahli waris yang bagian warisannya telah ditentukan secara pasti di dalam Al-Qur\'an atau Hadits, seperti 1/2, 1/4, 1/3, 1/6, 1/8, atau 2/3.'
    },
    {
      term: 'Ashabah',
      arabic: 'العصبة',
      definition: 'Ahli waris yang tidak memiliki bagian tetap, melainkan menerima sisa harta warisan setelah bagian ahli waris Dzawil Furud dibagikan.'
    },
    {
      term: 'Hajib',
      arabic: 'الحاجب',
      definition: 'Ahli waris yang menghalangi ahli waris lain untuk menerima warisan, baik menghalangi sepenuhnya (Hajib Hirman) atau sekadar mengurangi porsi bagiannya (Hajib Nuqsan).'
    },
    {
      term: 'Mahjub',
      arabic: 'المحجوب',
      definition: 'Ahli waris yang bagian warisannya terhalang atau berkurang porsinya karena keberadaan ahli waris lain yang lebih dekat kekerabatannya.'
    },
    {
      term: 'Kalalah',
      arabic: 'الكلالة',
      definition: 'Seseorang yang meninggal dunia tanpa memiliki anak (keturunan ke bawah) dan tanpa memiliki ayah (asal usul ke atas).'
    },
    {
      term: 'Aul',
      arabic: 'العول',
      definition: 'Metode penyesuaian porsi pembagian waris dengan menaikkan asal masalah (penyebut) karena jumlah bagian pasti ahli waris melebihi total harta yang tersedia.'
    },
    {
      term: 'Radd',
      arabic: 'الرد',
      definition: 'Metode pengembalian sisa harta waris secara proporsional kepada para ahli waris Dzawil Furud apabila seluruh bagian utama telah dibagikan dan tidak ada ashabah.'
    },
    {
      term: 'Baitul Mal',
      arabic: 'بيت المال',
      definition: 'Lembaga keuangan publik/negara Islam yang berhak menerima sisa harta warisan pewaris jika pewaris tidak meninggalkan ahli waris sama sekali.'
    }
  ];

  // Filtering logic
  const filteredFaqs = faqs.filter(
    faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (typeof faq.answer === 'string' && faq.answer.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredGlossary = glossary.filter(
    item =>
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.arabic.includes(searchQuery) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const FaqContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <HelpCircle className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Tanya Jawab Populer</h3>
      </div>
      
      {filteredFaqs.length > 0 ? (
        <Accordion>
          {filteredFaqs.map((faq, index) => (
            <AccordionItem key={index} title={faq.question}>
              <div className="text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
                {faq.answer}
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="text-center py-8 text-zinc-400 font-medium">
          Tidak ada pertanyaan yang sesuai dengan kata kunci "{searchQuery}"
        </div>
      )}
    </div>
  );

  const GlossaryContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <Book className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Kamus Istilah Arab Faraidh</h3>
      </div>

      {filteredGlossary.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGlossary.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-50 border border-zinc-100 hover:border-[#C5A059] p-5 rounded-2xl flex flex-col gap-2.5 transition-colors duration-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-extrabold text-base text-[#1E4632]">{item.term}</span>
                <span className="font-serif text-[#C5A059] text-lg font-bold" dir="rtl">
                  {item.arabic}
                </span>
              </div>
              <p className="text-xs md:text-sm text-zinc-500 font-semibold leading-relaxed">
                {item.definition}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-zinc-400 font-medium">
          Tidak ada istilah arab yang sesuai dengan kata kunci "{searchQuery}"
        </div>
      )}
    </div>
  );

  const tabs = [
    { id: 'tanya-jawab', label: 'Tanya Jawab (FAQ)', content: FaqContent },
    { id: 'kamus-istilah', label: 'Kamus Istilah Arab', content: GlossaryContent }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Apa itu WarisanQ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "WarisanQ 2.0 adalah aplikasi kalkulator waris syariah online yang membantu Anda menghitung pembagian harta warisan (mawaris/faraidh) berdasarkan ketentuan Fiqh Islam (terutama Mazhab Syafi'i) dan regulasi nasional Kompilasi Hukum Islam (KHI) di Indonesia secara adil, akurat, dan transparan."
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
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-16 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Header */}
      <div className="flex flex-col gap-3 mb-10 text-center md:text-left">
        <span className="text-[#C5A059] text-xs md:text-sm font-extrabold uppercase tracking-widest">
          Bantuan
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          FAQ & Kamus Mawaris
        </h1>
        <p className="text-zinc-500 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
          Temukan jawaban atas pertanyaan umum serta pemahaman istilah-istilah Arab penting dalam ilmu pembagian waris Islam (Faraidh).
        </p>
      </div>

      {/* Search Input */}
      <div className="relative w-full mb-8 shadow-xs rounded-2xl bg-white border border-[#1E4632]/10 overflow-hidden flex items-center px-4 hover:border-[#1E4632]/35 focus-within:border-[#C5A059] transition-all">
        <Search className="h-5 w-5 text-zinc-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari pertanyaan atau istilah arab (misal: Ashabah, Aul, KHI)..."
          className="w-full bg-transparent px-3 py-4 text-sm font-semibold text-[#1B2921] placeholder-zinc-400 outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-[10px] uppercase font-bold tracking-widest text-[#1E4632] hover:text-[#8B6914] bg-[#1E4632]/5 px-2.5 py-1 rounded-lg cursor-pointer"
          >
            Bersihkan
          </button>
        )}
      </div>

      {/* Main Tabs */}
      <Tabs tabs={tabs} defaultTabId="tanya-jawab" />

      {/* Quick Fiqh Info */}
      <div className="mt-10 bg-[#F7F6F0] border border-[#1E4632]/10 rounded-2xl p-5 flex gap-4 items-start shadow-xs">
        <Info className="h-5 w-5 text-[#C5A059] shrink-0 mt-0.5" />
        <div className="text-xs md:text-sm text-zinc-600 leading-relaxed font-semibold">
          <span className="font-extrabold text-[#1E4632]">Rujukan Ilmu Faraidh:</span> Pembagian dalam aplikasi ini mengacu pada hukum asal di kitab fiqh Mazhab Syafi'i (seperti pembagian asal masalah dan ashabah) serta disesuaikan dengan Inpres No. 1 Tahun 1991 tentang Kompilasi Hukum Islam (KHI) di Indonesia.
        </div>
      </div>
    </div>
  );
}
