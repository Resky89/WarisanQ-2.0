'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if we are on a subpage (form, mawaris, or hukum-mawaris)
  const isSubpage = pathname !== '/';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-4 py-4 md:px-8 pointer-events-none transition-all duration-300">
      <div
        className={`mx-auto max-w-5xl w-full pointer-events-auto rounded-full px-6 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F6F0]/90 backdrop-blur-md shadow-md border border-[#C5A059]/30 py-2'
            : 'bg-[#F7F6F0]/60 backdrop-blur-sm shadow-sm border border-[#1E4632]/10'
        }`}
      >
        {isSubpage ? (
          /* Subpage Layout: Back Button, Centered Logo, Spacer */
          <div className="grid grid-cols-3 w-full items-center">
            <div className="justify-self-start flex items-center">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => router.push('/')}
                className="flex items-center justify-center !rounded-full h-8 w-8 md:h-9 md:w-9 p-0 shadow-sm"
                aria-label="Kembali ke Beranda"
              >
                <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>

            <div className="justify-self-center flex items-center">
              <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
                <img
                  src="/Logo-teks.svg"
                  alt="WarisanQ Logo"
                  className="h-7 md:h-8 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="justify-self-end flex items-center">
              {/* Empty spacer to balance the grid */}
            </div>
          </div>
        ) : (
          /* Homepage Layout: Logo, Center Links (Desktop), CTA Button */
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex items-center shrink-0">
              <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
                <img
                  src="/Logo-teks.svg"
                  alt="WarisanQ Logo"
                  className="h-6 md:h-7 w-auto object-contain"
                />
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-[10px] uppercase font-bold tracking-widest text-[#1E4632]/80">
              <button
                onClick={() => scrollToSection('hero')}
                className="hover:text-[#C5A059] transition-colors cursor-pointer focus:outline-none"
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection('layanan')}
                className="hover:text-[#C5A059] transition-colors cursor-pointer focus:outline-none"
              >
                Layanan
              </button>
              <button
                onClick={() => scrollToSection('sejarah')}
                className="hover:text-[#C5A059] transition-colors cursor-pointer focus:outline-none"
              >
                Sejarah
              </button>
              <button
                onClick={() => scrollToSection('diagram')}
                className="hover:text-[#C5A059] transition-colors cursor-pointer focus:outline-none"
              >
                Diagram
              </button>
            </nav>

            <div className="flex items-center shrink-0">
              <Link href="/kalkulator-waris">
                <Button variant="secondary" size="sm" className="font-bold shadow-sm text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2">
                  Mulai Hitung
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
