'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (footerRef.current) {
        const elements = footerRef.current.querySelectorAll('.footer-animate');
        gsap.fromTo(elements,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 92%',
            }
          }
        );

        // Separate slow scrub animation for giant logo at the very bottom of the page
        const logoElement = footerRef.current.querySelector('.footer-logo-animate');
        if (logoElement) {
          gsap.fromTo(logoElement,
            { y: '70%', opacity: 0 },
            {
              y: '25%',
              opacity: 0.95,
              ease: 'none',
              scrollTrigger: {
                trigger: footerRef.current,
                start: 'bottom 108%', // triggers as the footer bottom is just arriving
                end: 'bottom 100%',   // ends exactly when page reaches absolute bottom
                scrub: 1,            // smooth follow-scroll
              }
            }
          );
        }
      }
    }, footerRef);

    // Refresh ScrollTrigger to recalculate footer dimensions after route changes
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <footer ref={footerRef} className="w-full bg-[#1E4632] text-[#E8E4D0] relative overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem]">
      {/* Premium Gold Gradient Divider at top */}
      <div className="w-full bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent h-[1px]"></div>

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
          {/* Column 1: Brand & Logo */}
          <div className="flex flex-col gap-4 footer-animate">
            <div className="bg-[#F7F6F0] px-4 py-2.5 rounded-xl border border-[#C5A059]/30 inline-block w-fit shadow-sm">
              <img
                src="/Logo-teks.svg"
                alt="WarisanQ Logo"
                className="h-6 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-medium leading-relaxed text-[#F0EDD8]">
              Kalkulator waris Islami syar'i untuk kemudahan dan keadilan perhitungan warisan (mawaris) berdasarkan fiqh Mazhab Syafi'i dan Kompilasi Hukum Islam (KHI) di Indonesia.
            </p>
            <div className="text-[10px] font-bold text-[#C5A059] mt-1 tracking-wider uppercase">
              ۞ Sesuai Syariat • Adil • Transparan ۞
            </div>
          </div>

          {/* Column 2: Navigasi */}
          <div className="flex flex-col gap-4 footer-animate">
            <p className="text-sm font-bold uppercase tracking-wider text-[#C5A059]">Navigasi</p>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold">
              <li>
                <Link href="/kalkulator-waris" className="hover:text-[#C5A059] transition-colors">
                  Kalkulator Waris
                </Link>
              </li>
              <li>
                <Link href="/mawaris" className="hover:text-[#C5A059] transition-colors">
                  Edukasi Mawaris
                </Link>
              </li>
              <li>
                <Link href="/hukum-mawaris" className="hover:text-[#C5A059] transition-colors">
                  Dasar Hukum
                </Link>
              </li>
              <li>
                <Link href="/#layanan" className="hover:text-[#C5A059] transition-colors">
                  Layanan
                </Link>
              </li>
              <li>
                <Link href="/#sejarah" className="hover:text-[#C5A059] transition-colors">
                  Sejarah
                </Link>
              </li>
              <li>
                <Link href="/#diagram" className="hover:text-[#C5A059] transition-colors">
                  Diagram
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Tentang & Bantuan */}
          <div className="flex flex-col gap-4 footer-animate">
            <p className="text-sm font-bold uppercase tracking-wider text-[#C5A059]">Tentang & Bantuan</p>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold">
              <li>
                <Link href="/about" className="hover:text-[#C5A059] transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors">
                  Hubungi Kami
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#C5A059] transition-colors">
                  FAQ & Istilah
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Dokumen */}
          <div className="flex flex-col gap-4 footer-animate">
            <p className="text-sm font-bold uppercase tracking-wider text-[#C5A059]">Legal & Dokumen</p>
            <ul className="flex flex-col gap-2.5 text-xs font-semibold">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#C5A059] transition-colors">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-[#C5A059] transition-colors">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#C5A059] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright separator */}
        <div className="border-t border-[#F7F6F0]/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase font-bold tracking-wider text-[#B8B4A0] footer-animate">
          <span>&copy; {new Date().getFullYear()} WarisanQ. All Rights Reserved.</span>
        </div>
      </div>

      {/* Giant Logo SVG (Cropped at the bottom) */}
      <div className="w-full select-none pointer-events-none flex justify-center items-end relative z-0 overflow-hidden leading-none h-[12vw] min-h-[90px]">
        <img
          src="/Logo-teks.svg"
          alt="WarisanQ Logo"
          className="w-[95%] max-w-[1400px] h-auto object-contain brightness-0 invert footer-logo-animate"
        />
      </div>
    </footer>
  );
}
