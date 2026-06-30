import React from 'react';
import { AlertCircle, Calendar } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-16 px-6">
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
      <div className="flex flex-col gap-8 text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
        <p className="font-semibold text-[#1B2921]">
          Sanggahan ini (&quot;Disclaimer&quot;) mengatur ketentuan penggunaan Situs web WarisanQ. Dengan menggunakan platform ini, Anda secara sadar menyetujui seluruh isi sanggahan di bawah ini secara penuh.
        </p>

        {/* Section 1 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#1E4632]">1. Penolakan Tanggung Jawab Situs Web</h2>
          <p>
            Informasi yang disediakan oleh <strong>WarisanQ</strong> (&quot;kami&quot;, &quot;kita&quot;, atau &quot;milik kami&quot;) di <a href="https://warisanq.web.id" target="_blank" rel="noopener noreferrer" className="text-[#C5A059] hover:underline font-bold">https://warisanq.web.id </a> (&quot;Situs&quot;) hanya untuk tujuan informasi umum. Semua informasi di Situs disediakan dengan iktikad baik, namun kami tidak membuat pernyataan atau jaminan dalam bentuk apa pun, baik tersurat maupun tersirat, mengenai keakuratan, kecukupan, validitas, keandalan, ketersediaan, atau kelengkapan informasi apa pun di Situs.
          </p>
          <p className="bg-[#1E4632]/5 p-4 rounded-2xl border border-[#1E4632]/10 text-xs md:text-sm font-semibold text-[#1E4632] uppercase tracking-wide">
            DALAM KEADAAN APA PUN KAMI TIDAK BERTANGGUNG JAWAB KEPADA ANDA ATAS KERUGIAN ATAU KERUSAKAN APA PUN YANG TIMBUL SEBAGAI AKIBAT DARI PENGGUNAAN SITUS ATAU KETERGANTUNGAN PADA INFORMASI APA PUN YANG DISEDIAKAN DI SITUS. PENGGUNAAN SITUS OLEH ANDA DAN KETERGANTUNGAN ANDA PADA INFORMASI APA PUN DI SITUS ADALAH SEPENUHNYA ATAS RISIKO ANDA SENDIRI.
          </p>
        </section>

        {/* Section 2 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#1E4632]">2. Penolakan Tanggung Jawab Tautan Eksternal</h2>
          <p>
            Situs dapat memuat (atau Anda mungkin diarahkan melalui Situs ke) tautan ke situs web lain atau konten milik atau berasal dari pihak ketiga, atau tautan ke situs web dan fitur dalam spanduk atau iklan lainnya. Tautan eksternal tersebut tidak diperiksa, dipantau, atau diperiksa keakuratan, kecukupan, validitas, keandalan, ketersediaan, atau kelengkapannya oleh kami.
          </p>
          <p className="bg-[#1E4632]/5 p-4 rounded-2xl border border-[#1E4632]/10 text-xs md:text-sm font-semibold text-[#1E4632] uppercase tracking-wide">
            KAMI TIDAK MENJAMIN, MENDUKUNG, MENJAMIN, ATAU BERTANGGUNG JAWAB ATAS KEAKURATAN ATAU KEANDALAN INFORMASI APA PUN YANG DITAWARKAN OLEH SITUS WEB PIHAK KETIGA YANG TERSAMBUNG MELALUI SITUS ATAU SITUS WEB ATAU FITUR APA PUN YANG DITAUTKAN DALAM SPANDUK ATAU IKLAN LAINNYA. KAMI TIDAK AKAN MENJADI PIHAK DALAM ATAU DENGAN CARA APA PUN BERTANGGUNG JAWAB ATAS PEMANTAUAN TRANSAKSI APA PUN ANTARA ANDA DAN PENYEDIA PRODUK ATAU LAYANAN PIHAK KETIGA.
          </p>
        </section>

        {/* Section 3 */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-[#1E4632]">3. Penolakan Tanggung Jawab Profesional (Disclaimer Hukum)</h2>
          <p>
            Situs tidak dapat dan tidak memuat nasihat hukum resmi. Informasi hukum dan simulasi waris disediakan hanya untuk tujuan informasi umum dan edukasi, serta bukan merupakan pengganti nasihat profesional.
          </p>
          <p>
            Oleh karena itu, sebelum mengambil tindakan apa pun berdasarkan informasi tersebut, kami menganjurkan Anda untuk berkonsultasi dengan profesional yang sesuai (seperti Pengadilan Agama, KUA, Kantor Urusan Agama, atau ahli waris syariah resmi). Kami tidak menyediakan nasihat hukum dalam bentuk apa pun.
          </p>
          <p className="bg-[#1E4632]/5 p-4 rounded-2xl border border-[#1E4632]/10 text-xs md:text-sm font-semibold text-[#1E4632] uppercase tracking-wide">
            PENGGUNAAN ATAU KETERGANTUNGAN PADA INFORMASI APA PUN YANG TERDAPAT DI SITUS INI ADALAH SEPENUHNYA ATAS RISIKO ANDA SENDIRI.
          </p>
        </section>
      </div>
    </div>
  );
}
