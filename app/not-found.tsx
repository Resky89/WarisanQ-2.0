'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] w-full bg-[#F7F6F0] flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background Watermark Accents */}
      <div className="absolute right-[-10rem] top-[10%] text-[24rem] text-[#1E4632]/4 select-none pointer-events-none font-serif animate-[spin_120s_linear_infinite] z-0">
        ۞
      </div>
      <div className="absolute left-[-10rem] bottom-[10%] text-[22rem] text-[#8B6914]/4 select-none pointer-events-none font-serif animate-[spin_90s_linear_infinite_reverse] z-0">
        ۞
      </div>

      <div className="max-w-md w-full text-center flex flex-col items-center gap-6 relative z-10">
        {/* Hexagram/Octagram Ornament */}
        <div className="relative flex items-center justify-center w-24 h-24 select-none">
          <div className="absolute inset-0 rotate-0 bg-[#8B6914] opacity-10 rounded-2xl animate-[spin_30s_linear_infinite]"></div>
          <div className="absolute inset-0 rotate-45 bg-[#8B6914] opacity-10 rounded-2xl animate-[spin_30s_linear_infinite]"></div>
          <span className="text-4xl font-extrabold text-[#8B6914] relative z-10 font-serif">404</span>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-extrabold text-[#1E4632] tracking-tight">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-[#1B2921]/70 text-sm md:text-base font-medium leading-relaxed">
            Mohon maaf, halaman yang Anda tuju tidak dapat ditemukan dalam pustaka kami atau mungkin telah dipindahkan ke alamat lain.
          </p>
        </div>

        <div className="h-px w-full bg-[#1E4632]/10 my-2"></div>

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link href="/" className="flex-1">
            <Button variant="primary" size="md" className="w-full flex items-center justify-center gap-2">
              <Home className="h-4 w-4" />
              Kembali ke Beranda
            </Button>
          </Link>
          <Link href="/kalkulator-waris" className="flex-1">
            <Button variant="outline" size="md" className="w-full flex items-center justify-center gap-2">
              <Calculator className="h-4 w-4" />
              Hitung Warisan
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
