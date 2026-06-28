'use client';

import React from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { BookOpen, Scale, Landmark } from 'lucide-react';

export default function HukumMawarisPage() {
  const KHIContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <Landmark className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Kompilasi Hukum Islam (KHI)</h3>
      </div>
      <p className="text-zinc-600 text-sm leading-relaxed font-medium">
        Kompilasi Hukum Islam (KHI) di Indonesia mengatur hukum waris nasional bagi umat Islam pada Buku II Bab I-VI Pasal 171 - 193. Berikut adalah ringkasan pasal-pasal kunci:
      </p>

      <Accordion>
        <AccordionItem title="Pasal 171 - Pengertian & Istilah">
          <p className="font-semibold text-[#1E4632] mb-2">Beberapa definisi penting menurut hukum nasional:</p>
          <ul className="list-disc pl-5 flex flex-col gap-2 text-zinc-600 text-sm font-medium">
            <li><strong>Hukum Waris:</strong> Hukum yang mengatur pemindahan hak pemilikan harta peninggalan (tirkah) pewaris, menentukan siapa saja yang berhak menjadi ahli waris dan berapa bagian masing-masing.</li>
            <li><strong>Pewaris:</strong> Orang yang pada saat wafatnya meninggalkan harta warisan.</li>
            <li><strong>Ahli Waris:</strong> Orang yang mempunyai hubungan darah atau hubungan pernikahan dengan pewaris, beragama Islam dan tidak terhalang oleh hukum untuk mewarisi harta.</li>
            <li><strong>Harta Warisan:</strong> Harta bawaan ditambah bagian dari harta bersama setelah dikurangi biaya-biaya hutang dan pengurusan jenazah.</li>
          </ul>
        </AccordionItem>
        <AccordionItem title="Pasal 176 - Porsi Pembagian Anak">
          <p className="text-sm font-medium leading-relaxed">
            Anak perempuan bila hanya satu orang mendapat <strong>separuh (1/2)</strong> bagian, bila dua orang atau lebih mereka bersama-sama mendapat <strong>dua pertiga (2/3)</strong> bagian, dan apabila anak perempuan bersama-sama dengan anak laki-laki, maka bagian anak laki-laki adalah <strong>dua berbanding satu (2:1)</strong> dengan anak perempuan.
          </p>
        </AccordionItem>
        <AccordionItem title="Pasal 177 & 178 - Porsi Orang Tua & Pasangan">
          <p className="text-sm font-medium leading-relaxed mb-3">
            <strong>Ayah:</strong> Mendapat sepertiga (1/3) bagian bila pewaris tidak meninggalkan anak, bila ada anak ia mendapat seperenam (1/6).
          </p>
          <p className="text-sm font-medium leading-relaxed mb-3">
            <strong>Ibu:</strong> Mendapat sepertiga (1/3) bagian bila tidak ada anak atau dua orang saudara/lebih, dan mendapat seperenam (1/6) jika ada anak atau dua orang saudara/lebih.
          </p>
          <p className="text-sm font-medium leading-relaxed mb-3">
            <strong>Duda (Suami):</strong> Mendapat separuh (1/2) bagian bila tidak ada anak, dan seperempat (1/4) bagian jika ada anak.
          </p>
          <p className="text-sm font-medium leading-relaxed">
            <strong>Janda (Istri):</strong> Mendapat seperempat (1/4) bagian jika tidak ada anak, dan seperdelapan (1/8) bagian jika ada anak.
          </p>
        </AccordionItem>
        <AccordionItem title="Pasal 191 - Baitul Mal (Harta Tidak Terbagi)">
          <p className="text-sm font-medium leading-relaxed">
            Bila pewaris tidak meninggalkan ahli waris sama sekali, atau ahli warisnya tidak diketahui, maka harta peninggalannya diserahkan sepenuhnya kepada <strong>Baitul Mal</strong> untuk kepentingan agama Islam dan kesejahteraan umum.
          </p>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const DalilContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <BookOpen className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Dalil Al-Qur'an Al-Karim</h3>
      </div>
      <p className="text-zinc-600 text-sm leading-relaxed font-medium">
        Aturan pembagian warisan dalam Islam bersifat *Tauqifi* (telah ditetapkan secara pasti oleh Allah SWT dalam ayat-ayat Al-Qur'an). Berikut adalah rujukan utamanya:
      </p>

      <Accordion>
        <AccordionItem title="Q.S. An-Nisa Ayat 7 - Kewajiban Waris Laki-laki & Perempuan">
          <div className="flex flex-col gap-4 text-right">
            <span className="text-2xl font-serif text-[#1E4632] leading-loose">
              لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ مِمَّا قَلَّ مِنْهُ أَوْ كَثُرَ ۚ نَصِيبًا مَّفْرُوضًا
            </span>
            <div className="text-left text-sm text-zinc-600 leading-relaxed font-medium mt-1">
              <strong>Artinya:</strong> "Bagi laki-laki ada hak bagian dari harta peninggalan kedua orang tua dan kerabatnya, dan bagi perempuan ada hak bagian (pula) dari harta peninggalan kedua orang tua dan kerabatnya, baik sedikit atau banyak menurut bahagian yang telah ditetapkan."
            </div>
          </div>
        </AccordionItem>
        <AccordionItem title="Q.S. An-Nisa Ayat 11 - Bagian Anak & Orang Tua">
          <div className="flex flex-col gap-4 text-right">
            <span className="text-xl font-serif text-[#1E4632] leading-loose">
              يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ ۚ فَإِن كُنَّ نِسَاءً فَوْقَ اثْنَتَيْنِ فَلَهُنَّ ثُلُثَا مَا تَرَكَ ۖ وَإِن كَانَتْ وَاحِدَةً فَلَهَا النِّصْفُ ۚ وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ مِمَّا تَرَكَ إِن كَانَ لَهُ وَلَدٌ...
            </span>
            <div className="text-left text-sm text-zinc-600 leading-relaxed font-medium mt-1">
              <strong>Artinya:</strong> "Allah mensyariatkan (mewajibkan) kepadamu tentang (pembagian warisan untuk) anak-anakmu, (yaitu) bagian seorang anak laki-laki sama dengan bagian dua orang anak perempuan. Dan jika anak itu semuanya perempuan yang lebih dari dua, maka bagian mereka dua pertiga dari harta yang ditinggalkan. Jika anak perempuan itu seorang saja, maka dia memperoleh setengah (harta). Dan untuk kedua ibu-bapak, bagian masing-masing seperenam dari harta yang ditinggalkan, jika yang meninggal itu mempunyai anak..."
            </div>
          </div>
        </AccordionItem>
        <AccordionItem title="Q.S. An-Nisa Ayat 12 - Bagian Pasangan & Saudara Seibu">
          <div className="flex flex-col gap-4 text-right">
            <span className="text-xl font-serif text-[#1E4632] leading-loose">
              وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ إِن لَّمْ يَكُن لَّهُنَّ وَلَدٌ ۚ فَإِن كَانَ لَهُنَّ وَلَدٌ فَلَكُمُ الرُّبُعُ مِمَّا تَرَكْنَ... وَلَهُنَّ الرُّبُعُ مِمَّا تَرَكْتُمْ إِن لَّمْ يَكُن لَّكُمْ وَلَدٌ ۚ فَإِن كَانَ لَكُمْ وَلَدٌ فَلَهُنَّ الثُّمُنُ مِمَّا تَرَكْتُمْ...
            </span>
            <div className="text-left text-sm text-zinc-600 leading-relaxed font-medium mt-1">
              <strong>Artinya:</strong> "Dan bagianmu (suami-suami) adalah seperdua dari harta yang ditinggalkan oleh istri-istrimu, jika mereka tidak mempunyai anak. Jika mereka mempunyai anak, maka kamu mendapat seperempat dari harta yang ditinggalkannya... Para istri memperoleh seperempat harta yang kamu tinggalkan jika kamu tidak mempunyai anak. Jika kamu mempunyai anak, maka para istri memperoleh seperelapan dari harta yang kamu tinggalkan..."
            </div>
          </div>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const HaditsContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <Scale className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Hadits Rasulullah SAW</h3>
      </div>
      <p className="text-zinc-600 text-sm leading-relaxed font-medium">
        Hadits Rasulullah SAW memperjelas hukum pembagian waris dan memotivasi umat Islam untuk mempelajari ilmu Faraidh. Rujukan utamanya meliputi:
      </p>

      <Accordion>
        <AccordionItem title="Hadits Riwayat Bukhari - Membagikan kepada Ahli Waris Utama">
          <p className="font-semibold text-[#1E4632] mb-1">Sabda Rasulullah SAW:</p>
          <blockquote className="border-l-4 border-[#C5A059] pl-4 py-1 italic text-[#1B2921] my-3 text-sm font-medium">
            "Berikanlah bagian-bagian warisan yang telah ditetapkan itu kepada yang berhak. Sisanya menjadi hak laki-laki yang paling utama (paling dekat hubungan kekerabatannya)."
          </blockquote>
          <p className="text-xs text-zinc-500 font-medium">
            (HR. Bukhari No. 6732 dan Muslim No. 1615, dari jalur Ibnu Abbas r.a.)
          </p>
        </AccordionItem>
        <AccordionItem title="Hadits Ibnu Majah - Pentingnya Belajar Ilmu Faraidh">
          <p className="font-semibold text-[#1E4632] mb-1">Anjuran Nabi Muhammad SAW:</p>
          <blockquote className="border-l-4 border-[#C5A059] pl-4 py-1 italic text-[#1B2921] my-3 text-sm font-medium">
            "Pelajarilah ilmu faraidh (kewarisan) dan ajarkanlah, karena ia merupakan setengah dari ilmu dan ia adalah ilmu yang pertama kali akan dicabut dari umatku."
          </blockquote>
          <p className="text-xs text-zinc-500 font-medium">
            (HR. Ibnu Majah No. 2719 dan Al-Hakim, dari jalur Abu Hurairah r.a.)
          </p>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const tabs = [
    { id: 'dalil', label: 'Dalil Al-Qur\'an', content: DalilContent },
    { id: 'hadits', label: 'Hadits Nabi', content: HaditsContent },
    { id: 'khi', label: 'KHI (Hukum Indonesia)', content: KHIContent },
  ];

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-12 px-6">
      <div className="flex flex-col gap-3 mb-10 text-center md:text-left">
        <span className="text-[#C5A059] text-sm font-extrabold uppercase tracking-wider">
          Sumber Rujukan
        </span>
        <h1 className="text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Dasar Hukum Mawaris
        </h1>
        <p className="text-zinc-500 text-base font-medium max-w-2xl">
          Dasar hukum pembagian waris syariah yang dirangkum dari nash-nash agama Islam serta kodifikasi hukum yang berlaku di Indonesia.
        </p>
      </div>

      <Tabs tabs={tabs} defaultTabId="dalil" />
    </div>
  );
}
