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
    <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto py-4">
      <div className="text-center flex flex-col gap-2">
         <h2 className="text-2xl font-bold text-[#1E4632]">Informasi Harta Pewaris</h2>
         <p className="text-zinc-500 text-sm font-medium">
           Isi nominal harta peninggalan serta pengurangan kewajiban pewaris
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Total Harta */}
        <InputRupiah
          label="Tirkah (Harta Kotor)"
          value={harta.totalHarta}
          onChange={(val) => onChange('totalHarta', val)}
          placeholder="0"
          error={errors.totalHarta}
          helperText="Total seluruh aset/harta peninggalan almarhum sebelum dikurangi hutang dll."
        />

        {/* Hutang */}
        <InputRupiah
          label="Hutang Pewaris"
          value={harta.hutang}
          onChange={(val) => onChange('hutang', val)}
          placeholder="0"
          helperText="Hutang kepada sesama manusia maupun hutang kepada Allah (zakat, fidyah, dll.)."
        />

        {/* Biaya Pemakaman (Tazhij) */}
        <InputRupiah
          label="Biaya Pengurusan Jenazah (Tazhij)"
          value={harta.biayaPemakaman}
          onChange={(val) => onChange('biayaPemakaman', val)}
          placeholder="0"
          helperText="Biaya kain kafan, pemakaman, dll. yang ditanggung dari harta peninggalan."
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
              Wasiat hukumnya opsional dan dibatasi maksimal 1/3 dari sisa harta bersih (Maks:{' '}
              <span className="font-bold">Rp {Math.floor(maxWasiat).toLocaleString('id-ID')}</span>).
            </>
          }
        />
      </div>

      {/* Al-Irst / Net Estate Summary */}
      <div className="bg-[#1E4632] text-[#F7F6F0] rounded-2xl p-6 flex flex-col gap-3 mt-2 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#F0EDD8]">Total Harta Kotor</span>
          <span className="font-semibold text-white">Rp {harta.totalHarta.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex items-center justify-between text-[#E8E4D0] text-sm">
          <span>Hutang + Pemakaman + Wasiat</span>
          <span>
            - Rp {(harta.hutang + harta.biayaPemakaman + harta.wasiat).toLocaleString('id-ID')}
          </span>
        </div>
        <div className="h-px bg-white/10 my-1"></div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#C5A059]">Al-Irst (Harta Siap Dibagi)</span>
          <span className="text-xl font-bold text-[#C5A059]">
            Rp {hartaBersih.toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {errors.harta && (
        <span className="text-sm font-semibold text-red-500 text-center">{errors.harta}</span>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-4">
        <Button variant="outline" className="flex-1" size="lg" onClick={onBack}>
          Kembali
        </Button>
        <Button variant="primary" className="flex-[2]" size="lg" onClick={onNext}>
          Lanjutkan ke Informasi Keluarga
        </Button>
      </div>
    </div>
  );
};
