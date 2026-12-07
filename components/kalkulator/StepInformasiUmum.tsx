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
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-4 border-b border-[#1E4632]/10">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1E4632]">
          Informasi Umum Pewaris
        </h2>
        <p className="text-[#1B2921]/55 text-xs sm:text-sm">
          Lengkapi informasi dasar almarhum/almarhumah pewaris
        </p>
      </div>

      {/* Architectural 2-column split separated by hairline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-[#1E4632]/10 gap-6 lg:gap-0 items-start">
        {/* Gender Selection */}
        <div className="flex flex-col gap-3 lg:pr-7">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#1E4632]/70">
            Jenis Kelamin Pewaris
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleSelectGender('laki-laki')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-150 focus:outline-none cursor-pointer active:scale-[0.98] min-h-[148px] ${
                gender === 'laki-laki'
                  ? 'border-[#1E4632] bg-[#1E4632]/[0.04] ring-1 ring-[#1E4632]'
                  : 'border-[#1E4632]/15 hover:border-[#1E4632]/40 hover:bg-[#F7F6F0]/60'
              }`}
            >
              <div className="relative w-12 h-12 mb-2.5 flex items-center justify-center overflow-hidden">
                <img
                  src="/api/assets/male.png"
                  alt="Laki-laki"
                  className="w-full h-full object-contain pointer-events-none select-none"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
                <div className="absolute inset-0 z-10 bg-transparent" />
              </div>
              <span className="font-semibold text-sm sm:text-base text-[#1E4632]">Laki-laki</span>
              <span className="text-xs text-[#1B2921]/50 mt-0.5">Almarhum</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectGender('perempuan')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-150 focus:outline-none cursor-pointer active:scale-[0.98] min-h-[148px] ${
                gender === 'perempuan'
                  ? 'border-[#1E4632] bg-[#1E4632]/[0.04] ring-1 ring-[#1E4632]'
                  : 'border-[#1E4632]/15 hover:border-[#1E4632]/40 hover:bg-[#F7F6F0]/60'
              }`}
            >
              <div className="relative w-12 h-12 mb-2.5 flex items-center justify-center overflow-hidden">
                <img
                  src="/api/assets/female.png"
                  alt="Perempuan"
                  className="w-full h-full object-contain pointer-events-none select-none"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
                <div className="absolute inset-0 z-10 bg-transparent" />
              </div>
              <span className="font-semibold text-sm sm:text-base text-[#1E4632]">Perempuan</span>
              <span className="text-xs text-[#1B2921]/50 mt-0.5">Almarhumah</span>
            </button>
          </div>
          {errors.jenisKelaminPewaris && (
            <span className="text-xs font-semibold text-red-500">{errors.jenisKelaminPewaris}</span>
          )}
        </div>

        {/* Marital Status Selection */}
        <div className="flex flex-col gap-3 lg:pl-7">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#1E4632]/70">
            Apakah Pewaris Sudah Menikah?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <button
              type="button"
              onClick={() => handleSelectMarried(true)}
              className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left transition-all duration-150 focus:outline-none cursor-pointer active:scale-[0.98] min-h-[68px] ${
                married === true
                  ? 'border-[#1E4632] bg-[#1E4632]/[0.04] ring-1 ring-[#1E4632]'
                  : 'border-[#1E4632]/15 hover:border-[#1E4632]/40 hover:bg-[#F7F6F0]/60'
              }`}
            >
              <div className="flex flex-col">
                <span className="font-semibold text-sm sm:text-base text-[#1E4632]">Ya, Sudah Menikah</span>
                <span className="text-xs text-[#1B2921]/55 mt-0.5">
                  Memiliki suami atau istri saat wafat
                </span>
              </div>
              <span
                className={`h-4 w-4 rounded-full border shrink-0 flex items-center justify-center ${
                  married === true ? 'border-[#1E4632]' : 'border-[#1E4632]/25'
                }`}
              >
                {married === true && <span className="h-2 w-2 rounded-full bg-[#1E4632]" />}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectMarried(false)}
              className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left transition-all duration-150 focus:outline-none cursor-pointer active:scale-[0.98] min-h-[68px] ${
                married === false
                  ? 'border-[#1E4632] bg-[#1E4632]/[0.04] ring-1 ring-[#1E4632]'
                  : 'border-[#1E4632]/15 hover:border-[#1E4632]/40 hover:bg-[#F7F6F0]/60'
              }`}
            >
              <div className="flex flex-col">
                <span className="font-semibold text-sm sm:text-base text-[#1E4632]">Tidak / Belum Menikah</span>
                <span className="text-xs text-[#1B2921]/55 mt-0.5">
                  Lajang, cerai mati, atau cerai hidup
                </span>
              </div>
              <span
                className={`h-4 w-4 rounded-full border shrink-0 flex items-center justify-center ${
                  married === false ? 'border-[#1E4632]' : 'border-[#1E4632]/25'
                }`}
              >
                {married === false && <span className="h-2 w-2 rounded-full bg-[#1E4632]" />}
              </span>
            </button>
          </div>
          {errors.statusPernikahan && (
            <span className="text-xs font-semibold text-red-500">{errors.statusPernikahan}</span>
          )}
        </div>
      </div>

      {/* Navigation button */}
      <div className="pt-4 border-t border-[#1E4632]/10 flex justify-end">
        <Button variant="primary" size="md" className="w-full sm:w-auto sm:min-w-[240px]" onClick={onNext}>
          Lanjutkan ke Informasi Harta
        </Button>
      </div>
    </div>
  );
};
