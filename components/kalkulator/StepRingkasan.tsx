'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { AlertCircle } from 'lucide-react';
import type { HartaData, AhliWarisData } from '@/app/lib/faraidh/types';
import type { Gender } from '@/hooks/useKalkulatorWaris';

interface StepRingkasanProps {
  gender: Gender | null;
  married: boolean | null;
  harta: Required<HartaData>;
  ahliWaris: AhliWarisData;
  hartaBersih: number;
  onBack: () => void;
  onSubmit: () => Promise<void>;
}

export const StepRingkasan: React.FC<StepRingkasanProps> = ({
  gender,
  married,
  harta,
  ahliWaris,
  hartaBersih,
  onBack,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Filter list of heirs entered by user
  const getHeirSummaryList = () => {
    const list: { label: string; count: number }[] = [];

    // Spouse
    if (married) {
      if (gender === 'laki-laki' && ahliWaris.istri) {
        list.push({ label: 'Istri', count: ahliWaris.istri });
      } else if (gender === 'perempuan' && ahliWaris.suami) {
        list.push({ label: 'Suami', count: ahliWaris.suami });
      }
    }

    // Direct heirs
    if (ahliWaris.anakLaki) list.push({ label: 'Anak Laki-laki', count: ahliWaris.anakLaki });
    if (ahliWaris.anakPerempuan) list.push({ label: 'Anak Perempuan', count: ahliWaris.anakPerempuan });
    if (ahliWaris.cucuLakiDariAnakLaki) {
      list.push({ label: 'Cucu Laki-laki d/ Anak Laki', count: ahliWaris.cucuLakiDariAnakLaki });
    }
    if (ahliWaris.cucuPerempuanDariAnakLaki) {
      list.push({ label: 'Cucu Perempuan d/ Anak Laki', count: ahliWaris.cucuPerempuanDariAnakLaki });
    }

    // Parents
    if (ahliWaris.ayah) list.push({ label: 'Ayah Kandung', count: 1 });
    if (ahliWaris.ibu) list.push({ label: 'Ibu Kandung', count: 1 });
    if (ahliWaris.kakekDariAyah) list.push({ label: 'Kakek (Ayah d/ Ayah)', count: 1 });
    if (ahliWaris.nenekDariIbu) list.push({ label: 'Nenek dari Ibu', count: 1 });
    if (ahliWaris.nenekDariAyah) list.push({ label: 'Nenek dari Ayah', count: 1 });

    // Siblings
    if (ahliWaris.saudaraLakiKandung) {
      list.push({ label: 'Saudara Laki-laki Kandung', count: ahliWaris.saudaraLakiKandung });
    }
    if (ahliWaris.saudaraPerempuanKandung) {
      list.push({ label: 'Saudara Perempuan Kandung', count: ahliWaris.saudaraPerempuanKandung });
    }
    if (ahliWaris.saudaraLakiSeAyah) {
      list.push({ label: 'Saudara Laki-laki Se-Ayah', count: ahliWaris.saudaraLakiSeAyah });
    }
    if (ahliWaris.saudaraPerempuanSeAyah) {
      list.push({ label: 'Saudara Perempuan Se-Ayah', count: ahliWaris.saudaraPerempuanSeAyah });
    }
    if (ahliWaris.saudaraLakiSeIbu) {
      list.push({ label: 'Saudara Laki-laki Se-Ibu', count: ahliWaris.saudaraLakiSeIbu });
    }
    if (ahliWaris.saudaraPerempuanSeIbu) {
      list.push({ label: 'Saudara Perempuan Se-Ibu', count: ahliWaris.saudaraPerempuanSeIbu });
    }

    // Extended heirs (keponakan, paman, sepupu)
    if (ahliWaris.anakLakiSaudaraKandung) {
      list.push({ label: 'Keponakan Laki-laki Kandung', count: ahliWaris.anakLakiSaudaraKandung });
    }
    if (ahliWaris.anakLakiSaudaraSeAyah) {
      list.push({ label: 'Keponakan Laki-laki Se-Ayah', count: ahliWaris.anakLakiSaudaraSeAyah });
    }
    if (ahliWaris.pamanKandungAyah) {
      list.push({ label: 'Paman Kandung Ayah', count: ahliWaris.pamanKandungAyah });
    }
    if (ahliWaris.pamanSeAyah) {
      list.push({ label: 'Paman Se-Ayah', count: ahliWaris.pamanSeAyah });
    }
    if (ahliWaris.anakLakiPamanKandung) {
      list.push({ label: 'Sepupu Laki-laki Kandung', count: ahliWaris.anakLakiPamanKandung });
    }
    if (ahliWaris.anakLakiPamanSeAyah) {
      list.push({ label: 'Sepupu Laki-laki Se-Ayah', count: ahliWaris.anakLakiPamanSeAyah });
    }

    return list;
  };

  const registeredHeirs = getHeirSummaryList();

  const handleCalculate = async () => {
    setLoading(true);
    setSubmitError(null);
    try {
      await onSubmit();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Gagal mengirim data perhitungan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-4 border-b border-[#1E4632]/10">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1E4632]">
          Ringkasan Data Waris
        </h2>
        <p className="text-[#1B2921]/55 text-xs sm:text-sm">
          Tinjau kembali seluruh informasi sebelum melakukan perhitungan
        </p>
      </div>

      {/* Architectural 2-column summary without nested cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#1E4632]/10 gap-6 lg:gap-0 items-stretch">
        {/* Left: Pewaris + Harta Breakdown */}
        <div className="lg:col-span-6 lg:pr-7 flex flex-col gap-4">
          <div className="flex items-center justify-between text-sm pb-3 border-b border-[#1E4632]/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4632]/60">
              Pewaris
            </span>
            <span className="font-semibold text-[#1E4632] capitalize">
              {gender} · {married ? 'Menikah' : 'Belum Menikah'}
            </span>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4632]/60 mb-0.5">
              Harta &amp; Potongan
            </span>
            <div className="divide-y divide-[#1E4632]/8">
              <div className="py-1.5 flex justify-between">
                <span className="text-[#1B2921]/65">Total Harta Kotor</span>
                <span className="font-mono font-semibold text-[#1E4632] tabular-nums">
                  Rp {harta.totalHarta.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="py-1.5 flex justify-between">
                <span className="text-[#1B2921]/65">Hutang</span>
                <span className="font-mono font-medium text-red-600 tabular-nums">
                  - Rp {harta.hutang.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="py-1.5 flex justify-between">
                <span className="text-[#1B2921]/65">Pengurusan Jenazah</span>
                <span className="font-mono font-medium text-red-600 tabular-nums">
                  - Rp {harta.biayaPemakaman.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="py-1.5 flex justify-between">
                <span className="text-[#1B2921]/65">Wasiat</span>
                <span className="font-mono font-medium text-red-600 tabular-nums">
                  - Rp {harta.wasiat.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
            <div className="pt-2.5 mt-1 border-t border-[#1E4632]/15 flex justify-between items-baseline">
              <span className="font-bold text-[#1E4632]">Harta Bersih (Al-Irst)</span>
              <span className="font-mono text-lg font-bold text-[#8B6914] tabular-nums">
                Rp {hartaBersih.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Daftar Ahli Waris (Clean Ruled List) */}
        <div className="lg:col-span-6 lg:pl-7 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1E4632]/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4632]/60">
              Daftar Ahli Waris
            </span>
            <span className="font-mono text-xs text-[#1E4632]/55">
              {registeredHeirs.length} kategori
            </span>
          </div>
          {registeredHeirs.length === 0 ? (
            <p className="text-[#1B2921]/55 text-sm leading-relaxed py-6">
              Tidak ada ahli waris keluarga sedarah yang terdaftar. Harta akan dialokasikan ke Baitul Mal (jika tidak ada kerabat jauh).
            </p>
          ) : (
            <div className="divide-y divide-[#1E4632]/8 lg:max-h-[215px] lg:overflow-y-auto pr-1">
              {registeredHeirs.map((heir, idx) => (
                <div
                  key={idx}
                  className="py-2 flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-[#1B2921]">{heir.label}</span>
                  <span className="font-mono text-xs font-semibold text-[#8B6914] tabular-nums">
                    {heir.count} orang
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {submitError && (
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-600 font-semibold">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-[#1E4632]/10 flex items-center justify-between gap-3">
        <Button variant="outline" size="md" className="min-w-[120px]" onClick={onBack} disabled={loading}>
          Kembali
        </Button>
        <Button
          variant="primary"
          size="md"
          className="flex-1 sm:flex-none sm:min-w-[240px]"
          onClick={handleCalculate}
          disabled={loading}
        >
          {loading ? 'Memproses Kalkulasi...' : 'Hitung Pembagian Warisan'}
        </Button>
      </div>
    </div>
  );
};
