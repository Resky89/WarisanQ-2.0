import React from 'react';
import Link from 'next/link';
import { AlertCircle, Calendar, ArrowLeft } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="flex-1 w-full max-w-3xl mx-auto pt-28 pb-16 px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 mb-10 pb-6 border-b border-[#1E4632]/10">
        <div className="flex items-center gap-2 text-[#C5A059]">
          <AlertCircle className="h-5 w-5" />
          <span className="text-xs md:text-sm font-extrabold uppercase tracking-widest">
            Dokumen Legal
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Disclaimer (Sanggahan)
        </h1>
        <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold mt-1">
          <Calendar className="h-4 w-4" />
          <span>Terakhir diperbarui: 30 Juni 2026</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6 text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
        <p className="font-semibold text-[#1B2921]">
          Sanggahan ini ("Disclaimer") mengatur penggunaan kalkulator waris syariah WarisanQ. Dengan menggunakan situs ini, Anda menerima sanggahan ini secara penuh.
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">1. Bukan Nasihat Hukum Resmi</h2>
          <p>
            Seluruh hasil perhitungan yang dihasilkan oleh kalkulator WarisanQ adalah untuk **tujuan simulasi dan edukasi teoritis saja**. Hasil ini tidak dapat dianggap sebagai, dan bukan merupakan pengganti dari, nasihat hukum resmi, fatwa tertulis, penetapan Pengadilan Agama, atau konsultasi hukum syariah dengan lembaga yang berwenang (seperti KUA, MUI, atau pengacara profesional).
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">2. Akurasi Perhitungan</h2>
          <p>
            Meskipun tim pengembang berupaya sebaik mungkin untuk merancang algoritma sesuai dengan kaidah fiqh Mazhab Syafi'i dan Kompilasi Hukum Islam (KHI), variasi keadaan keluarga tertentu (seperti ahli waris khuntsa/hermafrodit, masalah mafqud/orang hilang, atau status sengketa pernikahan) memerlukan telaah fiqh khusus secara manual yang tidak dapat sepenuhnya terwakili oleh kalkulator digital.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">3. Batasan Tanggung Jawab</h2>
          <p>
            Tim pengembang WarisanQ tidak bertanggung jawab atas segala kerugian materiil, immateriil, sengketa keluarga, atau keputusan finansial/hukum yang timbul akibat penyalahgunaan informasi atau kesalahan interpretasi pengguna terhadap hasil perhitungan kalkulator ini.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">4. Rekomendasi Tindak Lanjut</h2>
          <p>
            Kami sangat menyarankan setiap pengguna untuk selalu memverifikasi ulang hasil perhitungan dari aplikasi ini kepada pejabat berwenang di Pengadilan Agama atau ustadz/ulama ahli Faraidh sebelum mengeksekusi pembagian waris secara nyata.
          </p>
        </section>
      </div>
    </div>
  );
}
