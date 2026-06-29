'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { HartaData, AhliWarisData } from '@/app/lib/faraidh/types';

export type Gender = 'laki-laki' | 'perempuan';

export interface KalkulatorState {
  jenisKelaminPewaris: Gender | null;
  statusPernikahan: boolean | null;
  harta: Required<HartaData>;
  ahliWaris: AhliWarisData;
  currentStep: number;
}

const defaultHarta: Required<HartaData> = {
  totalHarta: 0,
  hutang: 0,
  biayaPemakaman: 0,
  wasiat: 0,
};

const defaultAhliWaris: AhliWarisData = {
  suami: 0,
  istri: 0,
  anakLaki: 0,
  anakPerempuan: 0,
  cucuLakiDariAnakLaki: 0,
  cucuPerempuanDariAnakLaki: 0,
  ayah: 0,
  ibu: 0,
  kakekDariAyah: 0,
  nenekDariIbu: 0,
  nenekDariAyah: 0,
  saudaraLakiKandung: 0,
  saudaraPerempuanKandung: 0,
  saudaraLakiSeAyah: 0,
  saudaraPerempuanSeAyah: 0,
  saudaraLakiSeIbu: 0,
  saudaraPerempuanSeIbu: 0,
  anakLakiSaudaraKandung: 0,
  anakLakiSaudaraSeAyah: 0,
  pamanKandungAyah: 0,
  pamanSeAyah: 0,
  anakLakiPamanKandung: 0,
  anakLakiPamanSeAyah: 0,
};

export function useKalkulatorWaris() {
  const [state, setState] = useState<KalkulatorState>({
    jenisKelaminPewaris: null,
    statusPernikahan: null,
    harta: { ...defaultHarta },
    ahliWaris: { ...defaultAhliWaris },
    currentStep: 1,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from sessionStorage on mount
  useEffect(() => {
    const saved = sessionStorage.getItem('warisanq_kalkulator_state');
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load state', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to sessionStorage when state changes
  useEffect(() => {
    if (isLoaded) {
      sessionStorage.setItem('warisanq_kalkulator_state', JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const updateGenderAndStatus = useCallback((gender: Gender, married: boolean) => {
    setState((prev) => {
      const resetWaris = { ...defaultAhliWaris };
      // Pre-set spouse state based on gender & marital status
      if (married) {
        if (gender === 'laki-laki') {
          resetWaris.istri = 1;
        } else {
          resetWaris.suami = 1;
        }
      }
      return {
        ...prev,
        jenisKelaminPewaris: gender,
        statusPernikahan: married,
        ahliWaris: resetWaris,
      };
    });
    setErrors({});
  }, []);

  const updateHarta = useCallback((field: keyof HartaData, value: number) => {
    setState((prev) => ({
      ...prev,
      harta: {
        ...prev.harta,
        [field]: value,
      },
    }));
  }, []);

  const updateAhliWaris = useCallback((field: keyof AhliWarisData, value: number) => {
    setState((prev) => ({
      ...prev,
      ahliWaris: {
        ...prev.ahliWaris,
        [field]: value,
      },
    }));
  }, []);

  // Sisa harta sebelum wasiat: Harta Kotor - Hutang - Biaya Pemakaman
  const sisaSebelumWasiat = useMemo(() => {
    const sisa = state.harta.totalHarta - state.harta.hutang - state.harta.biayaPemakaman;
    return Math.max(0, sisa);
  }, [state.harta]);

  // Batas maksimum wasiat (1/3 dari sisa sebelum wasiat)
  const maxWasiat = useMemo(() => {
    return sisaSebelumWasiat / 3;
  }, [sisaSebelumWasiat]);

  // Harta bersih (siap dibagi / Al-Irst)
  const hartaBersih = useMemo(() => {
    const bersih = sisaSebelumWasiat - state.harta.wasiat;
    return Math.max(0, bersih);
  }, [sisaSebelumWasiat, state.harta.wasiat]);

  const validateStep = useCallback((step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!state.jenisKelaminPewaris) {
        newErrors.jenisKelaminPewaris = 'Jenis kelamin pewaris wajib dipilih';
      }
      if (state.statusPernikahan === null) {
        newErrors.statusPernikahan = 'Status pernikahan pewaris wajib dipilih';
      }
    } else if (step === 2) {
      if (state.harta.totalHarta <= 0) {
        newErrors.totalHarta = 'Total harta harus lebih besar dari Rp 0';
      }
      if (state.harta.totalHarta - state.harta.hutang - state.harta.biayaPemakaman < 0) {
        newErrors.harta = 'Harta tidak mencukupi untuk membayar hutang dan pemakaman';
      }
      if (state.harta.wasiat > maxWasiat) {
        newErrors.wasiat = `Wasiat tidak boleh melebihi 1/3 dari sisa harta (maks: Rp ${Math.floor(maxWasiat).toLocaleString('id-ID')})`;
      }
    } else if (step === 3) {
      // Validasi pasangan di step 3
      if (state.statusPernikahan) {
        if (state.jenisKelaminPewaris === 'laki-laki' && (state.ahliWaris.istri ?? 0) <= 0) {
          newErrors.istri = 'Jumlah istri harus minimal 1 orang jika berstatus menikah';
        }
        if (state.jenisKelaminPewaris === 'laki-laki' && (state.ahliWaris.istri ?? 0) > 4) {
          newErrors.istri = 'Dalam syariat Islam, jumlah istri maksimal 4 orang';
        }
        if (state.jenisKelaminPewaris === 'perempuan' && (state.ahliWaris.suami ?? 0) !== 1) {
          newErrors.suami = 'Jumlah suami harus tepat 1 orang jika berstatus menikah';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [state, maxWasiat]);

  const setStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, currentStep: step }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => {
      if (validateStep(prev.currentStep)) {
        return { ...prev, currentStep: Math.min(prev.currentStep + 1, 4) };
      }
      return prev;
    });
  }, [validateStep]);

  const prevStep = useCallback(() => {
    setState((prev) => ({ ...prev, currentStep: Math.max(prev.currentStep - 1, 1) }));
    setErrors({});
  }, []);

  const reset = useCallback(() => {
    setState({
      jenisKelaminPewaris: null,
      statusPernikahan: null,
      harta: { ...defaultHarta },
      ahliWaris: { ...defaultAhliWaris },
      currentStep: 1,
    });
    setErrors({});
    sessionStorage.removeItem('warisanq_kalkulator_state');
  }, []);

  return {
    state,
    errors,
    isLoaded,
    sisaSebelumWasiat,
    maxWasiat,
    hartaBersih,
    updateGenderAndStatus,
    updateHarta,
    updateAhliWaris,
    setStep,
    nextStep,
    prevStep,
    reset,
  };
}
