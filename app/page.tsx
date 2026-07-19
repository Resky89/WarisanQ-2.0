'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Scale, BookOpen, Calculator, CheckCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ReferenceFlowDiagram } from '@/components/diagram/ReferenceFlowDiagram';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Home() {
  const [timelineTab, setTimelineTab] = useState<'pra' | 'awal'>('pra');
  const heroRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Left Column Stagger Entry (on mount)
    if (heroRef.current) {
      const elements = heroRef.current.children;
      gsap.set(elements, { y: 24, opacity: 0 });
      gsap.to(elements, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        delay: 0.1,
      });
    }

    // 1b. Hero Right Column (Mockup Card) Stagger/Scale Entry (on mount)
    if (mockupRef.current) {
      gsap.fromTo(mockupRef.current,
        { y: 35, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          delay: 0.45,
        }
      );
    }

    // 2. Section Headers entry animation on scroll (Layanan, Sejarah, Diagram)
    gsap.utils.toArray('.animate-scroll-header').forEach((header: any) => {
      gsap.fromTo(header,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 88%',
          }
        }
      );
    });

    // 3. Layanan Bento Grid Cards stagger entry on scroll
    if (cardsRef.current) {
      const cards = cardsRef.current.children;
      gsap.fromTo(cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          }
        }
      );
    }

    // 4. Sejarah Timeline items stagger slide up on scroll
    gsap.fromTo('.animate-scroll-timeline-content',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.animate-scroll-timeline-content',
          start: 'top 85%',
        }
      }
    );

    // 5. Diagram section canvas slide up on scroll
    gsap.fromTo('.animate-scroll-diagram-content',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.animate-scroll-diagram-content',
          start: 'top 85%',
        }
      }
    );
  }, []);

  return (
    <div className="flex-1 w-full bg-[#F7F6F0] text-[#1B2921] relative overflow-hidden">
      {/* 1. Hero Section */}
      <section id="hero" className="relative overflow-hidden bg-[#1E4632] text-white min-h-screen flex flex-col justify-center pt-28 pb-16 px-6 lg:px-12">
        {/* Subtle geometric gold grid ornament and radial glow in background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#C5A059_1.5px,transparent_1.5px)] [background-size:32px_32px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.15),transparent_75%)] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          {/* Kolom Kiri: Redaksional & CTA */}
          <div ref={heroRef} className="lg:col-span-7 flex flex-col items-start text-left gap-6 w-full">
            <span className="px-4 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/25 text-[#C5A059] text-xs font-black uppercase tracking-widest select-none shadow-[0_0_15px_rgba(197,160,89,0.1)]">
              ۞ KALKULATOR FARAIDH & KHI ۞
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Pembagian Harta Adil <br />
              Sesuai <span className="text-[#C5A059] relative">Hukum Syariat</span>
            </h1>
            <p className="text-[#F7F6F0]/80 text-base md:text-lg font-medium max-w-xl leading-relaxed">
              Simulasikan porsi ahli waris secara transparan berdasarkan Mazhab Syafi'i dan Kompilasi Hukum Islam (KHI). Dapatkan perhitungan akurat tirkah serta visualisasi bagan silsilah otomatis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2 w-full sm:w-auto">
              <Link href="/kalkulator-waris" className="w-full sm:w-auto inline-flex items-center justify-center font-bold rounded-xl bg-[#C5A059] text-[#0F2D1D] hover:bg-[#8B6914] hover:text-white shadow-sm px-6 py-3.5 text-base transition-all duration-200 active:scale-98 gap-2 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8B6914]">
                Mulai Hitung Waris
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link href="/mawaris" className="w-full sm:w-auto inline-flex items-center justify-center font-bold rounded-xl border border-[#F7F6F0]/25 text-[#F7F6F0] bg-transparent hover:bg-[#F7F6F0]/10 shadow-sm px-6 py-3.5 text-base transition-all duration-200 active:scale-98 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F7F6F0]">
                Pelajari Ilmu Faraidh
              </Link>
            </div>
          </div>

          {/* Kolom Kanan: Interactive Calculator Mockup Card (Anti-AI Slop) */}
          <div ref={mockupRef} className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="bg-white text-[#1B2921] border border-zinc-100 rounded-[2rem] p-6 shadow-2xl w-full max-w-[420px] relative overflow-hidden select-none hover:border-[#C5A059]/40 transition-colors duration-300">
              {/* Card top ornament */}
              <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl from-[#C5A059]/10 to-transparent rounded-bl-full pointer-events-none"></div>
              
              {/* Header */}
              <div className="flex justify-between items-start mb-5 border-b border-zinc-100 pb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#1E4632]/5 text-[#1E4632] text-[10px] font-black uppercase tracking-wider">
                    Simulasi Kasus
                  </span>
                  <h3 className="text-lg font-black text-[#1E4632] mt-1.5 leading-tight">Perhitungan Faraidh</h3>
                </div>
                <div className="text-[20px] text-[#C5A059] font-serif">۞</div>
              </div>

              {/* Tirkah clean box */}
              <div className="bg-[#F7F6F0] border border-[#1E4632]/5 rounded-2xl p-4 mb-5 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Harta Bersih (Tirkah)</span>
                <span className="text-2xl font-black text-[#1E4632] tracking-tight">Rp 120.000.000</span>
                <span className="text-[9px] font-semibold text-zinc-400 leading-none mt-1">
                  Ahli Waris: Istri, Ibu, & 2 Anak Laki-Laki
                </span>
              </div>

              {/* Portions breakdown */}
              <div className="flex flex-col gap-4">
                {/* Istri */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs font-bold text-zinc-700">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C5A059]"></span>
                      Istri (Dzawil Furud)
                    </span>
                    <span>1/8 (12.5%)</span>
                  </div>
                  <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#C5A059] h-full rounded-full" style={{ width: '12.5%' }}></div>
                  </div>
                  <span className="text-xs font-extrabold text-[#1E4632] text-right mt-0.5">Rp 15.000.000</span>
                </div>

                {/* Ibu */}
                <div className="flex flex-col gap-1.5 border-t border-zinc-50 pt-3">
                  <div className="flex justify-between text-xs font-bold text-zinc-700">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C5A059]"></span>
                      Ibu (Dzawil Furud)
                    </span>
                    <span>1/6 (16.67%)</span>
                  </div>
                  <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#C5A059] h-full rounded-full" style={{ width: '16.67%' }}></div>
                  </div>
                  <span className="text-xs font-extrabold text-[#1E4632] text-right mt-0.5">Rp 20.000.000</span>
                </div>

                {/* 2 Anak Laki-laki */}
                <div className="flex flex-col gap-1.5 border-t border-zinc-50 pt-3">
                  <div className="flex justify-between text-xs font-bold text-zinc-700">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#1E4632]"></span>
                      2 Anak Laki-Laki (Ashabah)
                    </span>
                    <span>Sisa (70.83%)</span>
                  </div>
                  <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#1E4632] h-full rounded-full" style={{ width: '70.83%' }}></div>
                  </div>
                  <div className="flex justify-between items-center mt-0.5">
                    <span className="text-[9px] font-semibold text-zinc-400">Rp 42.500.000 / anak</span>
                    <span className="text-xs font-extrabold text-[#1E4632]">Rp 85.000.000</span>
                  </div>
                </div>
              </div>

              {/* Card Footer info */}
              <div className="mt-6 border-t border-zinc-100 pt-4 flex justify-between items-center text-[9px] font-extrabold text-zinc-400 uppercase tracking-widest">
                <span>Rujukan: KHI & Syariat</span>
                <span className="text-[#1E4632]">Kalkulasi Sah ✓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Feature Bento Grid Section */}
      <section id="layanan" className="relative py-16 md:py-24 px-6 max-w-6xl mx-auto">
        {/* Subtle Watermark Accents */}
        <div className="absolute right-[-10rem] top-[15%] text-[24rem] text-[#1E4632]/4 select-none pointer-events-none font-serif animate-spin-slow z-0">۞</div>
        <div className="absolute left-[-10rem] bottom-[5%] text-[20rem] text-[#C5A059]/4 select-none pointer-events-none font-serif animate-spin-slow-reverse z-0">۞</div>
        <div className="text-center flex flex-col gap-3 mb-16 animate-scroll-header">
          <span className="text-[#8B6914] text-sm font-extrabold uppercase tracking-wider">Layanan Utama</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1E4632]">Pelajari & Hitung Warisan Anda</h2>
          <p className="text-[#1B2921]/60 text-sm font-medium">Satu platform terintegrasi untuk segala kebutuhan edukasi hukum waris Islam</p>
        </div>

        {/* Premium Bento Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Dasar Hukum */}
          <div className="flex flex-col justify-between p-8 bg-white border border-[#1E4632]/10 rounded-3xl hover:border-[#8B6914]/40 transition-all duration-300 hover:shadow-lg group">
            <div className="flex flex-col gap-5">
              <div className="p-4 bg-[#F7F6F0] border border-[#1E4632]/5 text-[#1E4632] rounded-2xl w-fit group-hover:bg-[#1E4632] group-hover:text-white transition-all duration-300">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1E4632]">Dasar Hukum Mawaris</h3>
              <p className="text-[#1B2921]/70 text-sm leading-relaxed font-medium">
                Temukan landasan hukum pembagian warisan yang bersumber langsung dari Al-Qur'an, Hadits shahih, serta aturan KHI nasional.
              </p>
            </div>
            <Link href="/hukum-mawaris" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E4632] hover:text-[#8B6914] transition-colors">
              Baca Selengkapnya
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 2: Fiqh Mawaris */}
          <div className="flex flex-col justify-between p-8 bg-white border border-[#1E4632]/10 rounded-3xl hover:border-[#8B6914]/40 transition-all duration-300 hover:shadow-lg group">
            <div className="flex flex-col gap-5">
              <div className="p-4 bg-[#F7F6F0] border border-[#1E4632]/5 text-[#1E4632] rounded-2xl w-fit group-hover:bg-[#1E4632] group-hover:text-white transition-all duration-300">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1E4632]">Ulasan Fiqh Mawaris</h3>
              <p className="text-[#1B2921]/70 text-sm leading-relaxed font-medium">
                Kuasai konsep-konsep kunci Faraidh, rukun waris, syarat kewarisan, hingga tata cara hijab mahjub dalam hukum Islam.
              </p>
            </div>
            <Link href="/mawaris" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E4632] hover:text-[#8B6914] transition-colors">
              Pelajari Konsep
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 3: Kalkulator */}
          <div className="flex flex-col justify-between p-8 bg-white border border-[#1E4632]/10 rounded-3xl hover:border-[#8B6914]/40 transition-all duration-300 hover:shadow-lg group">
            <div className="flex flex-col gap-5">
              <div className="p-4 bg-[#F7F6F0] border border-[#1E4632]/5 text-[#1E4632] rounded-2xl w-fit group-hover:bg-[#1E4632] group-hover:text-white transition-all duration-300">
                <Calculator className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#1E4632]">Kalkulator Ahli Waris</h3>
              <p className="text-[#1B2921]/70 text-sm leading-relaxed font-medium">
                Gunakan aplikasi kalkulator pintar kami untuk menghitung pembagian harta tirkah secara cepat, lengkap dengan visual silsilah.
              </p>
            </div>
            <Link href="/kalkulator-waris" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E4632] hover:text-[#8B6914] transition-colors">
              Mulai Hitung
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Sejarah Mawaris (Interactive Timeline) */}
      <section id="sejarah" className="relative bg-[#F7F6F0]/60 border-y border-[#1E4632]/10 py-20 px-6 overflow-hidden">
        {/* Subtle Watermark Accents */}
        <div className="absolute left-[-8rem] top-[10%] text-[24rem] text-[#1E4632]/4 select-none pointer-events-none font-serif animate-spin-slow-reverse z-0">۞</div>
        <div className="absolute right-[-8rem] bottom-[10%] text-[22rem] text-[#C5A059]/4 select-none pointer-events-none font-serif animate-spin-slow z-0">۞</div>
        <div ref={timelineRef} className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-3 text-center mb-12 animate-scroll-header">
            <span className="text-[#8B6914] text-sm font-extrabold uppercase tracking-wider">Sejarah</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1E4632]">Hukum Kewarisan</h2>
            <p className="text-[#1B2921]/60 text-sm font-medium max-w-lg">
              Bagaimana Islam membawa perubahan revolusioner pada keadilan pembagian harta keluarga.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-white border border-[#1E4632]/10 p-1.5 rounded-2xl mb-8 max-w-md mx-auto shadow-sm animate-scroll-timeline-content">
            <button
              onClick={() => setTimelineTab('pra')}
              className={`flex-1 py-3 text-center text-sm font-bold rounded-xl transition-all duration-200 cursor-pointer ${
                timelineTab === 'pra'
                  ? 'bg-[#1E4632] text-white shadow-sm'
                  : 'text-[#1E4632]/70 hover:text-[#1E4632] hover:bg-[#1E4632]/5'
              }`}
            >
              Masa Pra-Islam
            </button>
            <button
              onClick={() => setTimelineTab('awal')}
              className={`flex-1 py-3 text-center text-sm font-bold rounded-xl transition-all duration-200 cursor-pointer ${
                timelineTab === 'awal'
                  ? 'bg-[#1E4632] text-white shadow-sm'
                  : 'text-[#1E4632]/70 hover:text-[#1E4632] hover:bg-[#1E4632]/5'
              }`}
            >
              Masa Syariat Islam
            </button>
          </div>

          {/* Timeline Content */}
          <div className="bg-white border border-[#1E4632]/10 rounded-3xl p-8 md:p-12 shadow-sm min-h-[220px] animate-scroll-timeline-content">
            {timelineTab === 'pra' ? (
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold text-red-700">Sistem Jahiliah Diskriminatif</h3>
                <p className="text-[#1B2921]/80 text-base leading-relaxed font-medium">
                  Pada masa sebelum datangnya Islam, sistem kewarisan bangsa Arab kuno sangat patriarkal dan diskriminatif. Warisan <strong>hanya diberikan kepada laki-laki dewasa</strong> yang sanggup menunggang kuda dan memikul senjata untuk berperang. 
                </p>
                <p className="text-[#1B2921]/80 text-base leading-relaxed font-medium">
                  Kaum perempuan (termasuk istri/janda) dan anak-anak tidak berhak mendapatkan warisan sepeser pun. Bahkan, dalam beberapa kondisi, janda dianggap sebagai barang bawaan yang ikut diwariskan kepada anak laki-laki tertua.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold text-[#1E4632]">Syariat Islam yang Adil dan Inklusif</h3>
                <p className="text-[#1B2921]/80 text-base leading-relaxed font-medium">
                  Dengan datangnya syariat Islam, Allah menetapkan hukum waris secara tegas di Al-Qur'an. Islam <strong>memberikan hak waris kepada seluruh anggota keluarga</strong> tanpa memandang gender maupun usia, termasuk perempuan dan anak kecil (Q.S. An-Nisa: 7).
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 text-sm text-[#1B2921]/80 font-bold">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#8B6914]" />
                    <span>Perempuan memiliki porsi tersendiri</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#8B6914]" />
                    <span>Pembagian proporsional yang adil</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#8B6914]" />
                    <span>Mengutamakan pelunasan hutang & wasiat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#8B6914]" />
                    <span>Terlindung oleh KHI di Indonesia</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Interactive Silsilah Reference Section */}
      <section id="diagram" ref={diagramRef} className="relative py-20 px-6 max-w-[1620px] mx-auto w-full overflow-hidden">
        {/* Subtle Watermark Accents */}
        <div className="absolute right-[-10rem] top-[10%] text-[24rem] text-[#1E4632]/4 select-none pointer-events-none font-serif animate-spin-slow z-0">۞</div>
        <div className="absolute left-[-10rem] bottom-[10%] text-[22rem] text-[#C5A059]/4 select-none pointer-events-none font-serif animate-spin-slow-reverse z-0">۞</div>
        <div className="max-w-5xl mx-auto flex flex-col gap-3 text-center md:text-left mb-8 animate-scroll-header">
          <span className="text-[#8B6914] text-sm font-extrabold uppercase tracking-wider">Diagram</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1E4632]">Silsilah Ahli Waris</h2>
          <p className="text-[#1B2921]/60 text-sm leading-relaxed font-medium max-w-2xl">
            Berikut adalah bagan struktur dan hierarki prioritas ahli waris sedarah dalam syariat Islam beserta urutan nomor prioritas penerimaan hak warisnya. Bagan ini ditampilkan responsif untuk menyesuaikan ukuran layar Anda secara otomatis.
          </p>
        </div>
        
        <div className="animate-scroll-diagram-content">
          <ReferenceFlowDiagram />
        </div>
      </section>
    </div>
  );
}
