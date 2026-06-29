'use client';

import React from 'react';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { HelpCircle } from 'lucide-react';

export default function MawarisPage() {
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-12 px-6">
      <div className="flex flex-col gap-3 mb-10 text-center md:text-left">
        <span className="text-[#C5A059] text-sm font-extrabold uppercase tracking-wider">
          Panduan Keilmuan
        </span>
        <h1 className="text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Penjelasan Mawaris (Fiqh)
        </h1>
        <p className="text-zinc-500 text-base font-medium max-w-2xl">
          Pahami konsep-konsep krusial dalam pembagian waris syariah untuk menghindari salah kaprah dan perselisihan keluarga.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Side: Summary box */}
        <div className="md:col-span-1 flex flex-col gap-6">
          <div className="bg-[#1E4632] text-[#F7F6F0] p-6 rounded-2xl flex flex-col gap-4 shadow-sm">
            <div className="p-3 bg-[#C5A059]/15 text-[#C5A059] rounded-xl w-fit">
              <HelpCircle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold">Mengapa Belajar Faraidh?</h3>
            <p className="text-[#F7F6F0]/80 text-sm leading-relaxed font-medium">
              Ilmu waris sering disebut setengah dari ilmu Islam karena erat kaitannya dengan kemaslahatan hidup manusia setelah kematian kerabatnya.
            </p>
          </div>
        </div>

        {/* Right Side: Accordion explanations */}
        <div className="md:col-span-2">
          <Accordion>
            <AccordionItem title="Apa itu Mawaris & Faraidh?" isOpenDefault={true}>
              <p className="mb-3">
                <strong>Mawaris</strong> (atau Faraidh) adalah ilmu keislaman yang membahas tentang cara pembagian harta warisan kepada orang-orang yang berhak menerimanya (Ahli Waris).
              </p>
              <p>
                Hukum menerapkannya secara syar'i adalah <strong>Fardhu Kifayah</strong> bagi masyarakat umum, dan menjadi <strong>Fardhu 'Ain</strong> bagi pihak keluarga yang sedang melaksanakan pembagian warisan demi keadilan dan keabsahan muamalah harta.
              </p>
            </AccordionItem>
            <AccordionItem title="Harta Warisan (Tirkah)">
              <p className="mb-3">
                Tidak semua harta yang ditinggalkan almarhum langsung dibagi. Ada empat kewajiban atas harta peninggalan yang wajib diselesaikan terlebih dahulu secara berurutan:
              </p>
              <ol className="list-decimal pl-5 flex flex-col gap-1.5 font-medium text-sm">
                <li><strong>Tazhij (Pemulasaraan):</strong> Biaya memandikan, mengkafani, hingga menguburkan jenazah.</li>
                <li><strong>Hutang:</strong> Melunasi hutang almarhum (zakat yang tertunda, hutang komersil, dll.).</li>
                <li><strong>Wasiat:</strong> Melaksanakan wasiat almarhum (maksimal 1/3 dari sisa harta bersih).</li>
                <li><strong>Al-Irst (Pembagian):</strong> Sisa harta bersih inilah yang kemudian dibagi secara Faraidh.</li>
              </ol>
            </AccordionItem>
            <AccordionItem title="Hijab / Penghalang (Al-Hujub)">
              <p className="mb-3">
                <strong>Al-Hujub</strong> adalah konsep dalam Faraidh di mana seorang ahli waris terhalangi untuk menerima warisan (baik sebagian atau seluruhnya) karena adanya ahli waris yang lebih dekat kekerabatannya.
              </p>
              <ul className="list-disc pl-5 flex flex-col gap-2 font-medium text-sm">
                <li><strong>Hijab Hirman (Total):</strong> Menghalangi seseorang secara penuh. Contoh: Cucu laki-laki terhalangi penuh apabila ada Anak laki-laki kandung.</li>
                <li><strong>Hijab Nuqsan (Sebagian):</strong> Mengurangi porsi ahli waris. Contoh: Suami mendapat 1/2 jika istri wafat tanpa anak, namun berkurang menjadi 1/4 jika ada anak.</li>
              </ul>
            </AccordionItem>
            <AccordionItem title="Kasus Khusus: Aul ('Aul)">
              <p className="mb-2">
                Kasus <strong>Aul</strong> terjadi ketika jumlah porsi pecahan seluruh ahli waris yang berhak ternyata **lebih besar dari 1** (misalnya total penjumlahan penyebut porsi menjadi 8/6 atau 17/12).
              </p>
              <p>
                Penyelesaiannya adalah dengan meningkatkan angka penyebut (sehingga nilai nominal porsi masing-masing ahli waris diturunkan secara adil dan proporsional tanpa ada yang kehilangan haknya).
              </p>
            </AccordionItem>
            <AccordionItem title="Kasus Khusus: Radd (Radd)">
              <p className="mb-2">
                Kasus <strong>Radd</strong> adalah kebalikan dari Aul, terjadi saat sisa harta masih ada setelah dibagikan ke ahli waris Ashabul Furudh, namun **tidak ada ahli waris asabah** (penerima sisa).
              </p>
              <p>
                Sisa harta tersebut dikembalikan (radd) kepada ahli waris yang ada secara proporsional sesuai dengan bagian masing-masing, kecuali suami dan istri (tidak berhak menerima radd menurut mazhab Syafi'i).
              </p>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
