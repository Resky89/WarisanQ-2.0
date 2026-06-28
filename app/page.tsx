'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Scale, BookOpen, Calculator, History, CheckCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const [timelineTab, setTimelineTab] = useState<'pra' | 'awal'>('pra');

  return (
    <div className="flex-1 w-full bg-[#FAF9F6] text-[#212529]">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#212529] text-white py-24 md:py-32 px-6">
        {/* Subtle geometric grid ornament in background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#66E13A_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6 relative z-10">
          <span className="px-4 py-1.5 rounded-full bg-[#66E13A]/10 border border-[#66E13A]/20 text-[#66E13A] text-xs font-bold uppercase tracking-widest select-none">
            ۞ KALKULATOR WARIS SYARIAH ۞
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Pembagian Harta Adil <br className="hidden sm:inline" />
            Sesuai <span className="text-[#66E13A]">Hukum Syariat</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg font-medium max-w-2xl leading-relaxed">
            Hitung porsi waris keluarga Anda secara mudah, akurat, dan transparan berdasarkan Mazhab Syafi'i. Dilengkapi diagram silsilah interaktif serta landasan hukum nasional KHI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <Link href="/kalkulator-waris" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full flex items-center justify-center gap-2 group">
                Mulai Hitung Waris
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </Link>
            <Link href="/mawaris" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full text-white border-white/20 hover:bg-white/5">
                Pelajari Ilmu Faraidh
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Feature Bento Grid Section */}
      <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center flex flex-col gap-3 mb-16">
          <span className="text-[#66E13A] text-sm font-extrabold uppercase tracking-wider">Layanan Utama</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Pelajari & Hitung Warisan Anda</h2>
          <p className="text-zinc-500 text-sm font-medium">Satu platform terintegrasi untuk segala kebutuhan edukasi hukum waris Islam</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Dasar Hukum */}
          <div className="flex flex-col justify-between p-8 bg-white border border-[#212529]/10 rounded-3xl hover:border-[#66E13A]/30 transition-all duration-300 hover:shadow-md group">
            <div className="flex flex-col gap-5">
              <div className="p-4 bg-zinc-50 border border-zinc-100 text-[#212529] rounded-2xl w-fit group-hover:bg-[#66E13A]/5 group-hover:text-[#66E13A] transition-colors duration-300">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Dasar Hukum Mawaris</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Temukan landasan hukum pembagian warisan yang bersumber langsung dari Al-Qur'an, Hadits shahih, serta aturan KHI nasional.
              </p>
            </div>
            <Link href="/hukum-mawaris" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold hover:text-[#66E13A] transition-colors">
              Baca Selengkapnya
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 2: Fiqh Mawaris */}
          <div className="flex flex-col justify-between p-8 bg-white border border-[#212529]/10 rounded-3xl hover:border-[#66E13A]/30 transition-all duration-300 hover:shadow-md group">
            <div className="flex flex-col gap-5">
              <div className="p-4 bg-zinc-50 border border-zinc-100 text-[#212529] rounded-2xl w-fit group-hover:bg-[#66E13A]/5 group-hover:text-[#66E13A] transition-colors duration-300">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Ulasan Fiqh Mawaris</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Kuasai konsep-konsep kunci Faraidh, rukun waris, syarat kewarisan, hingga tata cara hijab mahjub dalam hukum Islam.
              </p>
            </div>
            <Link href="/mawaris" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold hover:text-[#66E13A] transition-colors">
              Pelajari Konsep
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 3: Kalkulator */}
          <div className="flex flex-col justify-between p-8 bg-white border border-[#212529]/10 rounded-3xl hover:border-[#66E13A]/30 transition-all duration-300 hover:shadow-md group">
            <div className="flex flex-col gap-5">
              <div className="p-4 bg-zinc-50 border border-zinc-100 text-[#212529] rounded-2xl w-fit group-hover:bg-[#66E13A]/5 group-hover:text-[#66E13A] transition-colors duration-300">
                <Calculator className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Kalkulator Ahli Waris</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Gunakan aplikasi kalkulator pintar kami untuk menghitung pembagian harta tirkah secara cepat, lengkap dengan visual silsilah.
              </p>
            </div>
            <Link href="/kalkulator-waris" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold hover:text-[#66E13A] transition-colors">
              Mulai Hitung
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Sejarah Mawaris (Interactive Timeline) */}
      <section className="bg-zinc-50 border-y border-[#212529]/5 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-3 text-center mb-12">
            <div className="p-3 bg-[#66E13A]/10 text-[#66E13A] rounded-xl w-fit">
              <History className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Sejarah Hukum Kewarisan</h2>
            <p className="text-zinc-500 text-sm font-medium max-w-lg">
              Bagaimana Islam membawa perubahan revolusioner pada keadilan pembagian harta keluarga.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-white border border-zinc-200 p-1.5 rounded-2xl mb-8 max-w-md mx-auto">
            <button
              onClick={() => setTimelineTab('pra')}
              className={`flex-1 py-3 text-center text-sm font-bold rounded-xl transition-all duration-200 ${
                timelineTab === 'pra'
                  ? 'bg-[#212529] text-white shadow-sm'
                  : 'text-[#212529]/65 hover:text-[#212529]'
              }`}
            >
              Masa Pra-Islam (Jahiliah)
            </button>
            <button
              onClick={() => setTimelineTab('awal')}
              className={`flex-1 py-3 text-center text-sm font-bold rounded-xl transition-all duration-200 ${
                timelineTab === 'awal'
                  ? 'bg-[#212529] text-white shadow-sm'
                  : 'text-[#212529]/65 hover:text-[#212529]'
              }`}
            >
              Masa Awal & Syariat Islam
            </button>
          </div>

          {/* Timeline Content */}
          <div className="bg-white border border-[#212529]/10 rounded-3xl p-8 md:p-12 shadow-sm min-h-[220px]">
            {timelineTab === 'pra' ? (
              <div className="flex flex-col gap-4">
                <h4 className="text-xl font-bold text-red-500">Sistem Jahiliah Diskriminatif</h4>
                <p className="text-zinc-600 text-base leading-relaxed font-medium">
                  Pada masa sebelum datangnya Islam, sistem kewarisan bangsa Arab kuno sangat patriarkal dan diskriminatif. Warisan **hanya diberikan kepada laki-laki dewasa** yang sanggup menunggang kuda dan memikul senjata untuk berperang. 
                </p>
                <p className="text-zinc-600 text-base leading-relaxed font-medium">
                  Kaum perempuan (termasuk istri/janda) dan anak-anak tidak berhak mendapatkan warisan sepeser pun. Bahkan, dalam beberapa kondisi, janda dianggap sebagai barang bawaan yang ikut diwariskan kepada anak laki-laki tertua.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <h4 className="text-xl font-bold text-[#66E13A]">Syariat Islam yang Adil dan Inklusif</h4>
                <p className="text-zinc-600 text-base leading-relaxed font-medium">
                  Dengan datangnya syariat Islam, Allah menetapkan hukum waris secara tegas di Al-Qur'an. Islam **memberikan hak waris kepada seluruh anggota keluarga** tanpa memandang gender maupun usia, termasuk perempuan dan anak kecil (Q.S. An-Nisa: 7).
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 text-sm text-[#212529]/80 font-bold">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#66E13A]" />
                    <span>Perempuan memiliki porsi tersendiri</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#66E13A]" />
                    <span>Pembagian proporsional yang adil</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#66E13A]" />
                    <span>Mengutamakan pelunasan hutang & wasiat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#66E13A]" />
                    <span>Terlindung oleh KHI di Indonesia</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Quick Silsilah Reference Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="border border-[#212529]/15 rounded-3xl p-8 bg-white flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="flex-1 flex flex-col gap-4">
            <span className="px-3 py-1 rounded-xl bg-[#66E13A]/10 text-[#66E13A] text-xs font-extrabold w-fit uppercase">
              Rekomendasi Utama
            </span>
            <h3 className="text-2xl font-extrabold text-[#212529]">Visualisasikan Hasil dengan Cepat</h3>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">
              Kalkulator waris kami terintegrasi dengan diagram silsilah interaktif menggunakan **React Flow**. Heirs/ahli waris dikelompokkan bertingkat dan dihubungkan secara otomatis berdasarkan hubungan darah, sehingga silsilah keluarga terlihat jelas.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 mt-1">
              <ShieldCheck className="h-4 w-4 text-[#66E13A]" />
              <span>Dikonfigurasi otomatis sesuai Mazhab Syafi'i</span>
            </div>
          </div>
          <div className="w-full md:w-[280px] h-[180px] bg-zinc-50 rounded-2xl border border-zinc-200/60 p-4 flex flex-col items-center justify-center text-center gap-3 shrink-0 relative overflow-hidden">
            {/* Minimalist illustrative block representing flow */}
            <div className="flex gap-2">
              <div className="px-3 py-1.5 rounded-lg bg-[#212529] text-white text-xs font-bold">Pewaris</div>
            </div>
            <div className="w-px h-6 bg-zinc-300"></div>
            <div className="flex gap-3">
              <div className="px-3 py-1.5 rounded-lg bg-[#66E13A]/10 border border-[#66E13A]/30 text-[#66E13A] text-xs font-bold">Anak Laki (2/3)</div>
              <div className="px-3 py-1.5 rounded-lg bg-[#66E13A]/10 border border-[#66E13A]/30 text-[#66E13A] text-xs font-bold">Anak Pr (1/3)</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
