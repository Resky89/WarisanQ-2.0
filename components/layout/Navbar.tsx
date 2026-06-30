'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Kalkulator', href: '/kalkulator-waris' },
  { label: 'Dasar Hukum', href: '/hukum-mawaris' },
  { label: 'Edukasi Mawaris', href: '/mawaris' },
];

const UTILITY_LINKS = [
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Hubungi Kami', href: '/contact' },
  { label: 'FAQ & Istilah', href: '/faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHomepage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navbarBg = scrolled
    ? 'bg-[#F7F6F0]/90 backdrop-blur-md shadow-md border border-[#C5A059]/30 py-2'
    : 'bg-[#F7F6F0]/60 backdrop-blur-sm shadow-sm border border-[#1E4632]/10';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 w-full px-4 py-4 md:px-8 pointer-events-none transition-all duration-300">
        <div className={`mx-auto max-w-5xl w-full pointer-events-auto rounded-full px-6 py-2.5 transition-all duration-300 ${navbarBg}`}>
          <div className="flex w-full items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <Link href="/" className="flex items-center hover:opacity-90 transition-opacity" onClick={() => setIsOpen(false)}>
                <img src="/Logo-teks.svg" alt="WarisanQ Logo" className="h-6 md:h-7 w-auto object-contain" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            {isHomepage ? (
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
            ) : (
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
            )}

            {/* Right Action & Hamburger Button */}
            <div className="flex items-center gap-2 shrink-0">
              {isHomepage && (
                <Link
                  href="/kalkulator-waris"
                  className="hidden sm:inline-flex items-center justify-center font-bold rounded-xl bg-[#C5A059] text-[#0F2D1D] hover:bg-[#8B6914] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8B6914] active:scale-98 shadow-sm text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2 transition-all duration-200"
                >
                  Mulai Hitung
                </Link>
              )}
              
              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex md:hidden p-1.5 rounded-lg border border-[#1E4632]/10 hover:bg-[#1E4632]/5 text-[#1E4632] focus:outline-none transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-[#0F2D1D]/40 backdrop-blur-xs z-50 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        {/* Drawer Content */}
        <div
          className={`fixed top-0 right-0 bottom-0 w-[80%] max-w-[320px] bg-[#F7F6F0] p-6 shadow-2xl flex flex-col gap-6 transform transition-transform duration-300 ease-out border-l border-[#C5A059]/30 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Drawer */}
          <div className="flex items-center justify-between border-b border-[#1E4632]/10 pb-4">
            <img src="/Logo-teks.svg" alt="WarisanQ Logo" className="h-6 w-auto object-contain" />
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg border border-[#1E4632]/10 text-[#1E4632] hover:bg-[#1E4632]/5 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Links Section */}
          <div className="flex flex-col flex-1 justify-between py-2">
            <div className="flex flex-col gap-5">
              {/* Primary Links */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059] mb-2 px-2">Menu Utama</span>
                
                {isHomepage ? (
                  <>
                    <button
                      onClick={() => scrollToSection('hero')}
                      className="text-left py-2 px-3 rounded-xl text-sm font-bold text-[#1E4632] hover:bg-[#1E4632]/5 hover:text-[#8B6914] transition-all cursor-pointer"
                    >
                      Beranda
                    </button>
                    <button
                      onClick={() => scrollToSection('layanan')}
                      className="text-left py-2 px-3 rounded-xl text-sm font-bold text-[#1E4632] hover:bg-[#1E4632]/5 hover:text-[#8B6914] transition-all cursor-pointer"
                    >
                      Layanan
                    </button>
                    <button
                      onClick={() => scrollToSection('sejarah')}
                      className="text-left py-2 px-3 rounded-xl text-sm font-bold text-[#1E4632] hover:bg-[#1E4632]/5 hover:text-[#8B6914] transition-all cursor-pointer"
                    >
                      Sejarah
                    </button>
                    <button
                      onClick={() => scrollToSection('diagram')}
                      className="text-left py-2 px-3 rounded-xl text-sm font-bold text-[#1E4632] hover:bg-[#1E4632]/5 hover:text-[#8B6914] transition-all cursor-pointer"
                    >
                      Diagram
                    </button>
                  </>
                ) : (
                  NAV_LINKS.map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setIsOpen(false)}
                      className={`block py-2 px-3 rounded-xl text-sm font-bold transition-all ${
                        pathname === href
                          ? 'bg-[#1E4632]/5 text-[#8B6914]'
                          : 'text-[#1E4632] hover:bg-[#1E4632]/5 hover:text-[#8B6914]'
                      }`}
                    >
                      {label}
                    </Link>
                  ))
                )}
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-[#1E4632]/10 mx-2"></div>

              {/* Utility / Info Links */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059] mb-2 px-2">Bantuan & Info</span>
                {UTILITY_LINKS.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 px-3 rounded-xl text-sm font-bold transition-all ${
                      pathname === href
                        ? 'bg-[#1E4632]/5 text-[#8B6914]'
                        : 'text-[#1E4632] hover:bg-[#1E4632]/5 hover:text-[#8B6914]'
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile CTA (shown at the bottom of drawer if screen is too small for header CTA) */}
            {isHomepage && (
              <div className="mt-auto pt-6 border-t border-[#1E4632]/10 sm:hidden">
                <Link
                  href="/kalkulator-waris"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center font-bold rounded-xl bg-[#C5A059] text-[#0F2D1D] hover:bg-[#8B6914] hover:text-white py-3 transition-all duration-200 text-sm shadow-sm"
                >
                  Mulai Hitung Waris
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
