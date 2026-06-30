import React from 'react';
import { Eye, Calendar } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-16 px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 mb-10 pb-6 border-b border-[#1E4632]/10">
        <div className="flex items-center gap-2 text-[#C5A059]">
          <Eye className="h-5 w-5" />
          <span className="text-xs md:text-sm font-extrabold uppercase tracking-widest">
            Dokumen Legal
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Kebijakan Privasi (Privacy Policy)
        </h1>
        <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold mt-1">
          <Calendar className="h-4 w-4" />
          <span>Terakhir diperbarui: 30 Juni 2026</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-8 text-zinc-600 text-sm md:text-base font-medium leading-relaxed">
        <p className="font-semibold text-[#1B2921]">
          Pemberitahuan Privasi untuk <strong>WarisanQ</strong> (&quot;kami&quot;, &quot;kita&quot;, atau &quot;milik kami&quot;) ini menjelaskan bagaimana dan mengapa kami mungkin mengakses, mengumpulkan, menyimpan, menggunakan, dan/atau membagikan (&quot;memproses&quot;) informasi pribadi Anda saat Anda menggunakan layanan kami (&quot;Layanan&quot;), termasuk ketika Anda:
        </p>

        <ul className="list-disc pl-6 flex flex-col gap-2 -mt-4">
          <li>
            Mengunjungi situs web kami di <a href="https://warisanq.web.id" target="_blank" rel="noopener noreferrer" className="text-[#C5A059] hover:underline font-bold">https://warisanq.web.id</a> atau situs web kami lainnya yang menautkan ke Pemberitahuan Privasi ini.
          </li>
          <li>
            Menggunakan <strong>WarisanQ</strong>. Sebuah platform digital interaktif dan kalkulator waris Islam yang dirancang untuk menghitung pembagian harta warisan (tirkah) secara akurat dan transparan. Perhitungan ini didasarkan pada fiqih Islam Mazhab Syafi&apos;i dan peraturan Kompilasi Hukum Islam (KHI) yang berlaku di Indonesia, menampilkan diagram silsilah keluarga visual yang responsif bagi ahli waris.
          </li>
          <li>
            Berinteraksi dengan kami melalui cara lain yang terkait, termasuk pemasaran atau acara apa pun.
          </li>
        </ul>

        <p className="font-medium">
          <strong>Pertanyaan atau kekhawatiran?</strong> Membaca Pemberitahuan Privasi ini akan membantu Anda memahami hak dan pilihan privasi Anda. Kami bertanggung jawab untuk membuat keputusan tentang bagaimana informasi pribadi Anda diproses. Jika Anda tidak setuju dengan kebijakan dan praktik kami, mohon untuk tidak menggunakan Layanan kami. Jika Anda masih memiliki pertanyaan atau kekhawatiran, silakan hubungi kami di <a href="mailto:support@warisanq.web.id" className="text-[#C5A059] hover:underline font-bold">support@warisanq.web.id</a>.
        </p>

        {/* Ringkasan Poin Kunci */}
        <div className="bg-white/60 backdrop-blur-md border border-[#1E4632]/10 rounded-3xl p-6 md:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-[#1E4632] mb-4">Ringkasan Poin-Poin Kunci</h2>
          <p className="text-xs md:text-sm text-zinc-500 font-medium leading-relaxed flex flex-col gap-4">
            <span>
              <em>Ringkasan ini memberikan poin-poin kunci dari Pemberitahuan Privasi kami, tetapi Anda dapat menemukan detail lebih lanjut tentang salah satu topik ini dengan membaca bagian daftar isi di bawah ini untuk menemukan bagian yang Anda cari secara lengkap.</em>
            </span>
            <span>
              <strong>Informasi pribadi apa yang kami proses?</strong> Ketika Anda mengunjungi, menggunakan, atau menavigasi Layanan kami, kami dapat memproses informasi pribadi tergantung pada bagaimana Anda berinteraksi dengan kami dan Layanan, pilihan yang Anda buat, serta produk dan fitur yang Anda gunakan. Kami berkomitmen untuk menjaga transparansi penuh.
            </span>
            <span>
              <strong>Apakah kami memproses informasi pribadi yang sensitif?</strong> Kami tidak memproses informasi pribadi yang sensitif.
            </span>
            <span>
              <strong>Apakah kami mengumpulkan informasi dari pihak ketiga?</strong> Kami tidak mengumpulkan informasi apa pun dari pihak ketiga.
            </span>
            <span>
              <strong>Bagaimana kami memproses informasi Anda?</strong> Kami memproses informasi Anda untuk menyediakan, meningkatkan, dan mengelola Layanan kami, berkomunikasi dengan Anda, untuk keamanan dan pencegahan penipuan, serta untuk mematuhi hukum yang berlaku. Kami memproses informasi Anda hanya ketika kami memiliki alasan hukum yang sah untuk melakukannya.
            </span>
            <span>
              <strong>Dalam situasi apa dan dengan pihak mana kami membagikan informasi pribadi?</strong> Kami dapat membagikan informasi dalam situasi tertentu dan dengan pihak ketiga tertentu yang sah (seperti proses transfer bisnis).
            </span>
            <span>
              <strong>Bagaimana kami menjaga keamanan informasi Anda?</strong> Kami memiliki proses dan prosedur organisasi dan teknis yang memadai untuk melindungi informasi pribadi Anda. Namun, tidak ada transmisi elektronik melalui internet atau teknologi penyimpanan informasi yang dapat dijamin 100% aman dari ancaman siber.
            </span>
            <span>
              <strong>Apa saja hak Anda?</strong> Tergantung di mana Anda berada secara geografis, undang-undang privasi yang berlaku memberikan Anda hak-hak tertentu terkait informasi pribadi Anda.
            </span>
          </p>
        </div>

        {/* Daftar Isi */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-bold text-[#1E4632]">Daftar Isi</h3>
          <ol className="list-decimal pl-6 flex flex-col gap-1.5 font-semibold text-zinc-600 text-sm">
            <li><a href="#infocollect" className="hover:text-[#C5A059] hover:underline">Informasi Apa yang Kami Kumpulkan?</a></li>
            <li><a href="#infouse" className="hover:text-[#C5A059] hover:underline">Bagaimana Kami Memproses Informasi Anda?</a></li>
            <li><a href="#whoshare" className="hover:text-[#C5A059] hover:underline">Kapan dan Dengan Siapa Kami Membagikan Informasi Pribadi Anda?</a></li>
            <li><a href="#inforetain" className="hover:text-[#C5A059] hover:underline">Berapa Lama Kami Menyimpan Informasi Anda?</a></li>
            <li><a href="#infosafe" className="hover:text-[#C5A059] hover:underline">Bagaimana Kami Menjaga Keamanan Informasi Anda?</a></li>
            <li><a href="#infominors" className="hover:text-[#C5A059] hover:underline">Apakah Kami Mengumpulkan Informasi dari Anak di Bawah Umur?</a></li>
            <li><a href="#privacyrights" className="hover:text-[#C5A059] hover:underline">Apa Saja Hak Privasi Anda?</a></li>
            <li><a href="#DNT" className="hover:text-[#C5A059] hover:underline">Kontrol untuk Fitur Do-Not-Track (DNT)</a></li>
            <li><a href="#policyupdates" className="hover:text-[#C5A059] hover:underline">Apakah Kami Melakukan Pembaruan Pada Kebijakan Ini?</a></li>
            <li><a href="#contact" className="hover:text-[#C5A059] hover:underline">Bagaimana Anda Dapat Menghubungi Kami Tentang Kebijakan Ini?</a></li>
            <li><a href="#request" className="hover:text-[#C5A059] hover:underline">Bagaimana Anda Dapat Meninjau, Memperbarui, atau Menghapus Data Anda?</a></li>
          </ol>
        </div>

        <hr className="border-[#1E4632]/10" />

        {/* Detail Sections */}
        <section id="infocollect" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">1. Informasi Apa yang Kami Kumpulkan?</h2>
          <p className="font-bold text-zinc-700">Informasi pribadi yang Anda ungkapkan kepada kami</p>
          <p>
            <em><strong>Singkatnya:</strong> Kami mengumpulkan informasi pribadi yang Anda berikan secara sukarela kepada kami.</em>
          </p>
          <p>
            Kami mengumpulkan informasi pribadi yang Anda berikan secara sukarela ketika menyatakan minat untuk memperoleh informasi tentang kami, produk, atau Layanan kami, saat berpartisipasi dalam aktivitas di Layanan, atau ketika Anda menghubungi kami.
          </p>
          <p>
            <strong>Informasi Pribadi yang Anda Berikan.</strong> Jenis informasi pribadi yang kami kumpulkan bergantung pada konteks interaksi Anda dengan kami dan Layanan, pilihan yang Anda buat, serta produk dan fitur yang Anda gunakan. Informasi pribadi yang kami kumpulkan dapat mencakup hal-hal berikut:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-1">
            <li>Alamat email (seperti email pengirim pada formulir kontak)</li>
            <li>Nama lengkap atau nama panggilan</li>
          </ul>
          <p>
            <strong>Informasi Sensitif.</strong> Kami tidak memproses informasi pribadi yang bersifat khusus atau sensitif.
          </p>
          <p>
            Semua informasi pribadi yang Anda berikan kepada kami harus benar, lengkap, dan akurat. Anda wajib memberi tahu kami jika ada perubahan pada informasi pribadi tersebut.
          </p>
        </section>

        <section id="infouse" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">2. Bagaimana Kami Memproses Informasi Anda?</h2>
          <p>
            <em><strong>Singkatnya:</strong> Kami memproses informasi Anda untuk menyediakan, meningkatkan, dan mengelola Layanan kami, berkomunikasi dengan Anda, untuk keamanan dan pencegahan penipuan, serta untuk mematuhi hukum yang berlaku. Kami juga dapat memproses informasi Anda untuk tujuan lain dengan persetujuan Anda.</em>
          </p>
          <p>
            Kami memproses informasi pribadi Anda karena berbagai alasan, tergantung pada bagaimana Anda berinteraksi dengan Layanan kami, termasuk:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>
              <strong>Untuk menanggapi pertanyaan pengguna dan menawarkan dukungan.</strong> Kami dapat memproses informasi Anda untuk menanggapi pertanyaan Anda dan menyelesaikan masalah potensial apa pun yang mungkin Anda hadapi dengan layanan yang diminta.
            </li>
            <li>
              <strong>Untuk meminta umpan balik.</strong> Kami dapat memproses informasi Anda jika diperlukan untuk meminta umpan balik dan untuk menghubungi Anda tentang penggunaan Layanan kami.
            </li>
            <li>
              <strong>Untuk mengevaluasi dan meningkatkan Layanan, produk, pemasaran, dan pengalaman Anda.</strong> Kami dapat memproses informasi Anda ketika kami yakin itu diperlukan untuk mengidentifikasi tren penggunaan, menentukan efektivitas kampanye promosi kami, serta untuk mengevaluasi dan meningkatkan Layanan, produk, pemasaran, dan pengalaman Anda.
            </li>
          </ul>
        </section>

        <section id="whoshare" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">3. Kapan dan Dengan Siapa Kami Membagikan Informasi Pribadi Anda?</h2>
          <p>
            <em><strong>Singkatnya:</strong> Kami dapat membagikan informasi dalam situasi tertentu yang dijelaskan dalam bagian ini dan/atau dengan pihak ketiga tertentu yang sah.</em>
          </p>
          <p>
            Kami mungkin perlu membagikan informasi pribadi Anda dalam situasi berikut:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>
              <strong>Transfer Bisnis.</strong> Kami dapat membagikan atau mentransfer informasi Anda sehubungan dengan, atau selama negosiasi, penggabungan, penjualan aset perusahaan, pendanaan, atau akuisisi seluruh atau sebagian dari bisnis kami ke perusahaan lain.
            </li>
          </ul>
        </section>

        <section id="inforetain" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">4. Berapa Lama Kami Menyimpan Informasi Anda?</h2>
          <p>
            <em><strong>Singkatnya:</strong> Kami menyimpan informasi Anda selama diperlukan untuk memenuhi tujuan yang diuraikan dalam Pemberitahuan Privasi ini kecuali diwajibkan lain oleh hukum.</em>
          </p>
          <p>
            Kami hanya akan menyimpan informasi pribadi Anda selama diperlukan untuk tujuan yang diatur dalam Pemberitahuan Privasi ini, kecuali periode penyimpanan yang lebih lama diwajibkan atau diizinkan oleh hukum (seperti pajak, akuntansi, atau persyaratan hukum lainnya).
          </p>
          <p>
            Ketika kami tidak memiliki kebutuhan bisnis sah yang sedang berlangsung untuk memproses informasi pribadi Anda, kami akan menghapus atau menonaktifkan identitas informasi tersebut, atau, jika hal ini tidak memungkinkan (misalnya, karena informasi pribadi Anda telah disimpan dalam arsip cadangan), maka kami akan menyimpan informasi pribadi Anda dengan aman dan mengisolasinya dari pemrosesan lebih lanjut hingga penghapusan dapat dilakukan.
          </p>
        </section>

        <section id="infosafe" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">5. Bagaimana Kami Menjaga Keamanan Informasi Anda?</h2>
          <p>
            <em><strong>Singkatnya:</strong> Kami bertujuan untuk melindungi informasi pribadi Anda melalui sistem tindakan keamanan organisasi dan teknis.</em>
          </p>
          <p>
            Kami telah menerapkan tindakan keamanan teknis dan organisasi yang sesuai dan wajar yang dirancang untuk melindungi keamanan informasi pribadi apa pun yang kami proses. Namun, terlepas dari perlindungan dan upaya kami untuk mengamankan informasi Anda, tidak ada transmisi elektronik melalui Internet atau teknologi penyimpanan informasi yang dapat dijamin 100% aman, sehingga kami tidak dapat menjanjikan atau menjamin bahwa peretas, penjahat dunia maya, atau pihak ketiga lainnya yang tidak berwenang tidak akan dapat mengalahkan keamanan kami dan secara tidak sah mengumpulkan, mengakses, mencuri, atau mengubah informasi Anda.
          </p>
        </section>

        <section id="infominors" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">6. Apakah Kami Mengumpulkan Informasi dari Anak di Bawah Umur?</h2>
          <p>
            <em><strong>Singkatnya:</strong> Kami tidak secara sengaja meminta data dari atau memasarkan kepada anak-anak di bawah usia 18 tahun.</em>
          </p>
          <p>
            Kami tidak secara sengaja meminta data dari atau memasarkan kepada anak-anak di bawah usia 18 tahun. Dengan menggunakan Layanan, Anda menyatakan bahwa Anda setidaknya berusia 18 tahun atau bahwa Anda adalah orang tua atau wali dari anak di bawah umur tersebut dan menyetujui penggunaan Layanan oleh anak di bawah umur tersebut. Jika kami mengetahui bahwa informasi pribadi dari pengguna di bawah usia 18 tahun telah dikumpulkan, kami akan menonaktifkan akun tersebut dan mengambil tindakan wajar untuk segera menghapus data tersebut dari catatan kami.
          </p>
        </section>

        <section id="privacyrights" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">7. Apa Saja Hak Privasi Anda?</h2>
          <p>
            <em><strong>Singkatnya:</strong> Anda dapat meninjau, mengubah, atau meminta penghapusan informasi Anda kapan saja.</em>
          </p>
          <p>
            Tergantung pada lokasi geografis Anda, Anda mungkin memiliki hak-hak tertentu berdasarkan hukum perlindungan data yang berlaku. Ini mencakup hak untuk meminta akses dan mendapatkan salinan informasi pribadi Anda, meminta perbaikan atau penghapusan, membatasi pemrosesan informasi pribadi Anda, dan portabilitas data (jika berlaku). Kami akan mempertimbangkan dan bertindak atas permintaan apa pun sesuai dengan hukum perlindungan data yang berlaku.
          </p>
        </section>

        <section id="DNT" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">8. Kontrol untuk Fitur Do-Not-Track (DNT)</h2>
          <p>
            Sebagian besar browser web menyertakan fitur Do-Not-Track (&quot;DNT&quot;) yang dapat Anda aktifkan untuk memberi tahu preferensi privasi Anda agar data aktivitas penjelajahan online Anda tidak dipantau dan dikumpulkan. Pada tahap ini, belum ada standar teknologi terpadu untuk mengenali dan menerapkan sinyal DNT yang telah disepakati secara umum. Oleh karena itu, saat ini kami tidak merespons sinyal browser DNT atau mekanisme lain apa pun yang secara otomatis mengomunikasikan pilihan Anda untuk tidak dilacak secara online.
          </p>
        </section>

        <section id="policyupdates" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">9. Apakah Kami Melakukan Pembaruan Pada Kebijakan Ini?</h2>
          <p>
            <em><strong>Singkatnya:</strong> Ya, kami akan memperbarui kebijakan ini seperlunya untuk tetap mematuhi hukum yang berlaku.</em>
          </p>
          <p>
            Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Versi yang diperbarui akan ditunjukkan dengan tanggal &quot;Terakhir Diperbarui&quot; yang direvisi dan versi yang diperbarui akan berlaku segera setelah dapat diakses. Kami menganjurkan Anda untuk meninjau Kebijakan Privasi ini secara berkala untuk mengetahui bagaimana kami melindungi informasi Anda.
          </p>
        </section>

        <section id="contact" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">10. Bagaimana Anda Dapat Menghubungi Kami Tentang Kebijakan Ini?</h2>
          <p>
            Jika Anda memiliki pertanyaan atau komentar tentang kebijakan ini, Anda dapat menghubungi kami melalui formulir kontak pada situs web kami atau langsung mengirimkan email ke <a href="mailto:support@warisanq.web.id" className="text-[#C5A059] hover:underline font-bold">support@warisanq.web.id</a>.
          </p>
        </section>

        <section id="request" className="flex flex-col gap-3 scroll-mt-24">
          <h2 className="text-xl font-bold text-[#1E4632]">11. Bagaimana Anda Dapat Meninjau, Memperbarui, atau Menghapus Data Anda?</h2>
          <p>
            Berdasarkan hukum yang berlaku di negara Anda, Anda mungkin memiliki hak untuk meminta akses ke informasi pribadi yang kami kumpulkan dari Anda, mengubah informasi tersebut, atau menghapusnya. Untuk meminta meninjau, memperbarui, atau menghapus informasi pribadi Anda, silakan hubungi kami di <a href="mailto:support@warisanq.web.id" className="text-[#C5A059] hover:underline font-bold">support@warisanq.web.id</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
