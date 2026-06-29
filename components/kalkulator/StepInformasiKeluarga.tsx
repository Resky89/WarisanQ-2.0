'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Plus, Minus, AlertCircle } from 'lucide-react';
import type { AhliWarisData } from '@/app/lib/faraidh/types';
import type { Gender } from '@/hooks/useKalkulatorWaris';

interface StepInformasiKeluargaProps {
  gender: Gender | null;
  married: boolean | null;
  ahliWaris: AhliWarisData;
  onChange: (field: keyof AhliWarisData, value: number) => void;
  onNext: () => void;
  onBack: () => void;
  errors: Record<string, string>;
}

export const StepInformasiKeluarga: React.FC<StepInformasiKeluargaProps> = ({
  gender,
  married,
  ahliWaris,
  onChange,
  onNext,
  onBack,
  errors,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'inti' | 'ortu' | 'saudara'>('inti');

  // Hijab/Mahjub flags (Calculated live on client-side)
  const adaAnakLaki = (ahliWaris.anakLaki ?? 0) > 0;
  const adaAnakPerempuan = (ahliWaris.anakPerempuan ?? 0) > 0;
  const adaAyah = (ahliWaris.ayah ?? 0) > 0;
  const adaIbu = (ahliWaris.ibu ?? 0) > 0;

  // Cucu diblok oleh anak laki-laki
  const cucuBlocked = adaAnakLaki;

  // Nenek dari ibu diblok oleh ibu
  const nenekIbuBlocked = adaIbu;

  // Kakek dari ayah diblok oleh ayah
  const kakekBlocked = adaAyah;

  // Nenek dari ayah diblok oleh ayah atau ibu
  const nenekAyahBlocked = adaAyah || adaIbu;

  // Saudara kandung diblok oleh anak laki, cucu laki-laki dari anak laki, atau ayah
  const adaCucuLaki = (ahliWaris.cucuLakiDariAnakLaki ?? 0) > 0;
  const saudaraKandungBlocked = adaAnakLaki || adaCucuLaki || adaAyah;

  // Saudara se-ayah diblok oleh anak laki, cucu laki, ayah, ATAU saudara laki-laki kandung, ATAU saudara perempuan kandung yang menjadi asabah ma'al ghair
  const adaSaudaraLakiKandung = (ahliWaris.saudaraLakiKandung ?? 0) > 0;
  const saudaraSeayahBlocked = saudaraKandungBlocked || adaSaudaraLakiKandung;

  // Saudara se-ibu diblok oleh anak laki, anak perempuan, cucu laki/perempuan, ayah, atau kakek
  const adaKakek = (ahliWaris.kakekDariAyah ?? 0) > 0;
  const adaCucuPerempuan = (ahliWaris.cucuPerempuanDariAnakLaki ?? 0) > 0;
  const saudaraSeibuBlocked =
    adaAnakLaki || adaAnakPerempuan || adaCucuLaki || adaCucuPerempuan || adaAyah || adaKakek;

  // Keponakan, Paman, dan Sepupu (Asabah Jauh)
  const adaSaudaraLakiSeAyah = (ahliWaris.saudaraLakiSeAyah ?? 0) > 0;
  const adaKeponakanKandung = (ahliWaris.anakLakiSaudaraKandung ?? 0) > 0;
  const adaKeponakanSeayah = (ahliWaris.anakLakiSaudaraSeAyah ?? 0) > 0;
  const adaPamanKandung = (ahliWaris.pamanKandungAyah ?? 0) > 0;
  const adaPamanSeayah = (ahliWaris.pamanSeAyah ?? 0) > 0;

  // Keponakan kandung diblok oleh keturunan laki-laki, ayah, kakek, atau saudara laki-laki (kandung/seayah) yang masih hidup
  const keponakanKandungBlocked = saudaraKandungBlocked || adaKakek || adaSaudaraLakiKandung || adaSaudaraLakiSeAyah;
  // Keponakan seayah diblok oleh pemblok keponakan kandung ATAU jika ada keponakan kandung yang masih hidup
  const keponakanSeayahBlocked = keponakanKandungBlocked || adaKeponakanKandung;

  // Paman kandung diblok oleh keponakan seayah terblok ATAU jika ada keponakan seayah yang masih hidup
  const pamanKandungBlocked = keponakanSeayahBlocked || adaKeponakanSeayah;
  // Paman seayah diblok oleh paman kandung terblok ATAU jika ada paman kandung yang masih hidup
  const pamanSeayahBlocked = pamanKandungBlocked || adaPamanKandung;

  // Sepupu kandung diblok oleh paman seayah terblok ATAU jika ada paman seayah yang masih hidup
  const sepupuKandungBlocked = pamanSeayahBlocked || adaPamanSeayah;
  // Sepupu seayah diblok oleh sepupu kandung terblok ATAU jika ada sepupu kandung yang masih hidup
  const sepupuSeayahBlocked = sepupuKandungBlocked || (ahliWaris.anakLakiPamanKandung ?? 0) > 0;

  // Helper Counter component
  const CounterField = ({
    label,
    field,
    disabled = false,
    warning,
    max = 99,
    min = 0,
  }: {
    label: string;
    field: keyof AhliWarisData;
    disabled?: boolean;
    warning?: string;
    max?: number;
    min?: number;
  }) => {
    const val = ahliWaris[field] ?? 0;

    const handleIncrement = () => {
      if (val < max) onChange(field, val + 1);
    };

    const handleDecrement = () => {
      if (val > min) onChange(field, val - 1);
    };

    return (
      <div className={`flex flex-col gap-1.5 p-4 rounded-2xl border transition-all ${
        disabled ? 'bg-zinc-50 border-zinc-200' : 'bg-white border-zinc-100 hover:border-[#1E4632]/15'
      }`}>
        <div className="flex items-center justify-between">
          <span className={`text-sm font-semibold ${disabled ? 'text-zinc-500' : 'text-[#1E4632]'}`}>{label}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={`Kurangi ${label}`}
              disabled={disabled || val <= min}
              onClick={handleDecrement}
              className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Minus className={`h-4 w-4 ${disabled ? 'text-zinc-400' : 'text-[#1B2921]'}`} />
            </button>
            <span className={`w-8 text-center font-bold text-base ${disabled ? 'text-zinc-400' : 'text-[#1B2921]'}`}>
              {disabled ? 0 : val}
            </span>
            <button
              type="button"
              aria-label={`Tambah ${label}`}
              disabled={disabled || val >= max}
              onClick={handleIncrement}
              className="p-2 rounded-lg border border-[#1E4632]/10 bg-[#1E4632] hover:bg-[#153224] active:scale-95 transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
        {disabled && warning && (
          <div className="flex items-center gap-1 text-[11px] text-red-600 font-semibold mt-1">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{warning}</span>
          </div>
        )}
      </div>
    );
  };

  // Helper Checkbox field
  const CheckboxField = ({
    label,
    field,
    disabled = false,
    warning,
  }: {
    label: string;
    field: keyof AhliWarisData;
    disabled?: boolean;
    warning?: string;
  }) => {
    const checked = (ahliWaris[field] ?? 0) === 1;

    const handleToggle = () => {
      if (!disabled) {
        onChange(field, checked ? 0 : 1);
      }
    };

    return (
      <div className={`flex flex-col gap-1.5 p-4 rounded-2xl border transition-all ${
        disabled ? 'bg-zinc-50 border-zinc-200' : 'bg-white border-zinc-100 hover:border-[#1E4632]/15'
      }`}>
        <label className="flex items-center justify-between cursor-pointer animate-none">
          <span className={`text-sm font-semibold ${disabled ? 'text-zinc-500' : 'text-[#1E4632]'}`}>{label}</span>
          <input
            type="checkbox"
            checked={disabled ? false : checked}
            disabled={disabled}
            onChange={handleToggle}
            className="w-5 h-5 accent-[#C5A059] rounded border-zinc-300 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          />
        </label>
        {disabled && warning && (
          <div className="flex items-center gap-1 text-[11px] text-red-600 font-semibold mt-1">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{warning}</span>
          </div>
        )}
      </div>
    );
  };

  const isUnmarried = !married;

  return (
    <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto py-4">
      <div className="text-center flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-[#1E4632]">Informasi Keluarga Pewaris</h2>
        <p className="text-zinc-600 text-sm font-medium">
           Daftarkan ahli waris sedarah yang masih hidup saat pewaris meninggal dunia
        </p>
      </div>

      {/* Sub tabs to divide the forms */}
      <div className="flex bg-zinc-100 p-1 rounded-xl shadow-sm border border-zinc-200/50">
        <button
          type="button"
          onClick={() => setActiveSubTab('inti')}
          className={`flex-1 py-2 text-center text-sm font-bold rounded-lg transition-all cursor-pointer ${
            activeSubTab === 'inti'
              ? 'bg-[#1E4632] text-white shadow-sm'
              : 'text-[#1E4632]/80 hover:text-[#1E4632]'
          }`}
        >
          Keluarga Inti
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('ortu')}
          className={`flex-1 py-2 text-center text-sm font-bold rounded-lg transition-all cursor-pointer ${
            activeSubTab === 'ortu'
              ? 'bg-[#1E4632] text-white shadow-sm'
              : 'text-[#1E4632]/80 hover:text-[#1E4632]'
          }`}
        >
          Orang Tua & Kakek
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('saudara')}
          className={`flex-1 py-2 text-center text-sm font-bold rounded-lg transition-all cursor-pointer ${
            activeSubTab === 'saudara'
              ? 'bg-[#1E4632] text-white shadow-sm'
              : 'text-[#1E4632]/80 hover:text-[#1E4632]'
          }`}
        >
          Saudara & Kerabat
        </button>
      </div>

      <div className="flex flex-col gap-4 min-h-[320px]">
        {/* Tab 1: Keluarga Inti */}
        {activeSubTab === 'inti' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Spouse (Conditional) */}
            {married && gender === 'laki-laki' && (
              <CounterField
                label="Jumlah Istri (Maksimal 4)"
                field="istri"
                min={1}
                max={4}
              />
            )}
            {married && gender === 'perempuan' && (
              <CounterField
                label="Jumlah Suami (Maksimal 1)"
                field="suami"
                min={1}
                max={1}
              />
            )}

            <CounterField
              label="Jumlah Anak Laki-laki"
              field="anakLaki"
              disabled={isUnmarried}
              warning={isUnmarried ? "Pewaris berstatus Belum Menikah" : undefined}
            />
            <CounterField
              label="Jumlah Anak Perempuan"
              field="anakPerempuan"
              disabled={isUnmarried}
              warning={isUnmarried ? "Pewaris berstatus Belum Menikah" : undefined}
            />

            <CounterField
              label="Cucu Laki-laki dari Anak Laki-laki"
              field="cucuLakiDariAnakLaki"
              disabled={isUnmarried || cucuBlocked}
              warning={isUnmarried ? "Pewaris berstatus Belum Menikah" : (cucuBlocked ? "Terhalang (Mahjub) oleh Anak Laki-laki" : undefined)}
            />
            <CounterField
              label="Cucu Perempuan dari Anak Laki-laki"
              field="cucuPerempuanDariAnakLaki"
              disabled={isUnmarried || cucuBlocked}
              warning={isUnmarried ? "Pewaris berstatus Belum Menikah" : (cucuBlocked ? "Terhalang (Mahjub) oleh Anak Laki-laki" : undefined)}
            />
          </div>
        )}

        {/* Tab 2: Orang Tua & Kakek Nenek */}
        {activeSubTab === 'ortu' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CheckboxField label="Ayah Kandung (Masih Hidup)" field="ayah" />
            <CheckboxField label="Ibu Kandung (Masih Hidup)" field="ibu" />

            <CheckboxField
              label="Kakek (Ayah dari Ayah)"
              field="kakekDariAyah"
              disabled={kakekBlocked}
              warning="Terhalang oleh Ayah Kandung"
            />
            <CheckboxField
              label="Nenek dari Ibu"
              field="nenekDariIbu"
              disabled={nenekIbuBlocked}
              warning="Terhalang oleh Ibu Kandung"
            />
            <CheckboxField
              label="Nenek dari Ayah"
              field="nenekDariAyah"
              disabled={nenekAyahBlocked}
              warning="Terhalang oleh Ayah/Ibu Kandung"
            />
          </div>
        )}

        {/* Tab 3: Saudara & Kerabat */}
        {activeSubTab === 'saudara' && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CounterField
                label="Saudara Laki-laki Kandung"
                field="saudaraLakiKandung"
                disabled={saudaraKandungBlocked}
                warning="Terhalang oleh Keturunan Laki atau Ayah"
              />
              <CounterField
                label="Saudara Perempuan Kandung"
                field="saudaraPerempuanKandung"
                disabled={saudaraKandungBlocked}
                warning="Terhalang oleh Keturunan Laki atau Ayah"
              />

              <CounterField
                label="Saudara Laki-laki Se-Ayah"
                field="saudaraLakiSeAyah"
                disabled={saudaraSeayahBlocked}
                warning="Terhalang oleh Keturunan Laki, Ayah, atau Saudara Laki Kandung"
              />
              <CounterField
                label="Saudara Perempuan Se-Ayah"
                field="saudaraPerempuanSeAyah"
                disabled={saudaraSeayahBlocked}
                warning="Terhalang oleh Keturunan Laki, Ayah, atau Saudara Laki Kandung"
              />

              <CounterField
                label="Saudara Laki-laki Se-Ibu"
                field="saudaraLakiSeIbu"
                disabled={saudaraSeibuBlocked}
                warning="Terhalang oleh Keturunan, Ayah, atau Kakek"
              />
              <CounterField
                label="Saudara Perempuan Se-Ibu"
                field="saudaraPerempuanSeIbu"
                disabled={saudaraSeibuBlocked}
                warning="Terhalang oleh Keturunan, Ayah, atau Kakek"
              />
            </div>

            <div className="border-t border-zinc-100 pt-4 flex flex-col gap-4">
              <div>
                <p className="text-xs font-bold text-[#1E4632] mb-3 uppercase tracking-wider">Keponakan (Anak Laki-laki dari Saudara Laki-laki)</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CounterField
                    label="Keponakan Laki-laki Kandung"
                    field="anakLakiSaudaraKandung"
                    disabled={keponakanKandungBlocked}
                    warning={keponakanKandungBlocked ? "Terhalang oleh Keturunan Laki, Ayah, Kakek, atau Saudara Laki-laki" : undefined}
                  />
                  <CounterField
                    label="Keponakan Laki-laki Se-Ayah"
                    field="anakLakiSaudaraSeAyah"
                    disabled={keponakanSeayahBlocked}
                    warning={keponakanSeayahBlocked ? "Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat" : undefined}
                  />
                </div>
              </div>

              <div className="border-t border-zinc-100 pt-4">
                <p className="text-xs font-bold text-[#1E4632] mb-3 uppercase tracking-wider">Paman (Saudara Laki-laki Ayah)</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CounterField
                    label="Paman Kandung Ayah"
                    field="pamanKandungAyah"
                    disabled={pamanKandungBlocked}
                    warning={pamanKandungBlocked ? "Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat" : undefined}
                  />
                  <CounterField
                    label="Paman Se-Ayah"
                    field="pamanSeAyah"
                    disabled={pamanSeayahBlocked}
                    warning={pamanSeayahBlocked ? "Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat" : undefined}
                  />
                </div>
              </div>

              <div className="border-t border-zinc-100 pt-4">
                <p className="text-xs font-bold text-[#1E4632] mb-3 uppercase tracking-wider">Sepupu (Anak Laki-laki Paman)</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <CounterField
                    label="Sepupu Laki-laki Kandung"
                    field="anakLakiPamanKandung"
                    disabled={sepupuKandungBlocked}
                    warning={sepupuKandungBlocked ? "Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat" : undefined}
                  />
                  <CounterField
                    label="Sepupu Laki-laki Se-Ayah"
                    field="anakLakiPamanSeAyah"
                    disabled={sepupuSeayahBlocked}
                    warning={sepupuSeayahBlocked ? "Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat" : undefined}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {errors.istri && <span className="text-sm font-semibold text-red-600 text-center">{errors.istri}</span>}
      {errors.suami && <span className="text-sm font-semibold text-red-600 text-center">{errors.suami}</span>}

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-4">
        <Button variant="outline" className="flex-1" size="lg" onClick={onBack}>
          Kembali
        </Button>
        <Button variant="primary" className="flex-[2]" size="lg" onClick={onNext}>
          Lanjutkan ke Ringkasan
        </Button>
      </div>
    </div>
  );
};
