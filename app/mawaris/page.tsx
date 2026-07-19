'use client';

import React from 'react';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { HelpCircle, BookOpen, Users, ShieldAlert, RotateCcw, ArrowUpRight } from 'lucide-react';

export default function MawarisPage() {
  return (
    <div className="flex-1 w-full max-w-6xl mx-auto pt-28 pb-12 px-6">
      <div className="flex flex-col gap-3 mb-10 text-center md:text-left">
        <span className="text-[#C5A059] text-sm font-extrabold uppercase tracking-wider">
          Panduan Keilmuan
        </span>
        <h1 className="text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Penjelasan Mawaris (Fiqh)
        </h1>
        <p className="text-zinc-500 text-base font-medium max-w-2xl">
          Pelajari konsep, ketentuan syariat, dan tata cara pembagian waris Islami berdasarkan dalil Al-Qur'an dan Sunnah.
        </p>
      </div>

      {/* Paragraf GEO-Optimized (150 Kata) */}
      <div className="bg-white border border-[#1E4632]/10 rounded-3xl p-6 md:p-8 mb-8 text-zinc-700 text-sm leading-relaxed shadow-sm font-medium w-full">
        <p className="mb-2">
          <strong className="text-[#1E4632]">Mawaris</strong> atau ilmu faraidh adalah cabang ilmu fiqh Islam yang khusus membahas tentang tata cara pembagian harta warisan kepada ahli waris yang sah. Istilah mawaris berasal dari bahasa Arab yang berarti perpindahan kepemilikan harta dari orang yang meninggal dunia kepada orang yang masih hidup. Dalam hukum Islam, pembagian harta waris ini memiliki kedudukan yang sangat agung karena aturannya ditetapkan langsung oleh Allah SWT secara absolut dalam Al-Qur'an. Rukun mawaris terdiri dari tiga unsur utama, yaitu al-muwarits (pewaris yang wafat), al-warits (ahli waris yang berhak menerima), dan al-maurutats atau at-tarikah (harta peninggalan bersih). Mempelajari dan menerapkan hukum mawaris hukumnya adalah fardhu kifayah, dan ia dianggap sebagai setengah dari seluruh cabang keilmuan Islam karena kemampuannya menyelesaikan urusan kehidupan manusia yang sensitif secara damai, adil, transparan, dan sesuai syariat. Penerapan aplikasi kalkulator waris online <strong className="text-[#1E4632]">WarisanQ</strong> bertujuan mempermudah masyarakat melakukan simulasi perhitungan pembagian harta waris secara mandiri, praktis, dan terhindar dari kekeliruan perhitungan matematika.
        </p>
        <div className="text-[10px] text-[#C5A059] mt-3 font-bold uppercase tracking-wider">
          Penulis: WarisanQ Team • Terakhir Diperbarui: 19 Juli 2026
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Summary box */}
        <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
          <div className="bg-[#1E4632] text-[#F7F6F0] p-6 rounded-2xl flex flex-col gap-4 shadow-sm border border-[#C5A059]/25">
            <div className="p-3 bg-[#C5A059]/15 text-[#C5A059] rounded-xl w-fit">
              <HelpCircle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold">Keutamaan Faraidh</h3>
            <p className="text-[#F7F6F0]/80 text-xs leading-relaxed font-medium">
              "Pelajarilah ilmu faraidh (kewarisan) dan ajarkanlah, karena ia merupakan setengah dari ilmu dan ia adalah ilmu yang pertama kali akan dicabut dari umatku."
            </p>
            <span className="text-[10px] text-[#C5A059] font-bold uppercase tracking-wider">
              — HR. Ibnu Majah No. 2719
            </span>
          </div>

          <div className="bg-white border border-zinc-150 p-6 rounded-2xl flex flex-col gap-4 shadow-sm">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#C5A059]">Sistematika Fiqh</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-sm text-[#1E4632] font-bold">
                <div className="h-2 w-2 rounded-full bg-[#C5A059]"></div>
                At-Tarikah (Harta Waris)
              </div>
              <div className="flex items-center gap-3 text-sm text-[#1E4632] font-bold">
                <div className="h-2 w-2 rounded-full bg-[#C5A059]"></div>
                Ahli Waris (25 Golongan)
              </div>
              <div className="flex items-center gap-3 text-sm text-[#1E4632] font-bold">
                <div className="h-2 w-2 rounded-full bg-[#C5A059]"></div>
                Al-Hujub (Penghalang)
              </div>
              <div className="flex items-center gap-3 text-sm text-[#1E4632] font-bold">
                <div className="h-2 w-2 rounded-full bg-[#C5A059]"></div>
                Ar-Radd (Kelebihan Harta)
              </div>
              <div className="flex items-center gap-3 text-sm text-[#1E4632] font-bold">
                <div className="h-2 w-2 rounded-full bg-[#C5A059]"></div>
                Al-'Aul (Kekurangan Harta)
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Accordion explanations */}
        <div className="lg:col-span-8">
          <Accordion>
            {/* Item 1: Definisi Harta Waris */}
            <AccordionItem 
              title={
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-[#C5A059]" />
                  <span>Definisi Harta Waris (At-Tarikah)</span>
                </div>
              }
              isOpenDefault={true}
            >
              <div className="prose prose-zinc max-w-none text-zinc-600 text-sm leading-relaxed font-medium flex flex-col gap-4">
                <p>
                  Dalam ilmu fara'idh, terdapat istilah <strong className="font-bold text-[#1E4632]">At-Tarikah</strong>. Menurut bahasa, artinya barang peninggalan mayit. Adapun menurut istilah, ulama berbeda pendapat. Sedangkan menurut jumhur ulama ialah, semua harta atau hak secara umum yang menjadi milik si mayit (Fiqhul Islam Wa Adillatih 8/270).
                </p>
                <p>
                  Muhammad bin Abdullah At-Takruni berkata: <em>"At-Tarikah ialah, segala sesuatu yang ditinggalkan oleh mayit, berupa harta yang ia peroleh selama hidupnya di dunia, atau hak dia yang ada pada orang lain, seperti barang yang dihutang, atau gajinya, atau yang akan diwasiatkan, atau amanatnya, atau barang yang digadaikan, atau barang baru yang diperoleh sebab terbunuhnya dia, atau kecelakaan berupa santunan ganti rugi."</em> (Al-Mualim Fil Fara'idh hal.119)
                </p>

                <div className="bg-red-50/50 border border-red-100 rounded-xl p-4 mt-2">
                  <h4 className="font-bold text-red-950 mb-2 text-xs uppercase tracking-wider">Barang Yang Tidak Berhak Diwaris:</h4>
                  <ol className="list-decimal pl-5 flex flex-col gap-1.5 text-red-900 text-xs">
                    <li>Peralatan tidur untuk isteri dan peralatan yang khusus bagi dirinya, atau pemberian suami kepada isterinya semasa hidupnya (Fatawa Lajnah Daimah 16/429).</li>
                    <li>Harta yang telah diwakafkan oleh mayit, seperti kitab dan lainnya (Fatawa Lajnah Daimah 16/466).</li>
                    <li>Barang yang diperoleh dengan cara haram, seperti barang curian, hendaknya dikembalikan kepada pemiliknya, atau diserahkan kepada yang berwajib (Al-Muntaqa Min Fatawa Dr. Shalih Fauzan 5/238).</li>
                  </ol>
                </div>

                <div>
                  <h4 className="font-bold text-[#1E4632] mb-3 text-sm">Hak-hak yang harus diselesaikan sebelum waris dibagi:</h4>
                  <ul className="flex flex-col gap-4">
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-xs font-bold shrink-0">1</span>
                      <div>
                        <strong className="text-[#1E4632]">Mu'nat Tajhiz (Perawatan Jenazah):</strong>
                        <p className="text-zinc-500 mt-0.5">Biaya perawatan jenazah hingga penguburan (kain kafan, upah memandikan, dll) diambil dari harta si mayit terlebih dahulu. Berdasarkan sabda Rasulullah SAW: <em>"Dan kafanilah dia dengan dua pakaiannya."</em> (HR. Bukhari 2/656, Muslim 2/866)</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-xs font-bold shrink-0">2</span>
                      <div>
                        <strong className="text-[#1E4632]">Al-Huquq Al-Muta'aliqah Bi Ainit Tarikah (Hak Terikat Barang):</strong>
                        <p className="text-zinc-500 mt-0.5">Misalnya barang gadai dari hutang si mayit. Menurut Imam Syafi'i, Hanafi, dan Malik, hak ini didahulukan bahkan dari biaya perawatan jenazah karena langsung mengikat barangnya.</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-xs font-bold shrink-0">3</span>
                      <div>
                        <strong className="text-[#1E4632]">Ad-Duyun Ghairu Al-Muta'aliqah Bit Tarikah (Hutang Umum):</strong>
                        <p className="text-zinc-500 mt-0.5">Hutang kepada Allah (zakat, kafarah) maupun manusia (pinjaman, gaji pegawai). Sesuai QS. An-Nisa ayat 12: <em>"...sesudah dibayar hutangnya."</em></p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-[#C5A059]/10 text-[#C5A059] text-xs font-bold shrink-0">4</span>
                      <div>
                        <strong className="text-[#1E4632]">Tanfidzul Wasiyyah (Menunaikan Wasiat):</strong>
                        <p className="text-zinc-500 mt-0.5">Menunaikan wasiat non-ahli waris yang sah dan tidak melanggar syariat, maksimal sepertiga (1/3) dari sisa harta bersih.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </AccordionItem>

            {/* Item 2: Ahli Waris */}
            <AccordionItem 
              title={
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-[#C5A059]" />
                  <span>Daftar Ahli Waris & Cara Pewarisan</span>
                </div>
              }
            >
              <div className="prose prose-zinc max-w-none text-zinc-600 text-sm leading-relaxed font-medium flex flex-col gap-5">
                <div>
                  <h4 className="font-bold text-[#1E4632] mb-2">A. Ahli Waris Laki-laki (15 Golongan)</h4>
                  <ol className="list-decimal pl-5 flex flex-col gap-1 text-zinc-500">
                    <li>Anak laki-laki</li>
                    <li>Cucu laki-laki dari anak laki-laki, ke bawah</li>
                    <li>Ayah</li>
                    <li>Kakek (pihak ayah), ke atas</li>
                    <li>Suami</li>
                    <li>Saudara laki-laki sekandung</li>
                    <li>Saudara laki-laki seayah</li>
                    <li>Saudara laki-laki seibu</li>
                    <li>Anak laki-laki dari saudara laki-laki sekandung</li>
                    <li>Anak laki-laki dari saudara laki-laki seayah</li>
                    <li>Paman sekandung (saudara ayah sekandung)</li>
                    <li>Paman seayah (saudara ayah seayah)</li>
                    <li>Anak laki-laki paman sekandung</li>
                    <li>Anak laki-laki paman seayah</li>
                    <li>Pihak pembebas budak (mu'tiq)</li>
                  </ol>
                  <p className="text-xs text-[#C5A059] mt-2 font-semibold">
                    * Jika semua berkumpul, yang mendapat bagian hanya: Anak laki-laki, Ayah, dan Suami.
                  </p>
                </div>

                <div className="border-t border-zinc-100 pt-4">
                  <h4 className="font-bold text-[#1E4632] mb-2">B. Ahli Waris Perempuan (10 Golongan)</h4>
                  <ol className="list-decimal pl-5 flex flex-col gap-1 text-zinc-500">
                    <li>Anak perempuan</li>
                    <li>Cucu perempuan dari anak laki-laki, ke bawah</li>
                    <li>Ibu</li>
                    <li>Nenek (pihak ibu)</li>
                    <li>Nenek (pihak ayah)</li>
                    <li>Saudara perempuan sekandung</li>
                    <li>Saudara perempuan seayah</li>
                    <li>Saudara perempuan seibu</li>
                    <li>Istri</li>
                    <li>Pihak pembebas budak perempuan (mu'tiqah)</li>
                  </ol>
                  <p className="text-xs text-[#C5A059] mt-2 font-semibold">
                    * Jika semua berkumpul (laki-laki & perempuan), yang mendapat bagian hanya: Ayah, Anak laki-laki, Suami/Istri, Ibu, dan Anak perempuan.
                  </p>
                </div>

                <div className="border-t border-zinc-100 pt-4">
                  <h4 className="font-bold text-[#1E4632] mb-3">Cara Pewarisan Ahli Waris:</h4>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <strong className="text-[#1E4632]">1. Fardh Saja (Hanya Porsi Pasti):</strong>
                      <span className="block text-zinc-500 text-xs mt-0.5">Ibu, Saudara seibu (laki/perempuan), Suami, Istri, Nenek (pihak ibu/ayah).</span>
                    </li>
                    <li>
                      <strong className="text-[#1E4632]">2. Ta'shib Saja (Sisa Harta):</strong>
                      <span className="block text-zinc-500 text-xs mt-0.5">Anak laki-laki, Cucu laki-laki dari anak laki-laki, Saudara laki-laki (sekandung/seayah), Keponakan laki-laki, Paman, Sepupu laki-laki, Mu'tiq/Mu'tiqah.</span>
                    </li>
                    <li>
                      <strong className="text-[#1E4632]">3. Fardh atau Ta'shib (Bisa Bergantian/Bersamaan):</strong>
                      <span className="block text-zinc-500 text-xs mt-0.5">Ayah dan Kakek.</span>
                    </li>
                    <li>
                      <strong className="text-[#1E4632]">4. Fardh atau Ta'shib (Tidak Bisa Bersamaan):</strong>
                      <span className="block text-zinc-500 text-xs mt-0.5">Anak perempuan, Cucu perempuan dari anak laki-laki, Saudara perempuan (sekandung/seayah).</span>
                    </li>
                  </ul>
                </div>
              </div>
            </AccordionItem>

            {/* Item 3: Al-Hujub */}
            <AccordionItem 
              title={
                <div className="flex items-center gap-3">
                  <ShieldAlert className="h-5 w-5 text-[#C5A059]" />
                  <span>Hijab / Penghalang Ahli Waris (Al-Hujub)</span>
                </div>
              }
            >
              <div className="prose prose-zinc max-w-none text-zinc-600 text-sm leading-relaxed font-medium flex flex-col gap-4">
                <div>
                  <h4 className="font-bold text-[#1E4632] mb-1">A. Definisi Al-Hujub</h4>
                  <p>
                    Al-hujub bermakna 'penghalang' atau 'penggugur' hak waris seseorang (baik sebagian maupun seluruhnya) karena adanya ahli waris lain yang hubungan kekerabatannya lebih dekat dengan pewaris.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-[#1E4632] mb-2">B. Macam-macam Al-Hujub</h4>
                  <ul className="list-disc pl-5 flex flex-col gap-2">
                    <li><strong className="text-[#1E4632]">Hujub bil Washfi:</strong> Terhalang karena sifat, seperti membunuh pewaris atau murtad (hak waris hilang sepenuhnya).</li>
                    <li><strong className="text-[#1E4632]">Hujub bi Asy-Syakhshi:</strong> Terhalang karena ada orang lain yang lebih berhak. Terbagi atas:
                      <ul className="list-circle pl-5 mt-1 text-zinc-500 flex flex-col gap-1">
                        <li><strong>Hujub Hirman (Total):</strong> Menggugurkan hak waris sepenuhnya (contoh: kakek terhalang oleh ayah).</li>
                        <li><strong>Hujub Nuqshan (Sebagian):</strong> Mengurangi porsi bagian (contoh: bagian istri berkurang dari 1/4 ke 1/8 karena ada anak).</li>
                      </ul>
                    </li>
                  </ul>
                </div>

                <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-4">
                  <strong className="text-amber-950 block mb-1">Ahli Waris yang Bebas dari Hujub Hirman:</strong>
                  <p className="text-amber-900 text-xs">
                    Ada 6 ahli waris utama yang tidak pernah kehilangan hak warisnya secara total: Anak laki-laki, Anak perempuan, Ayah, Ibu, Suami, dan Istri.
                  </p>
                </div>
              </div>
            </AccordionItem>

            {/* Item 4: Ar-radd */}
            <AccordionItem 
              title={
                <div className="flex items-center gap-3">
                  <RotateCcw className="h-5 w-5 text-[#C5A059]" />
                  <span>Kelebihan Harta Waris (Ar-Radd)</span>
                </div>
              }
            >
              <div className="prose prose-zinc max-w-none text-zinc-600 text-sm leading-relaxed font-medium flex flex-col gap-4">
                <p>
                  <strong>Ar-radd</strong> menurut ulama Faraidh adalah berkurangnya pokok masalah dan bertambahnya jumlah bagian ashhabul furudh. Ar-radd merupakan kebalikan dari al-'aul, terjadi ketika sisa harta waris masih ada, tetapi tidak ada pewaris ashabah (penerima sisa).
                </p>

                <h4 className="font-bold text-[#1E4632] mb-1">Syarat Terjadinya Ar-Radd:</h4>
                <ul className="list-disc pl-5 flex flex-col gap-1 text-zinc-500">
                  <li>Adanya ahli waris ashhabul furudh.</li>
                  <li>Tidak ada ahli waris ashabah (penerima sisa).</li>
                  <li>Terdapat sisa harta setelah dibagikan sesuai porsi aslinya.</li>
                </ul>

                <div className="bg-zinc-50 border border-zinc-150 rounded-xl p-4 mt-2">
                  <strong className="text-[#1E4632] block mb-1">Penerima Ar-Radd:</strong>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Semua ashhabul furudh berhak menerima ar-radd (Anak perempuan, Cucu perempuan dari anak laki-laki, Saudara perempuan, Ibu kandung, Nenek, Saudara seibu), <strong>kecuali Suami dan Istri</strong> karena hubungan kekerabatannya terputus akibat kematian.
                  </p>
                </div>
              </div>
            </AccordionItem>

            {/* Item 5: Al-'Aul */}
            <AccordionItem 
              title={
                <div className="flex items-center gap-3">
                  <ArrowUpRight className="h-5 w-5 text-[#C5A059]" />
                  <span>Kekurangan Harta Waris (Al-'Aul)</span>
                </div>
              }
            >
              <div className="prose prose-zinc max-w-none text-zinc-600 text-sm leading-relaxed font-medium flex flex-col gap-4">
                <p>
                  <strong>Al-'Aul</strong> adalah penyelesaian secara proporsional jika jumlah porsi warisan seluruh ahli waris (ashhabul furudh) melebihi total harta yang tersedia (hasil penjumlahan pecahan porsi lebih besar dari 1).
                </p>
                <p>
                  Solusinya adalah memperbesar angka penyebut (sehingga pembagi lebih besar), yang secara adil menurunkan nilai porsi masing-masing ahli waris secara proporsional. Kasus ini pertama kali terjadi dan diputuskan pada masa kekhalifahan <strong className="text-[#1E4632]">Umar bin Khathab r.a.</strong>
                </p>

                <div className="border border-zinc-150 rounded-xl p-5 bg-zinc-50/50">
                  <h4 className="font-bold text-[#1E4632] mb-3 text-xs uppercase tracking-wider">Ilustrasi Kasus Al-'Aul:</h4>
                  <p className="text-xs text-zinc-500 mb-3">
                    Seseorang wafat meninggalkan: Istri, 5 Anak Perempuan, Ayah, dan Ibu.
                  </p>
                  <ul className="flex flex-col gap-1.5 text-xs text-zinc-600 pl-4 list-disc mb-4">
                    <li>Istri mendapat 1/8 bagian</li>
                    <li>5 Anak perempuan mendapat 2/3 bagian</li>
                    <li>Ayah mendapat 1/6 bagian</li>
                    <li>Ibu mendapat 1/6 bagian</li>
                  </ul>
                  <p className="text-xs text-zinc-500">
                    KPK dari penyebut (8, 3, 6, 6) adalah <strong>24</strong>. Porsi masing-masing:
                  </p>
                  <ul className="flex flex-col gap-1 text-xs text-zinc-600 pl-4 list-disc mt-1 mb-4">
                    <li>Istri = 3/24</li>
                    <li>5 Anak perempuan = 16/24</li>
                    <li>Ayah = 4/24</li>
                    <li>Ibu = 4/24</li>
                  </ul>
                  <p className="text-xs text-zinc-700 font-bold mb-3">
                    Total porsi: 3 + 16 + 4 + 4 = 27 bagian (melebihi 24).
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Masalah ini di-'aul-kan dari <strong>24 menjadi 27</strong>. Supaya 80 bagian anak perempuan genap dibagi 5 orang anak perempuan, angka 27 dikalikan 5 kepala anak = <strong>135 bagian</strong>.
                  </p>
                  <div className="bg-[#1E4632] text-white p-3 rounded-lg mt-3 text-[11px] font-bold">
                    Pembagian Akhir (dari 135 bagian):
                    <ul className="mt-1 flex flex-col gap-1 text-[#F7F6F0]/90 font-medium">
                      <li>• Istri = 15 bagian</li>
                      <li>• 5 Anak perempuan = 80 bagian (masing-masing 16 bagian)</li>
                      <li>• Ayah = 20 bagian</li>
                      <li>• Ibu = 20 bagian</li>
                    </ul>
                  </div>
                </div>
              </div>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
