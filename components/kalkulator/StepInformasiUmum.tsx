'use client';

import React from 'react';
import { Button } from '../ui/Button';
import type { Gender } from '@/hooks/useKalkulatorWaris';

interface StepInformasiUmumProps {
  gender: Gender | null;
  married: boolean | null;
  onChange: (gender: Gender, married: boolean) => void;
  onNext: () => void;
  errors: Record<string, string>;
}

export const StepInformasiUmum: React.FC<StepInformasiUmumProps> = ({
  gender,
  married,
  onChange,
  onNext,
  errors,
}) => {
  const handleSelectGender = (val: Gender) => {
    onChange(val, married ?? false);
  };

  const handleSelectMarried = (val: boolean) => {
    onChange(gender ?? 'laki-laki', val);
  };

  return (
    <div className="flex flex-col gap-8 w-full max-w-xl mx-auto py-4">
      <div className="text-center flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-[#212529]">Informasi Umum Pewaris</h2>
        <p className="text-zinc-500 text-sm font-medium">
          Silakan lengkapi informasi dasar almarhum/almarhumah pewaris
        </p>
      </div>

      {/* Gender Selection */}
      <div className="flex flex-col gap-3">
        <label className="text-base font-bold text-[#212529]">
          Jenis Kelamin Pewaris
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleSelectGender('laki-laki')}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 focus:outline-none ${
              gender === 'laki-laki'
                ? 'border-[#66E13A] bg-[#66E13A]/5 shadow-sm'
                : 'border-zinc-200 hover:border-[#212529]/15 hover:bg-zinc-50'
            }`}
          >
            <span className="text-3xl mb-2 select-none">👨</span>
            <span className="font-semibold text-lg text-[#212529]">Laki-laki</span>
            <span className="text-xs text-zinc-500 font-medium mt-1">Almarhum</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelectGender('perempuan')}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 focus:outline-none ${
              gender === 'perempuan'
                ? 'border-[#66E13A] bg-[#66E13A]/5 shadow-sm'
                : 'border-zinc-200 hover:border-[#212529]/15 hover:bg-zinc-50'
            }`}
          >
            <span className="text-3xl mb-2 select-none">👩</span>
            <span className="font-semibold text-lg text-[#212529]">Perempuan</span>
            <span className="text-xs text-zinc-500 font-medium mt-1">Almarhumah</span>
          </button>
        </div>
        {errors.jenisKelaminPewaris && (
          <span className="text-sm font-semibold text-red-500">{errors.jenisKelaminPewaris}</span>
        )}
      </div>

      {/* Marital Status Selection */}
      <div className="flex flex-col gap-3">
        <label className="text-base font-bold text-[#212529]">
          Apakah Pewaris Sudah Menikah?
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleSelectMarried(true)}
            className={`flex flex-col items-center justify-center p-5 rounded-2xl border-2 transition-all duration-200 focus:outline-none ${
              married === true
                ? 'border-[#66E13A] bg-[#66E13A]/5 shadow-sm'
                : 'border-zinc-200 hover:border-[#212529]/15 hover:bg-zinc-50'
            }`}
          >
            <span className="font-bold text-lg text-[#212529]">Ya, Sudah Menikah</span>
            <span className="text-xs text-zinc-500 font-medium mt-1">
              Memiliki suami atau istri saat wafat
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleSelectMarried(false)}
            className={`flex flex-col items-center justify-center p-5 rounded-2xl border-2 transition-all duration-200 focus:outline-none ${
              married === false
                ? 'border-[#66E13A] bg-[#66E13A]/5 shadow-sm'
                : 'border-zinc-200 hover:border-[#212529]/15 hover:bg-zinc-50'
            }`}
          >
            <span className="font-bold text-lg text-[#212529]">Tidak / Belum Menikah</span>
            <span className="text-xs text-zinc-500 font-medium mt-1">
              Lajang, cerai mati, atau cerai hidup
            </span>
          </button>
        </div>
        {errors.statusPernikahan && (
          <span className="text-sm font-semibold text-red-500">{errors.statusPernikahan}</span>
        )}
      </div>

      {/* Navigation button */}
      <div className="mt-4">
        <Button variant="primary" fullWidth size="lg" onClick={onNext}>
          Lanjutkan ke Informasi Harta
        </Button>
      </div>
    </div>
  );
};
