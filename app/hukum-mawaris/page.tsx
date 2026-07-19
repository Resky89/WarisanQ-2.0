'use client';

import React from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { BookOpen, Scale, Landmark } from 'lucide-react';

export default function HukumMawarisPage() {
  const KHIContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <Landmark className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Kompilasi Hukum Islam (KHI)</h3>
      </div>
      <p className="text-zinc-600 text-sm leading-relaxed font-medium">
        Kompilasi Hukum Islam (KHI) di Indonesia mengatur hukum waris nasional bagi umat Islam pada Buku II Bab I-VI. Berikut adalah rincian pasal dasar hukum mawaris di Indonesia:
      </p>

      <Accordion>
        <AccordionItem title="Pasangan Pewaris (Pasal 179 & 180)">
          <div className="flex flex-col gap-4 text-sm font-medium leading-relaxed text-[#1B2921]">
            <div>
              <p className="font-bold text-[#1E4632] mb-1.5">Menurut KHI Pasal 179:</p>
              <ul className="list-disc pl-5 flex flex-col gap-1 text-zinc-600">
                <li>(1) Duda mendapat separuh bagian bila pewaris tidak meninggalkan anak.</li>
                <li>(2) Bila pewaris meninggalkan anak, maka duda mendapat seperempat bagian.</li>
              </ul>
            </div>
            <div className="border-t border-zinc-100 pt-3">
              <p className="font-bold text-[#1E4632] mb-1.5">Menurut KHI Pasal 180:</p>
              <ul className="list-disc pl-5 flex flex-col gap-1 text-zinc-600">
                <li>(1) Janda mendapat seperempat bagian bila pewaris tidak meninggalkan anak.</li>
                <li>(2) Bila pewaris meninggalkan anak, maka janda mendapat sepertiga bagian.</li>
              </ul>
            </div>
          </div>
        </AccordionItem>

        <AccordionItem title="Anak Pewaris (Pasal 176)">
          <div className="flex flex-col gap-2 text-sm font-medium leading-relaxed text-zinc-600">
            <p className="font-bold text-[#1E4632] mb-1">Menurut KHI Pasal 176:</p>
            <ul className="list-disc pl-5 flex flex-col gap-1.5">
              <li>(1) Anak perempuan bila hanya seorang ia mendapat separoh bagian.</li>
              <li>(2) Bila dua orang atau lebih, mereka bersama-sama mendapat dua pertiga bagian.</li>
              <li>(3) Apabila anak perempuan bersama-sama dengan anak laki-laki, maka bagian anak laki-laki adalah dua berbanding satu dengan anak perempuan.</li>
            </ul>
          </div>
        </AccordionItem>

        <AccordionItem title="Orang Tua Pewaris (Pasal 177 & 178)">
          <div className="flex flex-col gap-4 text-sm font-medium leading-relaxed text-[#1B2921]">
            <div>
              <p className="font-bold text-[#1E4632] mb-1.5">Menurut KHI Pasal 177:</p>
              <ul className="list-disc pl-5 flex flex-col gap-1 text-zinc-600">
                <li>(1) Ayah mendapat sepertiga bagian bila pewaris tidak meninggalkan anak.</li>
                <li>(2) Jika ada anak, ayah mendapat seperenam bagian.</li>
              </ul>
            </div>
            <div className="border-t border-zinc-100 pt-3">
              <p className="font-bold text-[#1E4632] mb-1.5">Menurut KHI Pasal 178:</p>
              <ul className="list-disc pl-5 flex flex-col gap-1.5 text-zinc-600">
                <li>(1) Ibu mendapat seperenam bagian bila ada anak atau dua saudara atau lebih.</li>
                <li>(2) Jika tidak ada anak atau dua orang saudara atau lebih, maka ia mendapat sepertiga bagian.</li>
                <li>(3) Ibu mendapat sepertiga bagian dari sisa sesudah diambil oleh janda atau duda bila bersama-sama dengan ayah.</li>
              </ul>
            </div>
          </div>
        </AccordionItem>

        <AccordionItem title="Saudara Kandung Pewaris (Pasal 182)">
          <div className="flex flex-col gap-2 text-sm font-medium leading-relaxed text-zinc-600">
            <p className="font-bold text-[#1E4632] mb-1">Menurut KHI Pasal 182:</p>
            <ul className="list-disc pl-5 flex flex-col gap-1.5">
              <li>(1) Bila seorang meninggal tanpa meninggalkan anak dan ayah, sedang ia mempunyai satu saudara perempuan kandung atau seayah, maka ia mendapat separuh bagian.</li>
              <li>(2) Bila saudara perempuan tersebut bersama-sama dengan saudara perempuan kandung atau seayah dua orang atau lebih, maka mereka bersama-sama mendapat dua pertiga bagian.</li>
              <li>(3) Bila saudara perempuan tersebut bersama-sama dengan saudara laki-laki kandung atau seayah, maka bagian saudara laki-laki dua berbanding satu dengan saudara perempuan.</li>
            </ul>
          </div>
        </AccordionItem>

        <AccordionItem title="Ahli Waris Pengganti & Penggolongan (Pasal 185 & 174)">
          <div className="flex flex-col gap-4 text-sm font-medium leading-relaxed text-[#1B2921]">
            <div>
              <p className="font-bold text-[#1E4632] mb-1.5">Menurut KHI Pasal 185:</p>
              <ul className="list-disc pl-5 flex flex-col gap-1 text-zinc-600">
                <li>(1) Ahli waris yang meninggal lebih dahulu dari pada si pewaris dapat digantikan oleh anaknya, kecuali mereka yang tersebut dalam Pasal 173.</li>
                <li>(2) Bagian ahli waris pengganti tidak boleh melebihi dari bagian ahli waris yang sederajat dengan yang diganti.</li>
              </ul>
            </div>
            <div className="border-t border-zinc-100 pt-3">
              <p className="font-bold text-[#1E4632] mb-1.5">Menurut KHI Pasal 174:</p>
              <ul className="list-disc pl-5 flex flex-col gap-2 text-zinc-600">
                <li>(1) Kelompok-kelompok ahli waris terdiri dari:</li>
                <ul className="list-none pl-4 flex flex-col gap-1">
                  <li>a. Hubungan darah:
                    <ul className="list-disc pl-5 mt-1 text-zinc-500">
                      <li>Golongan laki-laki: ayah, anak laki-laki, saudara laki-laki, paman, dan kakek.</li>
                      <li>Golongan perempuan: ibu, anak perempuan, saudara perempuan, dan nenek.</li>
                    </ul>
                  </li>
                  <li className="mt-1">b. Hubungan perkawinan: duda atau janda.</li>
                </ul>
                <li>(2) Apabila semua ahli waris ada, maka yang berhak mendapat warisan hanya: anak, ayah, ibu, janda/duda.</li>
              </ul>
            </div>
          </div>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const DalilContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <BookOpen className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Dalil Al-Qur'an Al-Karim</h3>
      </div>
      <p className="text-zinc-600 text-sm leading-relaxed font-medium">
        Aturan pembagian warisan dalam Islam bersifat *Tauqifi* (telah ditetapkan secara pasti oleh Allah SWT dalam ayat-ayat Al-Qur'an). Berikut adalah dalil-dalil lengkap dari Al-Qur'an:
      </p>

      <Accordion>
        <AccordionItem title="Q.S. An-Nisa Ayat 7 - Hak Waris Laki-laki & Perempuan">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right">
              <span className="text-2xl font-serif text-[#1E4632] leading-loose block font-medium">
                لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ مِمَّا قَلَّ مِنْهُ أَوْ كَثُرَ ۚ نَصِيبًا مَّفْرُوضًا
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Bagi laki-laki ada hak bagian dari harta peninggalan kedua orang tua dan kerabatnya dan bagi perempuan ada hak bagian (pula) dari harta peninggalan kedua orang tua dan kerabatnya, baik sedikit maupun banyak, menurut bagian yang telah ditetapkan."
            </p>
          </div>
        </AccordionItem>

        <AccordionItem title="Q.S. An-Nisa Ayat 8 - Kehadiran Kerabat Lain">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right">
              <span className="text-2xl font-serif text-[#1E4632] leading-loose block font-medium">
                وَإِذَا حَضَرَ الْقِسْمَةَ أُولُو الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينُ فَارْزُقُوهُم مِّنْهُ وَقُولُوا لَهُمْ قَوْلًا مَّعْرُوفًا
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Apabila (saat) pembagian itu hadir beberapa kerabat, anak-anak yatim, dan orang-orang miskin, berilah mereka sebagian dari harta itu dan ucapkanlah kepada mereka perkataan yang baik."
            </p>
          </div>
        </AccordionItem>

        <AccordionItem title="Q.S. An-Nisa Ayat 11 - Bagian Anak & Orang Tua">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right">
              <span className="text-xl font-serif text-[#1E4632] leading-loose block font-medium">
                يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ ۚ فَإِن كُنَّ نِسَاءً فَوْقَ اثْنَتَيْنِ فَلَهُنَّ ثُلُثَا مَا تَرَكَ ۖ وَإِن كَانَتْ وَاحِدَةً فَلَهَا النِّصْفُ ۚ وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ مِمَّا تَرَكَ إِن كَانَ لَهُ وَلَدٌ ۚ فَإِن لَّمْ يَكُن لَّهُ وَلَدٌ وَوَرِثَهُ أَبَوَاهُ فَلِأُمِّهِ الثُّلُثُ ۚ فَإِن كَانَ لَهُ إِخْوَةٌ فَلِأُمِّهِ السُّدُسُ ۚ مِن بَعْدِ وَصِيَّةٍ يُوصِي بِهَا أَوْ دَيْنٍ ۗ آبَاؤُكُمْ وَأَبْنَاؤُكُمْ لَا تَدْرُونَ أَيُّهُمْ أَقْرَبُ لَكُمْ نَفْعًا ۚ فَرِيضَةً مِّنَ اللَّهِ ۗ إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Allah mensyariatkan (mewajibkan) kepadamu tentang (pembagian warisan untuk) anak-anakmu, (yaitu) bagian seorang anak laki-laki sama dengan bagian dua orang anak perempuan. Jika anak itu semuanya perempuan yang jumlahnya lebih dari dua, bagian mereka dua pertiga dari harta yang ditinggalkan. Jika dia (anak perempuan) itu seorang saja, dia memperoleh setengah (harta yang ditinggalkan). Untuk kedua orang tua, bagian masing-masing seperenam dari harta yang ditinggalkan, jika dia (yang meninggal) mempunyai anak. Jika dia (yang meninggal) tidak mempunyai anak dan dia diwarisi oleh kedua orang tuanya (saja), ibunya mendapat sepertiga. Jika dia (yang meninggal) mempunyai beberapa saudara, ibunya mendapat seperenam. (Warisan tersebut dibagi) setelah (dipenuhi) wasiat yang dibuatnya atau (dan dilunasi) utangnya. (Tentang) orang tuamu dan anak-anakmu, kamu tidak mengetahui siapa di antara mereka yang lebih banyak manfaatnya bagimu. Ini adalah ketetapan Allah. Sesungguhnya Allah adalah Maha Mengetahui lagi Maha bijaksana."
            </p>
          </div>
        </AccordionItem>

        <AccordionItem title="Q.S. An-Nisa Ayat 12 - Bagian Pasangan & Saudara Seibu">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right">
              <span className="text-xl font-serif text-[#1E4632] leading-loose block font-medium">
                وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ إِن لَّمْ يَكُن لَّهُنَّ وَلَدٌ ۚ فَإِن كَانَ لَهُنَّ وَلَدٌ فَلَكُمُ الرُّبُعُ مِمَّا تَرَكْنَ ۚ مِن بَعْدِ وَصِيَّةٍ يُوصِينَ بِهَا أَوْ دَيْنٍ ۚ وَلَهُنَّ الرُّبُعُ مِمَّا تَرَكْتُمْ إِن لَّمْ يَكُن لَّكُمْ وَلَدٌ ۚ فَإِن كَانَ لَكُمْ وَلَدٌ فَلَهُنَّ الثُّمُنُ مِمَّا تَرَكْتُمْ ۚ مِن بَعْدِ وَصِيَّةٍ تُوصُونَ بِهَا أَوْ دَيْنٍ ۗ وَإِن كَانَ رَجُلٌ يُورَثُ كَلَالَةً أَوِ امْرَأَةٌ وَلَهُ أَخٌ أَوْ أُخْتٌ فَلِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ ۚ فَإِن كَانُوا أَكْثَرَ مِن ذَٰلِكَ فَهُمْ شُرَكَاءُ فِي الثُّلُثِ ۚ مِن بَعْدِ وَصِيَّةٍ يُوصَىٰ بِهَا أَوْ دَيْنٍ غَيْرَ مُضَارٍّ ۚ وَصِيَّةً مِّنَ اللَّهِ ۗ وَاللَّهُ عَلِيمٌ حَلِيمٌ
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Bagimu (para suami) seperdua dari harta yang ditinggalkan oleh istri-istrimu, jika mereka tidak mempunyai anak. Jika mereka (istri-istrimu) itu mempunyai anak, kamu mendapat seperempat dari harta yang ditinggalkannya setelah (dipenuhi) wasiat yang mereka buat atau (dan setelah dibayar) utangnya. Bagi mereka (para istri) seperempat harta yang kamu tinggalkan jika kamu tidak mempunyai anak. Jika kamu mempunyai anak, bagi mereka (para istri) seperdelapan dari harta yang kamu tinggalkan (setelah dipenuhi) wasiat yang kamu buat atau (dan setelah dibayar) utang-utangmu. Jika seseorang, baik laki-laki maupun perempuan, meninggal dunia tanpa meninggalkan ayah dan anak, tetapi mempunyai seorang saudara laki-laki (seibu) atau seorang saudara perempuan (seibu), bagi masing-masing dari kedua jenis saudara itu seperenam harta. Akan tetapi, jika mereka (saudara-saudara seibu itu) lebih dari seorang, mereka bersama-sama dalam bagian yang sepertiga itu, setelah (dipenuhi wasiat) yang dibuatnya atau (dan setelah dibayar) utangnya dengan tidak menyusahkan (ahli waris). Demikianlah ketentuan Allah. Allah Maha Mengetahui lagi Maha Penyantun."
            </p>
          </div>
        </AccordionItem>

        <AccordionItem title="Q.S. An-Nisa Ayat 176 - Kalalah (Saudara)">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right">
              <span className="text-xl font-serif text-[#1E4632] leading-loose block font-medium">
                يَسْتَفْتُونَكَ قُلِ اللَّهُ يُفْتِيكُمْ فِي الْكَلَالَةِ ۚ إِنِ امْرُؤٌ هَلَكَ لَيْسَ لَهُ وَلَدٌ وَلَهُ أُخْتٌ فَلَهَا نِصْفُ مَا تَرَكَ ۚ وَهُوَ يَرِثُهَا إِن لَّمْ يَكُن لَّهَا وَلَدٌ ۚ فَإِن كَانَتَا اثْنَتَيْنِ فَلَهُمَا الثُّلُثَانِ مِمَّا تَرَكَ ۚ وَإِن كَانُوا إِخْوَةً رِّجَالًا وَنِسَاءً فَلِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ ۗ يُبَيِّنُ اللَّهُ لَكُمْ أَن تَضِلُّوا ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Mereka meminta fatwa kepadamu (tentang kalālah). Katakanlah, \"Allah memberi fatwa kepadamu tentang kalālah, (yaitu) jika seseorang meninggal dan dia tidak mempunyai anak, tetapi mempunyai seorang saudara perempuan, bagiannya (saudara perempuannya itu) seperdua dari harta yang ditinggalkannya. Adapun saudara laki-lakinya mewarisi (seluruh harta saudara perempuan) jika dia tidak mempunyai anak. Akan tetapi, jika saudara perempuan itu dua orang, bagi keduanya dua pertiga dari harta yang ditinggalkan. Jika mereka (ahli waris itu terdiri atas) beberapa saudara laki-laki dan perempuan, bagian seorang saudara laki-laki sama dengan bagian dua orang saudara perempuan. Allah menerangkan (hukum ini) kepadamu agar kamu tidak tersesat. Allah Maha Mengetahui segala sesuatu.\""
            </p>
          </div>
        </AccordionItem>

        <AccordionItem title="Q.S. Al-Ahzab Ayat 6 - Hubungan Darah Utama">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right">
              <span className="text-xl font-serif text-[#1E4632] leading-loose block font-medium">
                النَّبِيُّ أَوْلَىٰ بِالْمُؤْمِنِينَ مِنْ أَنفُسِهِمْ ۖ وَأَزْوَاجُهُ أُمَّهَاتُهُمْ ۗ وَأُولُو الْأَرْحَامِ بَعْضُهُمْ أَوْلَىٰ بِبَعْضٍ فِي كِتَابِ اللَّهِ مِنَ الْمُؤْمِنِينَ وَالْمُهَاجِرِينَ إِلَّا أَن تَفْعَلُوا إِلَىٰ أَوْلِيَائِكُم مَّعْرُوفًا ۚ كَانَ ذَٰلِكَ فِي الْكِتَابِ مَسْطُورًا
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Nabi itu lebih utama bagi orang-orang mukmin dibandingkan diri mereka sendiri dan istri-istrinya adalah ibu-ibu mereka. Orang-orang yang mempunyai hubungan darah satu sama lain lebih berhak (saling mewarisi) di dalam Kitab Allah daripada orang-orang mukmin dan orang-orang Muhajirin, kecuali kalau kamu hendak berbuat baik kepada saudara-saudaramu (seagama). Demikian itu telah tertulis dalam Kitab (Allah)."
            </p>
          </div>
        </AccordionItem>

        <AccordionItem title="Q.S. Al-Anfal Ayat 75 - Hak Kerabat Sah">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right">
              <span className="text-xl font-serif text-[#1E4632] leading-loose block font-medium">
                وَالَّذِينَ آمَنُوا مِن بَعْدُ وَهَاجَرُوا وَجَاهَدُوا مَعَكُمْ فَأُولَٰئِكَ مِنكُمْ ۚ وَأُولُو الْأَرْحَامِ بَعْضُهُمْ أَوْلَىٰ بِبَعْضٍ فِي كِتَابِ اللَّهِ ۗ إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ
              </span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Orang-orang yang beriman setelah itu, berhijrah, dan berjihad bersamamu, maka mereka itu termasuk (golongan) kamu. Orang-orang yang mempunyai hubungan kerabat itu sebagiannya lebih berhak bagi sebagian yang lain menurut Kitab Allah. Sesungguhnya Allah Maha Mengetahui segala sesuatu."
            </p>
          </div>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const HaditsContent = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-2">
        <Scale className="h-5 w-5 text-[#C5A059]" />
        <h3 className="text-xl font-bold text-[#1E4632]">Hadits Rasulullah SAW</h3>
      </div>
      <p className="text-zinc-600 text-sm leading-relaxed font-medium">
        Hadits Rasulullah SAW memperjelas hukum pembagian waris dan memotivasi umat Islam untuk mempelajari ilmu Faraidh. Berikut rujukan hadits kewarisan:
      </p>

      <Accordion>
        <AccordionItem title="Hadits Bukhari No. 6235 - Pembagian Kepada Ahli Waris Terdekat">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right flex flex-col gap-2">
              <span className="text-2xl font-serif text-[#1E4632] leading-loose block font-medium">
                حَدَّثَنَا مُوسَى بْنُ إِسْمَاعِيلَ حَدَّثَنَا وُهَيْبٌ حَدَّثَنَا ابْنُ طَاوُسٍ عَنْ أَبِيهِ عَنْ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا
عَنْ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ أَلْحِقُوا الْفَرَائِضَ بِأَهْلِهَا فَمَا بَقِيَ فَهُوَ لِأَوْلَى رَجُلٍ ذَكَرٍ
              </span>
            </div>
            <div className="text-left text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Telah menceritakan kepada kami Musa bin Isma'il telah menceritakan kepada kami Wuhaib telah menceritakan kepada kami Ibnu Thawus dari ayahnya dari Ibnu 'Abbas radliallahu 'anhuma, dari Nabi shallallahu 'alaihi wasallam bersabda: 'Berikanlah bagian fara`idh (warisan yang telah ditetapkan) kepada yang berhak, maka bagian yang tersisa bagi pewaris lelaki yang paling dekat (nasabnya).'"
            </div>
          </div>
        </AccordionItem>

        <AccordionItem title="Hadits Bukhari No. 6245 - Bagian Anak Perempuan & Saudara Perempuan">
          <div className="flex flex-col gap-4">
            <div className="p-6 bg-zinc-50 border border-zinc-100 rounded-2xl text-right flex flex-col gap-2">
              <span className="text-2xl font-serif text-[#1E4632] leading-loose block font-medium">
                حَدَّثَنَا عَمْرُو بْنُ عَبَّاسٍ حَدَّثَنَا عَبْدُ الرَّحْمَنِ حَدَّثَنَا سُفْيَانُ عَنْ أَبِي قَيْسٍ عَنْ هُزَيْلٍ قَالَ قَالَ عَبْدُ اللَّهِ
لَأَقْضِيَنَّ فِيهَا بِقَضَاءِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ أَوْ قَالَ قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ للْابْنَةِ النِّصْفُ وَلِابْنَةِ الِابْنِ السُّدُسُ وَمَا بَقِيَ فَلِلْأُخْتِ
              </span>
            </div>
            <div className="text-left text-sm text-zinc-600 leading-relaxed font-semibold mt-2">
              <strong>Artinya:</strong> "Telah menceritakan kepada kami Amru bin 'Abbas telah menceritakan kepada kami Abdurrahman telah menceritakan kepada kami Sufyan dari Abu Qais dari Huzail mengatakan, Abdullah mengatakan; 'Sungguh aku putuskan perkara ini dengan keputusan Nabi shallallahu 'alaihi wasallam,' atau ia mengatakan; Nabi shallallahu 'alaihi wasallam bersabda: 'Anak perempuan mendapat separoh dan cucu perempuan dari anak laki-laki mendapat seperenam dan sisanya untuk saudara perempuan.'"
            </div>
          </div>
        </AccordionItem>
      </Accordion>
    </div>
  );

  const tabs = [
    { id: 'dalil', label: 'Dalil Al-Qur\'an', content: DalilContent },
    { id: 'hadits', label: 'Hadits Nabi', content: HaditsContent },
    { id: 'khi', label: 'KHI (Hukum Indonesia)', content: KHIContent },
  ];

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto pt-28 pb-12 px-6">
      <div className="flex flex-col gap-3 mb-10 text-center md:text-left">
        <span className="text-[#C5A059] text-sm font-extrabold uppercase tracking-wider">
          Sumber Rujukan
        </span>
        <h1 className="text-4xl font-extrabold text-[#1E4632] tracking-tight">
          Dasar Hukum Mawaris
        </h1>
        <p className="text-zinc-500 text-base font-medium max-w-2xl">
          Dasar hukum pembagian waris syariah yang dirangkum dari nash-nash agama Islam serta kodifikasi hukum yang berlaku di Indonesia.
        </p>
      </div>

      {/* Paragraf GEO-Optimized (134 Kata) */}
      <div className="bg-white border border-[#1E4632]/10 rounded-3xl p-6 md:p-8 mb-8 text-zinc-700 text-sm leading-relaxed shadow-sm font-medium">
        <p className="mb-2">
          <strong className="text-[#1E4632]">Hukum mawaris</strong> atau ilmu faraidh merujuk pada ketentuan syariat Islam yang mengatur pembagian harta peninggalan (tirkah) seorang Muslim setelah wafat kepada ahli waris yang berhak. Di Indonesia, dasar hukum waris Islam diatur melalui kodifikasi hukum nasional dalam Kompilasi Hukum Islam (KHI) berdasarkan Instruksi Presiden (Inpres) Nomor 1 Tahun 1991. Tujuan utama dari hukum kewarisan ini adalah menegakkan keadilan, mencegah sengketa keluarga, serta menjamin hak-hak seluruh ahli waris baik laki-laki maupun perempuan secara proporsional sesuai ketentuan Al-Qur'an dan Sunnah. Nash Al-Qur'an secara terperinci (tauqifi) menetapkan porsi mutlak (dzawil furud) seperti setengah, seperempat, sepertiga, dua pertiga, seperenam, dan seperdelapan. Sinergi antara Fiqh Mazhab Syafi'i sebagai fondasi hukum Islam tradisional dan KHI sebagai regulasi positif di Indonesia menjadi landasan utama operasional aplikasi kalkulator ahli waris <strong className="text-[#1E4632]">WarisanQ</strong> untuk menghasilkan perhitungan yang sah, akurat, dan dapat dipertanggungjawabkan secara syar'i.
        </p>
        <div className="text-[10px] text-[#C5A059] mt-3 font-bold uppercase tracking-wider">
          Penulis: WarisanQ Team • Terakhir Diperbarui: 19 Juli 2026
        </div>
      </div>

      <Tabs tabs={tabs} defaultTabId="dalil" />
    </div>
  );
}
