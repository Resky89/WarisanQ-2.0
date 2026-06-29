'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { User, Wallet, Users, AlertCircle } from 'lucide-react';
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
    <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto py-4">
      <div className="text-center flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-[#1E4632]">Ringkasan Data Waris</h2>
        <p className="text-zinc-500 text-sm font-medium">
          Tinjau kembali seluruh informasi sebelum melakukan perhitungan
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {/* Section 1: Info Umum */}
        <div className="border border-zinc-100 rounded-2xl p-5 bg-white">
          <div className="flex items-center gap-2 font-bold text-sm text-[#1E4632] mb-3 uppercase tracking-wider">
            <User className="h-4 w-4 text-[#C5A059]" />
            <span>Informasi Pewaris</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm mt-1">
            <div className="flex flex-col gap-1">
              <span className="text-zinc-400 font-medium">Jenis Kelamin</span>
              <span className="font-semibold text-[#1E4632] capitalize">{gender}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-zinc-400 font-medium">Status Pernikahan</span>
              <span className="font-semibold text-[#1E4632]">
                {married ? 'Menikah' : 'Belum Menikah'}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Info Harta */}
        <div className="border border-zinc-100 rounded-2xl p-5 bg-white">
          <div className="flex items-center gap-2 font-bold text-sm text-[#1E4632] mb-4 uppercase tracking-wider">
            <Wallet className="h-4 w-4 text-[#C5A059]" />
            <span>Harta & Potongan</span>
          </div>
          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500 font-medium">Total Harta Kotor</span>
              <span className="font-semibold text-[#1E4632]">
                Rp {harta.totalHarta.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 font-medium">Hutang</span>
              <span className="font-semibold text-red-500">
                - Rp {harta.hutang.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 font-medium">Pengurusan Jenazah</span>
              <span className="font-semibold text-red-500">
                - Rp {harta.biayaPemakaman.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 font-medium">Wasiat</span>
              <span className="font-semibold text-red-500">
                - Rp {harta.wasiat.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="h-px bg-zinc-100 my-1"></div>
            <div className="flex justify-between text-base">
              <span className="font-bold text-[#1E4632]">Harta Bersih (Al-Irst)</span>
              <span className="font-bold text-[#C5A059]">
                Rp {hartaBersih.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>

        {/* Section 3: Ahli Waris Terdaftar */}
        <div className="border border-zinc-100 rounded-2xl p-5 bg-white">
          <div className="flex items-center gap-2 font-bold text-sm text-[#1E4632] mb-3 uppercase tracking-wider">
            <Users className="h-4 w-4 text-[#C5A059]" />
            <span>Daftar Ahli Waris</span>
          </div>
          {registeredHeirs.length === 0 ? (
            <p className="text-zinc-400 text-sm font-medium mt-1">
              Tidak ada ahli waris keluarga sedarah yang terdaftar. Harta akan dialokasikan ke Baitul Mal (jika tidak ada kerabat jauh).
            </p>
          ) : (
            <div className="flex flex-wrap gap-2 mt-1.5">
              {registeredHeirs.map((heir, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-50 border border-zinc-100 text-xs font-semibold text-[#1E4632]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></span>
                  {heir.label} ({heir.count} orang)
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {submitError && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 font-semibold mt-1">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-4">
        <Button variant="outline" className="flex-1" size="lg" onClick={onBack} disabled={loading}>
          Kembali
        </Button>
        <Button
          variant="primary"
          className="flex-[2]"
          size="lg"
          onClick={handleCalculate}
          disabled={loading}
        >
          {loading ? 'Memproses Kalkulasi...' : 'Hitung Pembagian Warisan'}
        </Button>
      </div>
    </div>
  );
};
