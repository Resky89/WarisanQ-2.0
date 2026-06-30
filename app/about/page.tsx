'use client';

import React from 'react';
import { Mail, Heart, Shield, Award, Globe } from 'lucide-react';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function AboutPage() {
  const developers = [
    {
      name: 'Muhammad Resky Prabowo Sutejo',
      role: 'Frontend Developer & UI/UX Designer',
      bio: 'Saya berfokus pada pengembangan frontend dan desain UI/UX untuk membangun pengalaman digital yang efektif.',
      github: 'https://github.com/Resky89',
      linkedin: 'https://www.linkedin.com/in/muhammad-resky-prabowo-sutejo',
      email: 'reskyprabowo89@gmail.com',
      logo: 'https://reskyprabowo.my.id/Asset-3.svg',
      portfolio: 'https://www.reskyprabowo.my.id/',
      accentColor: '#00E5FF',
    },
    {
      name: 'Fauzan Taslim Hidayat',
      role: 'Software Quality Engineer & Backend Developer',
      bio: 'Spesialis dalam test automation, integrasi CI/CD, dan penjaminan kualitas perangkat lunak. Berdedikasi tinggi membangun sistem pengujian otomatis yang kokoh untuk menjamin keandalan sistem sejak baris kode pertama.',
      github: 'https://github.com/fauzantaslim',
      linkedin: 'https://www.linkedin.com/in/fauzan-taslim-hidayat',
      email: 'fauzantaslim123@gmail.com',
      logo: 'https://fauzantaslim.my.id/logo-fauzan.svg',
      portfolio: 'https://fauzantaslim.my.id/',
      accentColor: '#1DCD9F',
    }
  ];

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-16 px-6">
      {/* Hero Section */}
      <div className="flex flex-col gap-3 mb-12 text-center md:text-left">
        <span className="text-[#C5A059] text-xs md:text-sm font-extrabold uppercase tracking-widest">
          Tentang Kami
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Kisah di Balik WarisanQ
        </h1>
        <p className="text-zinc-500 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
          Aplikasi perhitungan waris syariah online yang dikembangkan secara mandiri demi kemudahan, akurasi, dan transparansi umat Muslim di Indonesia.
        </p>
      </div>

      {/* Story Section */}
      <div className="bg-white/60 backdrop-blur-md border border-[#1E4632]/10 rounded-3xl p-6 md:p-8 mb-12 shadow-xs">
        <h2 className="text-xl font-bold text-[#1E4632] mb-4 flex items-center gap-2">
          <Heart className="h-5 w-5 text-[#C5A059]" />
          Mengapa WarisanQ Dibuat?
        </h2>
        <div className="flex flex-col gap-4 text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
          <p>
            WarisanQ lahir dari keprihatinan kami terhadap rumitnya pembagian harta waris secara syariah secara mandiri. Meskipun hukum Faraidh adalah ketetapan penting dalam Islam untuk menjaga keadilan ekonomi keluarga, pada praktiknya banyak orang merasa kesulitan karena variasi perhitungan yang kompleks, seperti kondisi <em>Aul</em>, <em>Radd</em>, atau penentuan halangan waris (hijab).
          </p>
          <p>
            Dari kegelisahan tersebut, kami berdua tergerak untuk membuat kalkulator <strong>WarisanQ 2.0</strong>. Proyek ini kami bangun secara mandiri untuk mempermudah siapa saja menghitung porsi waris sesuai ketentuan Mazhab Syafi&apos;i dan Kompilasi Hukum Islam (KHI) secara cepat, transparan, dan dilengkapi visualisasi diagram silsilah yang mudah dipahami keluarga.
          </p>
        </div>
      </div>

      {/* Nilai Utama */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <div className="bg-white/40 border border-[#1E4632]/5 rounded-2xl p-5 flex gap-4">
          <div className="p-3 bg-[#1E4632]/5 rounded-xl text-[#C5A059] h-fit">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-[#1E4632] text-sm md:text-base mb-1">Akurasi Syariah & Fiqh</h3>
            <p className="text-xs md:text-sm text-zinc-500 font-medium leading-relaxed">
              Algoritma perhitungan diverifikasi secara ketat berdasarkan nash Al-Qur'an, Hadits shahih, dan KHI yang berlaku di Indonesia.
            </p>
          </div>
        </div>

        <div className="bg-white/40 border border-[#1E4632]/5 rounded-2xl p-5 flex gap-4">
          <div className="p-3 bg-[#1E4632]/5 rounded-xl text-[#C5A059] h-fit">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-[#1E4632] text-sm md:text-base mb-1">Kemudahan & Transparansi</h3>
            <p className="text-xs md:text-sm text-zinc-500 font-medium leading-relaxed">
              Antarmuka ramah pengguna dengan diagram alir interaktif, memudahkan seluruh ahli waris memahami asal-usul pembagian harta mereka.
            </p>
          </div>
        </div>
      </div>

      {/* Developer Profile Section */}
      <div className="flex flex-col gap-6">
        <div className="text-center md:text-left mb-2">
          <h2 className="text-xl md:text-2xl font-bold text-[#1E4632]">Tim Pengembang</h2>
          <p className="text-zinc-500 text-xs md:text-sm font-medium">Aplikasi ini dirancang dan dikembangkan dengan penuh perhatian oleh:</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {developers.map((dev) => (
            <div
              key={dev.name}
              className="bg-white border border-[#1E4632]/10 rounded-3xl p-6 md:p-8 shadow-xs flex flex-col gap-4 transition-all duration-300 relative overflow-hidden group"
              style={{
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = dev.accentColor;
                e.currentTarget.style.boxShadow = `0 20px 40px -15px ${dev.accentColor}20, 0 0 15px ${dev.accentColor}08`;
                e.currentTarget.style.transform = 'translateY(-6px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '';
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.transform = '';
              }}
            >
              {/* Card Background Glow Effect */}
              <div 
                className="absolute -right-16 -top-16 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundColor: dev.accentColor }}
              />

              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-[#1E4632]/5 border border-[#1E4632]/10 flex items-center justify-center p-2 shrink-0 shadow-sm relative overflow-hidden bg-white">
                  <img 
                    src={dev.logo} 
                    alt={`${dev.name} Logo`} 
                    className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-110" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling;
                      if (fallback) {
                        (fallback as HTMLElement).style.display = 'flex';
                      }
                    }}
                  />
                  <div 
                    className="absolute inset-0 flex items-center justify-center bg-[#1E4632] text-[#C5A059] font-extrabold text-xl shadow-inner uppercase"
                    style={{ display: 'none' }}
                  >
                    {dev.name.charAt(0)}
                  </div>
                </div>
                <div>
                  <h3 className="font-extrabold text-[#1E4632] text-sm md:text-base leading-tight group-hover:text-[#1E4632] transition-colors duration-300">
                    {dev.name}
                  </h3>
                  <p className="text-[#C5A059] text-xs font-bold mt-1 uppercase tracking-wider">{dev.role}</p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-zinc-500 text-xs md:text-sm leading-relaxed font-medium flex-1">
                "{dev.bio}"
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3 pt-3 border-t border-[#1E4632]/5 mt-auto">
                <a
                  href={dev.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#F7F6F0] text-zinc-600 border border-[#1E4632]/5 transition-all duration-300 flex items-center justify-center"
                  style={{ transition: 'all 0.3s ease' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = dev.accentColor;
                    e.currentTarget.style.backgroundColor = `${dev.accentColor}12`;
                    e.currentTarget.style.color = dev.accentColor;
                    e.currentTarget.style.boxShadow = `0 0 12px ${dev.accentColor}33`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '';
                    e.currentTarget.style.backgroundColor = '';
                    e.currentTarget.style.color = '';
                    e.currentTarget.style.boxShadow = '';
                  }}
                  title="Website Portfolio"
                >
                  <Globe className="h-4 w-4" />
                </a>

                <a
                  href={dev.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#F7F6F0] text-zinc-600 border border-[#1E4632]/5 transition-all duration-300 flex items-center justify-center"
                  style={{ transition: 'all 0.3s ease' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = dev.accentColor;
                    e.currentTarget.style.backgroundColor = `${dev.accentColor}12`;
                    e.currentTarget.style.color = dev.accentColor;
                    e.currentTarget.style.boxShadow = `0 0 12px ${dev.accentColor}33`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '';
                    e.currentTarget.style.backgroundColor = '';
                    e.currentTarget.style.color = '';
                    e.currentTarget.style.boxShadow = '';
                  }}
                  title="GitHub Profile"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>

                <a
                  href={dev.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#F7F6F0] text-zinc-600 border border-[#1E4632]/5 transition-all duration-300 flex items-center justify-center"
                  style={{ transition: 'all 0.3s ease' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = dev.accentColor;
                    e.currentTarget.style.backgroundColor = `${dev.accentColor}12`;
                    e.currentTarget.style.color = dev.accentColor;
                    e.currentTarget.style.boxShadow = `0 0 12px ${dev.accentColor}33`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '';
                    e.currentTarget.style.backgroundColor = '';
                    e.currentTarget.style.color = '';
                    e.currentTarget.style.boxShadow = '';
                  }}
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>

                <a
                  href={`mailto:${dev.email}`}
                  className="p-2.5 rounded-xl bg-[#F7F6F0] text-zinc-600 border border-[#1E4632]/5 transition-all duration-300 flex items-center justify-center"
                  style={{ transition: 'all 0.3s ease' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = dev.accentColor;
                    e.currentTarget.style.backgroundColor = `${dev.accentColor}12`;
                    e.currentTarget.style.color = dev.accentColor;
                    e.currentTarget.style.boxShadow = `0 0 12px ${dev.accentColor}33`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '';
                    e.currentTarget.style.backgroundColor = '';
                    e.currentTarget.style.color = '';
                    e.currentTarget.style.boxShadow = '';
                  }}
                  title="Kirim Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
