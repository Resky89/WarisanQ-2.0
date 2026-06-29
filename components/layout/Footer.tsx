import React from 'react';
import Link from 'next/link';
import { Book, Scale, Calculator, Info } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1E4632] text-[#F7F6F0]/80 relative overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem]">
      {/* Premium Gold Gradient Divider at top */}
      <div className="w-full bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent h-[1px]"></div>

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Column 1: Brand & Logo */}
          <div className="flex flex-col gap-4">
            <div className="bg-[#F7F6F0] px-4 py-2.5 rounded-xl border border-[#C5A059]/30 inline-block w-fit shadow-sm">
              <img
                src="/Logo-teks.svg"
                alt="WarisanQ Logo"
                className="h-6 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-medium leading-relaxed text-[#F7F6F0]/70">
              Kalkulator waris Islami syar'i untuk kemudahan dan keadilan perhitungan warisan (mawaris) berdasarkan fiqh Mazhab Syafi'i dan Kompilasi Hukum Islam (KHI) di Indonesia.
            </p>
          </div>

          {/* Column 2: Navigasi Fitur */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#C5A059]">Fitur Utama</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold">
              <li>
                <Link href="/" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" /> Beranda
                </Link>
              </li>
              <li>
                <Link href="/kalkulator-waris" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <Calculator className="h-3.5 w-3.5" /> Kalkulator Waris
                </Link>
              </li>
              <li>
                <Link href="/mawaris" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <Book className="h-3.5 w-3.5" /> Edukasi Mawaris
                </Link>
              </li>
              <li>
                <Link href="/hukum-mawaris" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <Scale className="h-3.5 w-3.5" /> Dasar Hukum
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Kredensial & Kontak */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#C5A059]">Mengenai Kami</h4>
            <p className="text-xs leading-relaxed text-[#F7F6F0]/70 font-medium">
              WarisanQ 2.0 dikembangkan untuk memberikan pemahaman mawaris secara transparan, adil, dan ramah pengguna di Indonesia.
            </p>
            <div className="text-xs font-bold text-[#C5A059] mt-1">
              ۞ Sesuai Syariat • Adil • Transparan ۞
            </div>
          </div>
        </div>

        {/* Copyright separator */}
        <div className="border-t border-[#F7F6F0]/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase font-bold tracking-wider text-[#F7F6F0]/40">
          <span>&copy; {new Date().getFullYear()} WarisanQ. All Rights Reserved.</span>
        </div>
      </div>

      {/* Giant Logo SVG (Cropped at the bottom) */}
      <div className="w-full select-none pointer-events-none flex justify-center items-end relative z-0 overflow-hidden leading-none h-[12vw] min-h-[90px]">
        <img
          src="/Logo-teks.svg"
          alt="WarisanQ Logo"
          className="w-[95%] max-w-[1400px] h-auto object-contain translate-y-[25%] brightness-0 invert opacity-95"
        />
      </div>
    </footer>
  );
}
