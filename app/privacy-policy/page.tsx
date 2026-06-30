import React from 'react';
import Link from 'next/link';
import { Eye, Calendar, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex-1 w-full max-w-3xl mx-auto pt-28 pb-16 px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 mb-10 pb-6 border-b border-[#1E4632]/10">
        <div className="flex items-center gap-2 text-[#C5A059]">
          <Eye className="h-5 w-5" />
          <span className="text-xs md:text-sm font-extrabold uppercase tracking-widest">
            Dokumen Legal
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Kebijakan Privasi
        </h1>
        <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold mt-1">
          <Calendar className="h-4 w-4" />
          <span>Terakhir diperbarui: 30 Juni 2026</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6 text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
        <p className="font-semibold text-[#1B2921]">
          Kami di WarisanQ sangat menghargai privasi data Anda. Kebijakan Privasi ini menjelaskan bagaimana kami menjaga informasi yang dimasukkan saat menggunakan kalkulator kami.
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">1. Informasi yang Kami Kumpulkan</h2>
          <p>
            WarisanQ adalah kalkulator waris syariah mandiri. Kami **tidak menyimpan secara permanen** data pribadi sensitif ahli waris, nilai harta kekayaan, maupun rincian keluarga yang Anda masukkan ke dalam server kami. Semua input data hanya diproses secara memori jangka pendek (*client-side* atau sesi transient API) untuk merender hasil kalkulasi.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">2. Penggunaan Cookie</h2>
          <p>
            Situs web kami dapat menggunakan cookie esensial berskala kecil untuk menyimpan preferensi sesi pengguna (seperti pilihan mazhab atau langkah formulir terakhir) guna meningkatkan kenyamanan navigasi Anda selama berada di situs kami.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">3. Keamanan Data</h2>
          <p>
            Kami menerapkan metode enkripsi transportasi data standar (HTTPS) untuk menjamin bahwa data yang Anda kirimkan dari browser Anda ke server kami terlindungi secara aman selama proses transit data.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">4. Tautan Pihak Ketiga</h2>
          <p>
            Platform kami dapat memuat tautan ke situs luar (seperti portofolio pengembang atau repository GitHub). Harap dicatat bahwa kami tidak mengontrol kebijakan privasi situs pihak ketiga tersebut dan tidak bertanggung jawab atas isi kebijakan mereka.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-[#1E4632]">5. Hubungi Kami</h2>
          <p>
            Jika Anda memiliki pertanyaan tentang kebijakan pengelolaan data privasi kami, silakan ajukan secara resmi melalui formulir kontak kami atau kirim email langsung ke `support@warisanq.web.id`.
          </p>
        </section>
      </div>
    </div>
  );
}
