'use client';

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Plus, Minus, AlertCircle } from 'lucide-react';
import type { AhliWarisData } from '@/app/lib/faraidh/types';
import type { Gender } from '@/hooks/useKalkulatorWaris';

interface CounterFieldProps {
  label: string;
  value: number;
  onChangeValue: (value: number) => void;
  disabled?: boolean;
  warning?: string;
  max?: number;
  min?: number;
}

const CounterField: React.FC<CounterFieldProps> = ({
  label,
  value,
  onChangeValue,
  disabled = false,
  warning,
  max = 99,
  min = 0,
}) => {
  const handleIncrement = () => {
    if (value < max) onChangeValue(value + 1);
  };

  const handleDecrement = () => {
    if (value > min) onChangeValue(value - 1);
  };

  return (
    <div className="flex flex-col gap-1 py-2.5 border-b border-[#1E4632]/10">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-sm font-medium leading-tight ${
            disabled ? 'text-[#1B2921]/35' : 'text-[#1B2921]'
          }`}
        >
          {label}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label={`Kurangi ${label}`}
            disabled={disabled || value <= min}
            onClick={handleDecrement}
            className="h-7 w-7 flex items-center justify-center rounded-md border border-[#1E4632]/20 hover:bg-[#F7F6F0] active:scale-95 transition-all disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <Minus className={`h-3.5 w-3.5 ${disabled ? 'text-zinc-400' : 'text-[#1E4632]'}`} />
          </button>
          <span
            className={`w-6 text-center font-mono tabular-nums font-semibold text-sm ${
              disabled ? 'text-zinc-400' : value > 0 ? 'text-[#8B6914]' : 'text-[#1B2921]'
            }`}
          >
            {disabled ? 0 : value}
          </span>
          <button
            type="button"
            aria-label={`Tambah ${label}`}
            disabled={disabled || value >= max}
            onClick={handleIncrement}
            className="h-7 w-7 flex items-center justify-center rounded-md bg-[#1E4632] hover:bg-[#153224] active:scale-95 transition-all text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      {disabled && warning && (
        <div className="flex items-center gap-1 text-[11px] text-red-600/85" title={warning}>
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span className="truncate">{warning}</span>
        </div>
      )}
    </div>
  );
};

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onToggle: (next: number) => void;
  disabled?: boolean;
  warning?: string;
}

const CheckboxField: React.FC<CheckboxFieldProps> = ({
  label,
  checked,
  onToggle,
  disabled = false,
  warning,
}) => {
  return (
    <div className="flex flex-col gap-1 py-3 border-b border-[#1E4632]/10">
      <label className="flex items-center justify-between gap-3 cursor-pointer">
        <span className={`text-sm font-medium ${disabled ? 'text-[#1B2921]/35' : 'text-[#1B2921]'}`}>
          {label}
        </span>
        <input
          type="checkbox"
          checked={disabled ? false : checked}
          disabled={disabled}
          onChange={() => {
            if (!disabled) onToggle(checked ? 0 : 1);
          }}
          className="w-4 h-4 accent-[#1E4632] rounded border-zinc-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 shrink-0"
        />
      </label>
      {disabled && warning && (
        <div className="flex items-center gap-1 text-[11px] text-red-600/85" title={warning}>
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span className="truncate">{warning}</span>
        </div>
      )}
    </div>
  );
};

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
  const [activeSubTab, setActiveSubTab] = useState<'inti' | 'ortu' | 'saudara' | 'kerabat'>('inti');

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

  const isUnmarried = !married;

  // Live counts per sub-tab
  const countInti =
    (married && gender === 'laki-laki' ? (ahliWaris.istri ?? 0) : 0) +
    (married && gender === 'perempuan' ? (ahliWaris.suami ?? 0) : 0) +
    (isUnmarried ? 0 : (ahliWaris.anakLaki ?? 0) + (ahliWaris.anakPerempuan ?? 0)) +
    (isUnmarried || cucuBlocked
      ? 0
      : (ahliWaris.cucuLakiDariAnakLaki ?? 0) + (ahliWaris.cucuPerempuanDariAnakLaki ?? 0));

  const countOrtu =
    (ahliWaris.ayah ?? 0) +
    (ahliWaris.ibu ?? 0) +
    (kakekBlocked ? 0 : (ahliWaris.kakekDariAyah ?? 0)) +
    (nenekIbuBlocked ? 0 : (ahliWaris.nenekDariIbu ?? 0)) +
    (nenekAyahBlocked ? 0 : (ahliWaris.nenekDariAyah ?? 0));

  const countSaudara =
    (saudaraKandungBlocked
      ? 0
      : (ahliWaris.saudaraLakiKandung ?? 0) + (ahliWaris.saudaraPerempuanKandung ?? 0)) +
    (saudaraSeayahBlocked
      ? 0
      : (ahliWaris.saudaraLakiSeAyah ?? 0) + (ahliWaris.saudaraPerempuanSeAyah ?? 0)) +
    (saudaraSeibuBlocked
      ? 0
      : (ahliWaris.saudaraLakiSeIbu ?? 0) + (ahliWaris.saudaraPerempuanSeIbu ?? 0));

  const countKerabat =
    (keponakanKandungBlocked ? 0 : (ahliWaris.anakLakiSaudaraKandung ?? 0)) +
    (keponakanSeayahBlocked ? 0 : (ahliWaris.anakLakiSaudaraSeAyah ?? 0)) +
    (pamanKandungBlocked ? 0 : (ahliWaris.pamanKandungAyah ?? 0)) +
    (pamanSeayahBlocked ? 0 : (ahliWaris.pamanSeAyah ?? 0)) +
    (sepupuKandungBlocked ? 0 : (ahliWaris.anakLakiPamanKandung ?? 0)) +
    (sepupuSeayahBlocked ? 0 : (ahliWaris.anakLakiPamanSeAyah ?? 0));

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1E4632]">
          Informasi Keluarga Pewaris
        </h2>
        <p className="text-[#1B2921]/55 text-xs sm:text-sm">
          Daftarkan ahli waris sedarah yang masih hidup saat pewaris wafat
        </p>
      </div>

      {/* Architectural Underline Sub-tabs (No gray pill box) */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-[#1E4632]/12">
        {[
          { id: 'inti' as const, label: 'Keluarga Inti', count: countInti },
          { id: 'ortu' as const, label: 'Orang Tua & Kakek', count: countOrtu },
          { id: 'saudara' as const, label: 'Saudara', count: countSaudara },
          { id: 'kerabat' as const, label: 'Kerabat Jauh', count: countKerabat },
        ].map((tab) => {
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`pb-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer border-b-2 -mb-px ${
                active
                  ? 'text-[#1E4632] border-[#1E4632]'
                  : 'text-[#1B2921]/45 border-transparent hover:text-[#1E4632]'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1.5 font-mono text-xs text-[#8B6914]">
                  ({tab.count})
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col lg:min-h-[208px]">
        {/* Tab 1: Keluarga Inti */}
        {activeSubTab === 'inti' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {married && gender === 'laki-laki' && (
              <CounterField
                label="Jumlah Istri (Maksimal 4)"
                value={ahliWaris.istri ?? 0}
                onChangeValue={(v) => onChange('istri', v)}
                min={1}
                max={4}
              />
            )}
            {married && gender === 'perempuan' && (
              <CounterField
                label="Jumlah Suami (Maksimal 1)"
                value={ahliWaris.suami ?? 0}
                onChangeValue={(v) => onChange('suami', v)}
                min={1}
                max={1}
              />
            )}

            <CounterField
              label="Jumlah Anak Laki-laki"
              value={ahliWaris.anakLaki ?? 0}
              onChangeValue={(v) => onChange('anakLaki', v)}
              disabled={isUnmarried}
              warning={isUnmarried ? 'Pewaris berstatus Belum Menikah' : undefined}
            />
            <CounterField
              label="Jumlah Anak Perempuan"
              value={ahliWaris.anakPerempuan ?? 0}
              onChangeValue={(v) => onChange('anakPerempuan', v)}
              disabled={isUnmarried}
              warning={isUnmarried ? 'Pewaris berstatus Belum Menikah' : undefined}
            />

            <CounterField
              label="Cucu Laki-laki dari Anak Laki-laki"
              value={ahliWaris.cucuLakiDariAnakLaki ?? 0}
              onChangeValue={(v) => onChange('cucuLakiDariAnakLaki', v)}
              disabled={isUnmarried || cucuBlocked}
              warning={
                isUnmarried
                  ? 'Pewaris berstatus Belum Menikah'
                  : cucuBlocked
                  ? 'Terhalang (Mahjub) oleh Anak Laki-laki'
                  : undefined
              }
            />
            <CounterField
              label="Cucu Perempuan dari Anak Laki-laki"
              value={ahliWaris.cucuPerempuanDariAnakLaki ?? 0}
              onChangeValue={(v) => onChange('cucuPerempuanDariAnakLaki', v)}
              disabled={isUnmarried || cucuBlocked}
              warning={
                isUnmarried
                  ? 'Pewaris berstatus Belum Menikah'
                  : cucuBlocked
                  ? 'Terhalang (Mahjub) oleh Anak Laki-laki'
                  : undefined
              }
            />
          </div>
        )}

        {/* Tab 2: Orang Tua & Kakek Nenek */}
        {activeSubTab === 'ortu' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            <CheckboxField
              label="Ayah Kandung (Masih Hidup)"
              checked={(ahliWaris.ayah ?? 0) === 1}
              onToggle={(v) => onChange('ayah', v)}
            />
            <CheckboxField
              label="Ibu Kandung (Masih Hidup)"
              checked={(ahliWaris.ibu ?? 0) === 1}
              onToggle={(v) => onChange('ibu', v)}
            />

            <CheckboxField
              label="Kakek (Ayah dari Ayah)"
              checked={(ahliWaris.kakekDariAyah ?? 0) === 1}
              onToggle={(v) => onChange('kakekDariAyah', v)}
              disabled={kakekBlocked}
              warning="Terhalang oleh Ayah Kandung"
            />
            <CheckboxField
              label="Nenek dari Ibu"
              checked={(ahliWaris.nenekDariIbu ?? 0) === 1}
              onToggle={(v) => onChange('nenekDariIbu', v)}
              disabled={nenekIbuBlocked}
              warning="Terhalang oleh Ibu Kandung"
            />
            <CheckboxField
              label="Nenek dari Ayah"
              checked={(ahliWaris.nenekDariAyah ?? 0) === 1}
              onToggle={(v) => onChange('nenekDariAyah', v)}
              disabled={nenekAyahBlocked}
              warning="Terhalang oleh Ayah/Ibu Kandung"
            />
          </div>
        )}

        {/* Tab 3: Saudara */}
        {activeSubTab === 'saudara' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            <CounterField
              label="Saudara Laki-laki Kandung"
              value={ahliWaris.saudaraLakiKandung ?? 0}
              onChangeValue={(v) => onChange('saudaraLakiKandung', v)}
              disabled={saudaraKandungBlocked}
              warning="Terhalang oleh Keturunan Laki atau Ayah"
            />
            <CounterField
              label="Saudara Perempuan Kandung"
              value={ahliWaris.saudaraPerempuanKandung ?? 0}
              onChangeValue={(v) => onChange('saudaraPerempuanKandung', v)}
              disabled={saudaraKandungBlocked}
              warning="Terhalang oleh Keturunan Laki atau Ayah"
            />

            <CounterField
              label="Saudara Laki-laki Se-Ayah"
              value={ahliWaris.saudaraLakiSeAyah ?? 0}
              onChangeValue={(v) => onChange('saudaraLakiSeAyah', v)}
              disabled={saudaraSeayahBlocked}
              warning="Terhalang oleh Keturunan Laki, Ayah, atau Saudara Laki Kandung"
            />
            <CounterField
              label="Saudara Perempuan Se-Ayah"
              value={ahliWaris.saudaraPerempuanSeAyah ?? 0}
              onChangeValue={(v) => onChange('saudaraPerempuanSeAyah', v)}
              disabled={saudaraSeayahBlocked}
              warning="Terhalang oleh Keturunan Laki, Ayah, atau Saudara Laki Kandung"
            />

            <CounterField
              label="Saudara Laki-laki Se-Ibu"
              value={ahliWaris.saudaraLakiSeIbu ?? 0}
              onChangeValue={(v) => onChange('saudaraLakiSeIbu', v)}
              disabled={saudaraSeibuBlocked}
              warning="Terhalang oleh Keturunan, Ayah, atau Kakek"
            />
            <CounterField
              label="Saudara Perempuan Se-Ibu"
              value={ahliWaris.saudaraPerempuanSeIbu ?? 0}
              onChangeValue={(v) => onChange('saudaraPerempuanSeIbu', v)}
              disabled={saudaraSeibuBlocked}
              warning="Terhalang oleh Keturunan, Ayah, atau Kakek"
            />
          </div>
        )}

        {/* Tab 4: Kerabat Jauh */}
        {activeSubTab === 'kerabat' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            <CounterField
              label="Keponakan Laki-laki Kandung"
              value={ahliWaris.anakLakiSaudaraKandung ?? 0}
              onChangeValue={(v) => onChange('anakLakiSaudaraKandung', v)}
              disabled={keponakanKandungBlocked}
              warning={
                keponakanKandungBlocked
                  ? 'Terhalang oleh Keturunan Laki, Ayah, Kakek, atau Saudara Laki-laki'
                  : undefined
              }
            />
            <CounterField
              label="Keponakan Laki-laki Se-Ayah"
              value={ahliWaris.anakLakiSaudaraSeAyah ?? 0}
              onChangeValue={(v) => onChange('anakLakiSaudaraSeAyah', v)}
              disabled={keponakanSeayahBlocked}
              warning={
                keponakanSeayahBlocked
                  ? 'Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat'
                  : undefined
              }
            />
            <CounterField
              label="Paman Kandung Ayah"
              value={ahliWaris.pamanKandungAyah ?? 0}
              onChangeValue={(v) => onChange('pamanKandungAyah', v)}
              disabled={pamanKandungBlocked}
              warning={
                pamanKandungBlocked
                  ? 'Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat'
                  : undefined
              }
            />
            <CounterField
              label="Paman Se-Ayah"
              value={ahliWaris.pamanSeAyah ?? 0}
              onChangeValue={(v) => onChange('pamanSeAyah', v)}
              disabled={pamanSeayahBlocked}
              warning={
                pamanSeayahBlocked
                  ? 'Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat'
                  : undefined
              }
            />
            <CounterField
              label="Sepupu Laki-laki Kandung"
              value={ahliWaris.anakLakiPamanKandung ?? 0}
              onChangeValue={(v) => onChange('anakLakiPamanKandung', v)}
              disabled={sepupuKandungBlocked}
              warning={
                sepupuKandungBlocked
                  ? 'Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat'
                  : undefined
              }
            />
            <CounterField
              label="Sepupu Laki-laki Se-Ayah"
              value={ahliWaris.anakLakiPamanSeAyah ?? 0}
              onChangeValue={(v) => onChange('anakLakiPamanSeAyah', v)}
              disabled={sepupuSeayahBlocked}
              warning={
                sepupuSeayahBlocked
                  ? 'Terhalang oleh Ahli Waris Laki-laki yang Lebih Dekat'
                  : undefined
              }
            />
          </div>
        )}
      </div>

      {errors.istri && <span className="text-xs font-semibold text-red-600 text-center">{errors.istri}</span>}
      {errors.suami && <span className="text-xs font-semibold text-red-600 text-center">{errors.suami}</span>}

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-[#1E4632]/10 flex items-center justify-between gap-3">
        <Button variant="outline" size="md" className="min-w-[120px]" onClick={onBack}>
          Kembali
        </Button>
        <Button variant="primary" size="md" className="flex-1 sm:flex-none sm:min-w-[240px]" onClick={onNext}>
          Lanjutkan ke Ringkasan
        </Button>
      </div>
    </div>
  );
};
