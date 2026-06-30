import React from 'react';
import { ShieldCheck, Calendar } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-16 px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 mb-10 pb-6 border-b border-[#1E4632]/10">
        <div className="flex items-center gap-2 text-[#C5A059]">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-xs md:text-sm font-extrabold uppercase tracking-widest">
            Dokumen Legal
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Ketentuan Layanan
        </h1>
        <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold mt-1">
          <Calendar className="h-4 w-4" />
          <span>Terakhir diperbarui: 30 Juni 2026</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-8 text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
        
        {/* Intro */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#1E4632]">Persetujuan atas Ketentuan Hukum Kami</h2>
          <p>
            Kami adalah <strong>WarisanQ</strong> (&quot;Perusahaan&quot;, &quot;kami&quot;, &quot;kita&quot;, atau &quot;milik kami&quot;). Kami mengoperasikan situs web <a href="https://warisanq.web.id" target="_blank" rel="noopener noreferrer" className="text-[#C5A059] hover:underline font-bold">https://warisanq.web.id</a> (&quot;Situs&quot;), serta produk dan layanan terkait lainnya yang merujuk atau menautkan ke ketentuan hukum ini (&quot;Ketentuan Hukum&quot;) (secara kolektif disebut &quot;Layanan&quot;).
          </p>
          <p className="bg-[#1E4632]/5 p-5 rounded-3xl border border-[#1E4632]/10 font-semibold text-[#1E4632]">
            WarisanQ adalah sebuah platform digital interaktif dan kalkulator waris Islam yang dirancang untuk menghitung pembagian harta warisan (tirkah) secara akurat dan transparan. Perhitungan ini didasarkan pada fiqih Islam Mazhab Syafi&apos;i dan peraturan Kompilasi Hukum Islam (KHI) yang berlaku di Indonesia, menampilkan diagram silsilah keluarga visual yang responsif bagi ahli waris.
          </p>
          <p>
            Anda dapat menghubungi kami melalui email di <a href="mailto:support@warisanq.web.id" className="text-[#C5A059] hover:underline font-bold">support@warisanq.web.id</a> atau melalui surat ke Bogor, Jawa Barat, Indonesia.
          </p>
          <p>
            Ketentuan Hukum ini merupakan perjanjian yang mengikat secara hukum yang dibuat antara Anda, baik secara pribadi atau atas nama suatu entitas (&quot;Anda&quot;), dan WarisanQ, mengenai akses Anda ke dan penggunaan Layanan. Anda setuju bahwa dengan accessing Layanan, Anda telah membaca, memahami, dan menyetujui untuk terikat oleh semua Ketentuan Hukum ini. 
            <strong className="text-red-700 block mt-2">
              JIKA ANDA TIDAK MENYETUJUI SEMUA KETENTUAN HUKUM INI, MAKA ANDA SECARA TEGAS DILARANG MENGGUNAKAN LAYANAN DAN ANDA HARUS SEGERA MENGHENTIKAN PENGGUNAAN.
            </strong>
          </p>
          <p>
            Kami menyarankan agar Anda mencetak atau menyimpan salinan Ketentuan Hukum ini untuk catatan Anda.
          </p>
        </div>

        {/* Daftar Isi */}
        <div className="flex flex-col gap-3 my-4">
          <h3 className="text-lg font-bold text-[#1E4632]">Daftar Isi</h3>
          <ol className="list-decimal pl-6 flex flex-col gap-1.5 font-semibold text-zinc-600 text-sm">
            <li><a href="#services" className="hover:text-[#C5A059] hover:underline">Layanan Kami</a></li>
            <li><a href="#ip" className="hover:text-[#C5A059] hover:underline">Hak Kekayaan Intelektual</a></li>
            <li><a href="#userreps" className="hover:text-[#C5A059] hover:underline">Pernyataan Pengguna</a></li>
            <li><a href="#prohibited" className="hover:text-[#C5A059] hover:underline">Aktivitas yang Dilarang</a></li>
            <li><a href="#sitemanage" className="hover:text-[#C5A059] hover:underline">Manajemen Layanan</a></li>
            <li><a href="#terms" className="hover:text-[#C5A059] hover:underline">Jangka Waktu dan Pengakhiran</a></li>
            <li><a href="#modifications" className="hover:text-[#C5A059] hover:underline">Modifikasi dan Gangguan</a></li>
            <li><a href="#law" className="hover:text-[#C5A059] hover:underline">Hukum yang Mengatur</a></li>
            <li><a href="#disputes" className="hover:text-[#C5A059] hover:underline">Penyelesaian Sengketa</a></li>
            <li><a href="#corrections" className="hover:text-[#C5A059] hover:underline">Koreksi</a></li>
            <li><a href="#disclaimer" className="hover:text-[#C5A059] hover:underline">Pernyataan Penolakan (Disclaimer)</a></li>
            <li><a href="#liability" className="hover:text-[#C5A059] hover:underline">Batasan Tanggung Jawab</a></li>
            <li><a href="#indemnification" className="hover:text-[#C5A059] hover:underline">Ganti Rugi</a></li>
            <li><a href="#userdata" className="hover:text-[#C5A059] hover:underline">Data Pengguna</a></li>
            <li><a href="#electronic" className="hover:text-[#C5A059] hover:underline">Komunikasi, Transaksi, dan Tanda Tangan Elektronik</a></li>
            <li><a href="#misc" className="hover:text-[#C5A059] hover:underline">Lain-lain</a></li>
            <li><a href="#contact" className="hover:text-[#C5A059] hover:underline">Hubungi Kami</a></li>
          </ol>
        </div>

        <hr className="border-[#1E4632]/10" />

        {/* Detail Sections */}
        <section id="services" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">1. Layanan Kami</h2>
          <p>
            Informasi yang disediakan saat menggunakan Layanan tidak ditujukan untuk didistribusikan kepada atau digunakan oleh orang atau entitas mana pun di yurisdiksi atau negara mana pun di mana distribusi atau penggunaan tersebut akan bertentangan dengan hukum atau peraturan, atau yang akan mewajibkan kami melakukan pendaftaran di yurisdiksi atau negara tersebut. Oleh karena itu, orang-orang yang memilih untuk mengakses Layanan dari lokasi lain melakukannya atas inisiatif mereka sendiri dan bertanggung jawab penuh atas kepatuhan terhadap hukum setempat, jika dan sejauh hukum setempat berlaku.
          </p>
        </section>

        <section id="ip" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">2. Hak Kekayaan Intelektual</h2>
          <h3 className="font-bold text-zinc-700">Kekayaan Intelektual Kami</h3>
          <p>
            Kami adalah pemilik atau pemegang lisensi dari semua hak kekayaan intelektual dalam Layanan kami, termasuk semua kode sumber, basis data, fungsionalitas, perangkat lunak, desain situs web, audio, video, teks, foto, dan grafis di dalam Layanan (secara kolektif disebut &quot;Konten&quot;), serta merek dagang, merek layanan, dan logo yang terkandung di dalamnya (&quot;Merek&quot;).
          </p>
          <p>
            Konten dan Merek kami dilindungi oleh undang-undang hak cipta dan merek dagang (serta berbagai hak kekayaan intelektual dan undang-undang persaingan tidak sehat lainnya) serta perjanjian di seluruh dunia.
          </p>
          <p>
            Konten dan Merek disediakan dalam atau melalui Layanan &quot;SEBAGAIMANA ADANYA&quot; hanya untuk penggunaan pribadi, non-komersial, atau tujuan bisnis internal Anda saja.
          </p>
          <h3 className="font-bold text-zinc-700">Penggunaan Layanan Kami oleh Anda</h3>
          <p>
            Tunduk pada kepatuhan Anda terhadap Ketentuan Hukum ini, termasuk bagian &quot;Aktivitas yang Dilarang&quot; di bawah ini, kami memberi Anda lisensi non-eksklusif, tidak dapat dialihkan, dan dapat ditarik kembali untuk:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-1.5">
            <li>Mengakses Layanan; dan</li>
            <li>Mengunduh atau mencetak salinan dari bagian mana pun dari Konten yang telah Anda akses secara sah.</li>
          </ul>
          <p>
            Kecuali dinyatakan lain dalam bagian ini atau di tempat lain dalam Ketentuan Hukum kami, tidak ada bagian dari Layanan serta Konten atau Merek yang boleh disalin, direproduksi, digabungkan, diterbitkan ulang, diunggah, diposkan, ditampilkan secara publik, disandikan, diterjemahkan, ditransmisikan, didistribusikan, dijual, dilisensikan, atau dieksploitasi untuk tujuan komersial apa pun, tanpa izin tertulis dari kami sebelumnya.
          </p>
        </section>

        <section id="userreps" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">3. Pernyataan Pengguna</h2>
          <p>
            Dengan menggunakan Layanan, Anda menyatakan dan menjamin bahwa:
          </p>
          <ol className="list-decimal pl-6 flex flex-col gap-1.5">
            <li>Anda memiliki kapasitas hukum dan setuju untuk mematuhi Ketentuan Hukum ini;</li>
            <li>Anda bukan anak di bawah umur di yurisdiksi tempat tinggal Anda (berusia minimal 18 tahun);</li>
            <li>Anda tidak akan mengakses Layanan melalui sarana otomatis atau non-manusia, baik melalui bot, skrip, atau lainnya;</li>
            <li>Anda tidak akan menggunakan Layanan untuk tujuan ilegal atau tidak sah; dan</li>
            <li>Penggunaan Layanan oleh Anda tidak akan melanggar hukum atau peraturan yang berlaku.</li>
          </ol>
        </section>

        <section id="prohibited" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">4. Aktivitas yang Dilarang</h2>
          <p>
            Anda tidak boleh mengakses atau menggunakan Layanan untuk tujuan apa pun selain dari tujuan yang kami sediakan untuk Layanan tersebut. Layanan tidak boleh digunakan sehubungan dengan upaya komersial apa pun kecuali yang didukung atau disetujui secara khusus oleh kami.
          </p>
          <p>Sebagai pengguna Layanan, Anda setuju untuk tidak:</p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>Secara sistematis mengambil data atau konten lain dari Layanan untuk membuat atau menyusun, secara langsung atau tidak langsung, koleksi, kompilasi, basis data, atau direktori tanpa izin tertulis dari kami.</li>
            <li>Menipu, mengelabui, atau menyesatkan kami dan pengguna lain, terutama dalam upaya mempelajari informasi akun yang sensitif seperti kata sandi pengguna.</li>
            <li>Menghindari, menonaktifkan, atau mengganggu fitur keamanan Layanan, termasuk fitur yang mencegah atau membatasi penggunaan atau penyalinan Konten apa pun atau memberlakukan batasan penggunaan Layanan.</li>
            <li>Melecehkan, menyalahgunakan, atau membahayakan orang lain menggunakan informasi yang diperoleh dari Layanan.</li>
            <li>Menggunakan Layanan dengan cara yang tidak konsisten dengan hukum atau peraturan yang berlaku.</li>
          </ul>
        </section>

        <section id="sitemanage" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">5. Manajemen Layanan</h2>
          <p>
            Kami berhak, tetapi tidak wajib, untuk: (1) memantau Layanan untuk pelanggaran terhadap Ketentuan Hukum ini; (2) mengambil tindakan hukum yang sesuai terhadap siapa pun yang melanggar hukum atau Ketentuan Hukum ini; (3) menolak, membatasi akses ke, membatasi ketersediaan, atau menonaktifkan bagian mana pun dari Layanan; dan (4) mengelola Layanan dengan cara yang dirancang untuk melindungi hak dan properti kami serta memfasilitasi berfungsinya Layanan dengan benar.
          </p>
        </section>

        <section id="terms" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">6. Jangka Waktu dan Pengakhiran</h2>
          <p>
            Ketentuan Hukum ini akan tetap berlaku penuh selama Anda menggunakan Layanan. TANPA MEMBATASI KETENTUAN LAIN DARI KETENTUAN HUKUM INI, KAMI BERHAK UNTUK MENOLAK AKSES DAN PENGGUNAAN LAYANAN KEPADA SIAPA PUN UNTUK ALASAN APA PUN ATAU TANPA ALASAN SAMA SEKALI.
          </p>
        </section>

        <section id="modifications" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">7. Modifikasi dan Gangguan</h2>
          <p>
            Kami berhak untuk mengubah, memodifikasi, atau menghapus konten Layanan kapan saja atau untuk alasan apa pun atas kebijakan kami sendiri tanpa pemberitahuan. Kami tidak akan bertanggung jawab kepada Anda atau pihak ketiga mana pun atas modifikasi, perubahan harga, penangguhan, atau penghentian Layanan.
          </p>
        </section>

        <section id="law" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">8. Hukum yang Mengatur</h2>
          <p>
            Ketentuan Hukum ini dan penggunaan Layanan oleh Anda diatur oleh dan ditafsirkan sesuai dengan hukum Negara Kesatuan Republik Indonesia.
          </p>
        </section>

        <section id="disputes" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">9. Penyelesaian Sengketa</h2>
          <p>
            Setiap perselisihan yang timbul dari atau sehubungan dengan Ketentuan Hukum ini, termasuk pertanyaan mengenai keberadaan, validitas, atau pengakhirannya, akan dirujuk ke dan diselesaikan secara final oleh Pengadilan Negeri yang berwenang di wilayah Bogor, Jawa Barat, Indonesia.
          </p>
        </section>

        <section id="corrections" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">10. Koreksi</h2>
          <p>
            Mungkin ada informasi di Layanan yang mengandung kesalahan ketik, ketidakakuratan, atau kelalaian. Kami berhak memperbaiki kesalahan, ketidakakuratan, atau kelalaian apa pun dan untuk mengubah atau memperbarui informasi di Layanan kapan saja, tanpa pemberitahuan sebelumnya.
          </p>
        </section>

        <section id="disclaimer" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">11. Pernyataan Penolakan (Disclaimer)</h2>
          <p className="bg-[#1E4632]/5 p-5 rounded-3xl border border-[#1E4632]/10 uppercase text-xs md:text-sm font-semibold tracking-wide text-[#1E4632]">
            LAYANAN DISEDIAKAN ATAS DASAR &quot;SEBAGAIMANA ADANYA&quot; DAN &quot;SEBAGAIMANA TERSEDIA&quot;. ANDA SETUJU BAHWA PENGGUNAAN LAYANAN OLEH ANDA AKAN MENJADI RISIKO ANDA SENDIRI. KAMI MENOLAK SEMUA JAMINAN, TERSURAT MAUPUN TERSIRAT, SEHUBUNGAN DENGAN LAYANAN DAN PENGGUNAANNYA OLEH ANDA.
          </p>
        </section>

        <section id="liability" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">12. Batasan Tanggung Jawab</h2>
          <p className="bg-[#1E4632]/5 p-5 rounded-3xl border border-[#1E4632]/10 uppercase text-xs md:text-sm font-semibold tracking-wide text-[#1E4632]">
            DALAM KEADAAN APA PUN KAMI ATAU DIREKTUR, KARYAWAN, ATAU AGEN KAMI TIDAK BERTANGGUNG JAWAB KEPADA ANDA ATAU PIHAK KETIGA ATAS KERUGIAN LANGSUNG, TIDAK LANGSUNG, KONSEKUENSIAL, ATAU INSIDENTAL YANG TIMBUL DARI PENGGUNAAN LAYANAN OLEH ANDA.
          </p>
        </section>

        <section id="indemnification" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">13. Ganti Rugi</h2>
          <p>
            Anda setuju untuk membela, mengganti rugi, dan membebaskan kami dari dan terhadap setiap klaim, kewajiban, kerusakan, kerugian, dan biaya yang timbul dari atau dengan cara apa pun terkait dengan akses atau penggunaan Layanan oleh Anda atau pelanggaran Anda terhadap Ketentuan Hukum ini.
          </p>
        </section>

        <section id="userdata" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">14. Data Pengguna</h2>
          <p>
            Kami akan menyimpan data tertentu yang Anda transmisikan ke Layanan untuk tujuan mengelola kinerja Layanan, serta data yang berkaitan dengan penggunaan Layanan oleh Anda. Meskipun kami melakukan pencadangan data secara berkala, Anda bertanggung jawab penuh atas semua data yang Anda transmisikan.
          </p>
        </section>

        <section id="electronic" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">15. Komunikasi, Transaksi, dan Tanda Tangan Elektronik</h2>
          <p>
            Mengunjungi Layanan, mengirimkan email kepada kami, dan menyelesaikan formulir online merupakan komunikasi elektronik. Anda menyetujui untuk menerima komunikasi elektronik, dan Anda setuju bahwa semua perjanjian, pemberitahuan, pengungkapan, dan komunikasi lainnya yang kami sediakan untuk Anda secara elektronik memenuhi persyaratan hukum bahwa komunikasi tersebut harus tertulis.
          </p>
        </section>

        <section id="misc" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">16. Lain-lain</h2>
          <p>
            Ketentuan Hukum ini dan setiap kebijakan atau aturan operasional yang diposting oleh kami di Layanan merupakan keseluruhan perjanjian dan pemahaman antara Anda dan kami. Kegagalan kami untuk melaksanakan atau memberlakukan hak atau ketentuan apa pun dari Ketentuan Hukum ini tidak dianggap sebagai pelepasan hak atau ketentuan tersebut.
          </p>
        </section>

        <section id="contact" className="flex flex-col gap-3 scroll-mt-24 font-semibold text-[#1B2921]">
          <h2 className="text-xl font-bold text-[#1E4632]">17. Hubungi Kami</h2>
          <p>Untuk menyelesaikan keluhan terkait Layanan atau untuk menerima informasi lebih lanjut mengenai penggunaan Layanan, silakan hubungi kami di:</p>
          <div className="flex flex-col gap-1 p-5 rounded-3xl border border-[#1E4632]/10 bg-[#1E4632]/5 text-sm md:text-base">
            <span className="font-extrabold text-[#1E4632]">WarisanQ</span>
            <span>Bogor, Jawa Barat, Indonesia</span>
            <span>Email: <a href="mailto:support@warisanq.web.id" className="text-[#C5A059] hover:underline font-bold">support@warisanq.web.id</a></span>
          </div>
        </section>
      </div>
    </div>
  );
}
