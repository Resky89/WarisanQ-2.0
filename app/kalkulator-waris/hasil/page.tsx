'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { RotateCcw, AlertCircle, Info, Calendar, Download, Printer } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HeirsFlowDiagram } from '@/components/diagram/HeirsFlowDiagram';
import type { HasilPerhitungan, AhliWarisData } from '@/app/lib/faraidh/types';

export default function HasilKalkulatorPage() {
  const router = useRouter();
  const [result, setResult] = useState<HasilPerhitungan | null>(null);
  const [inputWaris, setInputWaris] = useState<AhliWarisData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from sessionStorage
    const storedResult = sessionStorage.getItem('warisanq_result');
    const storedInput = sessionStorage.getItem('warisanq_input_ahli_waris');

    if (storedResult && storedInput) {
      setResult(JSON.parse(storedResult));
      setInputWaris(JSON.parse(storedInput));
    }
    setLoading(false);
  }, []);

  const handleReset = () => {
    sessionStorage.removeItem('warisanq_result');
    sessionStorage.removeItem('warisanq_input_ahli_waris');
    router.push('/kalkulator-waris');
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="flex-1 w-full min-h-[60vh] flex items-center justify-center bg-[#FAF9F6] text-[#212529]">
        <div className="text-zinc-500 font-semibold">Memuat Hasil Perhitungan...</div>
      </div>
    );
  }

  if (!result || !inputWaris) {
    return (
      <div className="flex-1 w-full max-w-xl mx-auto py-16 px-6 text-center flex flex-col items-center gap-6 bg-[#FAF9F6]">
        <div className="p-4 bg-red-50 text-red-500 rounded-full">
          <AlertCircle className="h-12 w-12" />
        </div>
        <h2 className="text-2xl font-bold text-[#212529]">Data Hasil Tidak Ditemukan</h2>
        <p className="text-zinc-500 text-sm font-medium">
          Silakan isi kembali data harta dan keluarga Anda pada form kalkulator waris terlebih dahulu.
        </p>
        <Link href="/kalkulator-waris">
          <Button variant="primary" size="lg">
            Kembali ke Kalkulator
          </Button>
        </Link>
      </div>
    );
  }

  const { harta, distribusi, ringkasan } = result;

  return (
    <div className="flex-1 w-full bg-[#FAF9F6] py-12 px-6 print:py-0 print:bg-white">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#212529]/10 pb-6 print:border-none">
          <div className="flex flex-col gap-2">
            <span className="text-[#66E13A] text-sm font-extrabold uppercase tracking-wider print:hidden">
              Kalkulasi Selesai
            </span>
            <h1 className="text-3xl font-extrabold text-[#212529] tracking-tight">
              Hasil Pembagian Faraidh
            </h1>
            <div className="flex items-center gap-2 text-xs text-zinc-400 font-semibold mt-1">
              <Calendar className="h-4 w-4 shrink-0 text-[#66E13A]" />
              <span>Dihitung berdasarkan Fiqh Mazhab Syafi'i</span>
            </div>
          </div>

          {/* Quick Actions (Print/Redo) */}
          <div className="flex items-center gap-3 print:hidden">
            <Button variant="outline" size="sm" className="flex items-center gap-1.5" onClick={handlePrint}>
              <Printer className="h-4 w-4" />
              Cetak Hasil
            </Button>
            <Button variant="secondary" size="sm" className="flex items-center gap-1.5" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
              Hitung Ulang
            </Button>
          </div>
        </div>

        {/* 1. Harta Bersih Box */}
        <div className="bg-[#212529] text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="flex flex-col gap-2">
            <span className="text-[#66E13A] text-xs font-extrabold uppercase tracking-widest">
              HARTA SIAP DIBAGI (AL-IRST)
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#66E13A]">
              Rp {harta.hartaBersih.toLocaleString('id-ID')}
            </h2>
            <p className="text-zinc-400 text-xs font-semibold">
              Nilai bersih setelah pelunasan Hutang (Rp {harta.hutang.toLocaleString('id-ID')}), Pengurusan Jenazah (Rp {harta.biayaPemakaman.toLocaleString('id-ID')}), dan Wasiat (Rp {harta.wasiat.toLocaleString('id-ID')}).
            </p>
          </div>
        </div>

        {/* 2. Hasil Tabel Pembagian */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold text-[#212529]">Daftar Pembagian Ahli Waris</h3>
          <div className="border border-[#212529]/10 rounded-2xl overflow-hidden bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-100 text-[#212529]/70 font-semibold">
                    <th className="py-4 px-6">Ahli Waris</th>
                    <th className="py-4 px-4 text-center">Porsi Bagian</th>
                    <th className="py-4 px-4 text-center">Jumlah Orang</th>
                    <th className="py-4 px-4 text-right">Total Bagian Kelompok</th>
                    <th className="py-4 px-6 text-right">Bagian Per Orang</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {distribusi.penerima.map((waris, idx) => {
                    const hasPortion = (waris.totalBagian ?? 0) > 0;
                    return (
                      <tr
                        key={idx}
                        className={`transition-colors font-medium ${
                          hasPortion ? 'bg-[#66E13A]/5 hover:bg-[#66E13A]/10 text-[#212529]' : 'text-zinc-400'
                        }`}
                      >
                        <td className="py-4 px-6">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-bold text-[#212529]">{waris.nama}</span>
                            <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
                              {waris.jenis}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-center font-bold text-[#212529]">
                          {waris.stringPecahan || '-'}
                        </td>
                        <td className="py-4 px-4 text-center">{waris.jumlahOrang}</td>
                        <td className="py-4 px-4 text-right font-bold">
                          {waris.totalBagianTerformat}
                        </td>
                        <td className="py-4 px-6 text-right font-black text-[#66E13A]">
                          {waris.bagianPerOrangTerformat}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 3. Kasus Khusus Alert (Aul / Radd) */}
        {distribusi.kasusKhusus && (
          <div className="border border-[#66E13A]/20 bg-[#66E13A]/5 rounded-2xl p-5 flex gap-4 text-sm leading-relaxed text-[#212529] font-medium shadow-sm">
            <Info className="h-5 w-5 text-[#66E13A] shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <h4 className="font-bold text-base capitalize">
                Terjadi Kasus Khusus: {distribusi.kasusKhusus}
              </h4>
              {distribusi.kasusKhusus === 'aul' ? (
                <p>
                  Total bagian ahli waris melebihi harta peninggalan kotor (nilai porsi pecahan &gt; 1). Pembagian disesuaikan menggunakan metode **Aul**, di mana pembilang porsi disatukan dan disesuaikan secara proporsional agar semua ahli waris mendapatkan haknya secara adil tanpa ada yang terhalangi penuh.
                </p>
              ) : (
                <p>
                  Sisa harta waris masih tersedia karena tidak ada ahli waris asabah (penerima sisa). Sisa tersebut disesuaikan menggunakan metode **Radd**, yaitu mengembalikan sisa harta proporsional kepada ahli waris yang berhak selain suami dan istri (sesuai syariat Syafi'iyah).
                </p>
              )}
            </div>
          </div>
        )}

        {/* 4. Interactive React Flow Diagram */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-bold text-[#212529]">Visualisasi Silsilah Ahli Waris</h3>
            <p className="text-xs text-zinc-500 font-medium">
              Gunakan mouse atau gesture cubit untuk melakukan Zoom / Pan. Anda dapat menyeret (drag) node ahli waris untuk merapikan layout silsilah.
            </p>
          </div>
          <HeirsFlowDiagram ahliWarisInput={inputWaris} penerimaList={distribusi.penerima} />
        </div>

        {/* Bottom Navigation */}
        <div className="flex justify-center mt-6 mb-12 print:hidden">
          <Button variant="primary" size="lg" className="flex items-center gap-2" onClick={handleReset}>
            <RotateCcw className="h-5 w-5" />
            Hitung Kembali
          </Button>
        </div>

      </div>
    </div>
  );
}
