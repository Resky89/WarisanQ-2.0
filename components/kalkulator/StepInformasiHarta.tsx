'use client';

import React from 'react';
import { InputRupiah } from '../ui/InputRupiah';
import { Button } from '../ui/Button';
import type { HartaData } from '@/app/lib/faraidh/types';

interface StepInformasiHartaProps {
  harta: Required<HartaData>;
  onChange: (field: keyof HartaData, value: number) => void;
  onNext: () => void;
  onBack: () => void;
  errors: Record<string, string>;
  maxWasiat: number;
  hartaBersih: number;
}

export const StepInformasiHarta: React.FC<StepInformasiHartaProps> = ({
  harta,
  onChange,
  onNext,
  onBack,
  errors,
  maxWasiat,
  hartaBersih,
}) => {
  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-4 border-b border-[#1E4632]/10">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1E4632]">
          Informasi Harta Pewaris
        </h2>
        <p className="text-[#1B2921]/55 text-xs sm:text-sm">
          Isi nominal harta peninggalan serta kewajiban yang harus ditunaikan
        </p>
      </div>

      {/* Desktop 12-col split separated by hairline (no dark box-in-a-box) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-stretch">
        <div className="lg:col-span-7 lg:pr-7 lg:border-r lg:border-[#1E4632]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Total Harta */}
          <InputRupiah
            label="Tirkah (Harta Kotor)"
            value={harta.totalHarta}
            onChange={(val) => onChange('totalHarta', val)}
            placeholder="0"
            error={errors.totalHarta}
            helperText="Seluruh aset peninggalan sebelum potongan."
          />

          {/* Hutang */}
          <InputRupiah
            label="Hutang Pewaris"
            value={harta.hutang}
            onChange={(val) => onChange('hutang', val)}
            placeholder="0"
            helperText="Hutang sesama manusia, zakat, atau fidyah."
          />

          {/* Biaya Pemakaman (Tazhij) */}
          <InputRupiah
            label="Biaya Pengurusan Jenazah (Tazhij)"
            value={harta.biayaPemakaman}
            onChange={(val) => onChange('biayaPemakaman', val)}
            placeholder="0"
            helperText="Kain kafan & biaya pemakaman dari harta pewaris."
          />

          {/* Wasiat */}
          <InputRupiah
            label="Wasiat Pewaris"
            value={harta.wasiat}
            onChange={(val) => onChange('wasiat', val)}
            placeholder="0"
            error={errors.wasiat}
            helperText={
              <>
                Opsional, maks. 1/3 sisa harta (
                <span className="font-mono font-semibold text-[#1E4632]">
                  Rp {Math.floor(maxWasiat).toLocaleString('id-ID')}
                </span>
                ).
              </>
            }
          />
        </div>

        {/* Recessed Ledger Summary Panel */}
        <div className="lg:col-span-5 lg:pl-7 flex flex-col justify-between gap-4">
          <div className="bg-[#F7F6F0] border border-[#1E4632]/10 rounded-xl p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1E4632]/60">
                Kalkulasi Harta Bersih
              </span>
              <div className="divide-y divide-[#1E4632]/10 text-sm">
                <div className="py-2 flex items-center justify-between">
                  <span className="text-[#1B2921]/70">Total Harta Kotor</span>
                  <span className="font-mono font-semibold text-[#1E4632] tabular-nums">
                    Rp {harta.totalHarta.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="text-[#1B2921]/70">Total Kewajiban &amp; Wasiat</span>
                  <span className="font-mono font-medium text-red-600 tabular-nums">
                    - Rp {(harta.hutang + harta.biayaPemakaman + harta.wasiat).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3.5 border-t border-[#1E4632]/15 flex flex-col gap-1">
              <span className="text-xs font-semibold text-[#8B6914]">
                Al-Irst (Harta Siap Dibagi)
              </span>
              <span className="font-mono text-2xl font-bold text-[#1E4632] tabular-nums tracking-tight">
                Rp {hartaBersih.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {errors.harta && (
        <span className="text-xs font-semibold text-red-500 text-center">{errors.harta}</span>
      )}

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-[#1E4632]/10 flex items-center justify-between gap-3">
        <Button variant="outline" size="md" className="min-w-[120px]" onClick={onBack}>
          Kembali
        </Button>
        <Button variant="primary" size="md" className="flex-1 sm:flex-none sm:min-w-[260px]" onClick={onNext}>
          Lanjutkan ke Informasi Keluarga
        </Button>
      </div>
    </div>
  );
};
