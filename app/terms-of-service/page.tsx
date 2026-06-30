import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Calendar, ArrowLeft } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="flex-1 w-full max-w-3xl mx-auto pt-28 pb-16 px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 mb-10 pb-6 border-b border-[#1E4632]/10">
        <div className="flex items-center gap-2 text-[#C5A059]">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-xs md:text-sm font-extrabold uppercase tracking-widest">
            Dokumen Legal
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Syarat & Ketentuan Layanan
        </h1>
        <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold mt-1">
          <Calendar className="h-4 w-4" />
          <span>Terakhir diperbarui: 30 Juni 2026</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6 text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
        <p className="font-semibold text-[#1B2921]">
          Selamat datang di WarisanQ. Harap baca Syarat dan Ketentuan Layanan ("Ketentuan") ini secara saksama sebelum menggunakan situs web dan layanan kami.
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">1. Penerimaan Ketentuan</h2>
          <p>
            Dengan mengakses dan menggunakan situs web WarisanQ, Anda menyatakan bahwa Anda telah membaca, memahami, dan menyetujui untuk terikat oleh Ketentuan ini. Jika Anda tidak menyetujui bagian mana pun dari Ketentuan ini, Anda tidak diperkenankan menggunakan layanan kami.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">2. Deskripsi Layanan</h2>
          <p>
            WarisanQ menyediakan alat bantu kalkulator matematika untuk mempermudah perhitungan pembagian harta warisan secara teoritis berdasarkan ketentuan hukum waris Islam (faraidh) dan Kompilasi Hukum Islam (KHI). Semua hasil perhitungan yang dihasilkan bersifat edukatif dan simulatif.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">3. Batasan Penggunaan</h2>
          <p>
            Layanan ini ditujukan hanya untuk penggunaan pribadi dan non-komersial. Anda setuju untuk tidak menggunakan situs ini untuk tindakan yang melanggar hukum, merusak integritas sistem, atau menyalin algoritma perhitungan tanpa izin tertulis dari pengembang.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">4. Hak Kekayaan Intelektual</h2>
          <p>
            Seluruh konten, logo, desain antarmuka, grafis, kode sumber, dan sistem kalkulasi yang ada pada platform WarisanQ adalah milik sah dari tim pengembang WarisanQ dan dilindungi oleh undang-undang hak cipta yang berlaku.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">5. Perubahan Ketentuan</h2>
          <p>
            Kami berhak untuk mengubah atau mengganti Ketentuan ini kapan saja. Kami akan mengumumkan perubahan tersebut dengan memperbarui tanggal "Terakhir diperbarui" di bagian atas halaman ini. Penggunaan berkelanjutan Anda setelah perubahan tersebut constitutes persetujuan Anda terhadap Ketentuan baru.
          </p>
        </section>
      </div>
    </div>
  );
}
