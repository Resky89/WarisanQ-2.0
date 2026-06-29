'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Kalkulator', href: '/kalkulator-waris' },
  { label: 'Dasar Hukum', href: '/hukum-mawaris' },
  { label: 'Edukasi Mawaris', href: '/mawaris' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHomepage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navbarBg = scrolled
    ? 'bg-[#F7F6F0]/90 backdrop-blur-md shadow-md border border-[#C5A059]/30 py-2'
    : 'bg-[#F7F6F0]/60 backdrop-blur-sm shadow-sm border border-[#1E4632]/10';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-4 py-4 md:px-8 pointer-events-none transition-all duration-300">
      <div className={`mx-auto max-w-5xl w-full pointer-events-auto rounded-full px-6 py-2.5 transition-all duration-300 ${navbarBg}`}>
        {isHomepage ? (
          /* Homepage Layout: Logo | Center Section Links | CTA Button */
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex items-center shrink-0">
              <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
                <img src="/Logo-teks.svg" alt="WarisanQ Logo" className="h-6 md:h-7 w-auto object-contain" />
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-[10px] uppercase font-bold tracking-widest text-[#1E4632]">
              <button onClick={() => scrollToSection('hero')} className="hover:text-[#8B6914] transition-colors cursor-pointer focus:outline-none uppercase">
                Beranda
              </button>
              <button onClick={() => scrollToSection('layanan')} className="hover:text-[#8B6914] transition-colors cursor-pointer focus:outline-none uppercase">
                Layanan
              </button>
              <button onClick={() => scrollToSection('sejarah')} className="hover:text-[#8B6914] transition-colors cursor-pointer focus:outline-none uppercase">
                Sejarah
              </button>
              <button onClick={() => scrollToSection('diagram')} className="hover:text-[#8B6914] transition-colors cursor-pointer focus:outline-none uppercase">
                Diagram
              </button>
            </nav>

            <div className="flex items-center shrink-0">
              <Link href="/kalkulator-waris" className="inline-flex items-center justify-center font-bold rounded-xl bg-[#C5A059] text-[#0F2D1D] hover:bg-[#8B6914] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8B6914] active:scale-98 shadow-sm text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2 transition-all duration-200">
                Mulai Hitung
              </Link>
            </div>
          </div>
        ) : (
          /* Subpage Layout: Logo | Nav Links | Mulai Hitung */
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex items-center shrink-0">
              <Link href="/" className="flex items-center hover:opacity-90 transition-opacity">
                <img src="/Logo-teks.svg" alt="WarisanQ Logo" className="h-6 md:h-7 w-auto object-contain" />
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-5 text-[10px] uppercase font-bold tracking-widest text-[#1E4632]">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={`hover:text-[#8B6914] transition-colors ${pathname === href ? 'text-[#8B6914]' : ''}`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
