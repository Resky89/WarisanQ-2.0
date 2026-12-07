'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useKalkulatorWaris } from '@/hooks/useKalkulatorWaris';
import { Stepper } from '@/components/kalkulator/Stepper';
import { StepInformasiUmum } from '@/components/kalkulator/StepInformasiUmum';
import { StepInformasiHarta } from '@/components/kalkulator/StepInformasiHarta';
import { StepInformasiKeluarga } from '@/components/kalkulator/StepInformasiKeluarga';
import { StepRingkasan } from '@/components/kalkulator/StepRingkasan';

export default function KalkulatorWarisPage() {
  const router = useRouter();
  const {
    state,
    errors,
    isLoaded,
    maxWasiat,
    hartaBersih,
    updateGenderAndStatus,
    updateHarta,
    updateAhliWaris,
    nextStep,
    prevStep,
  } = useKalkulatorWaris();

  const handleSubmit = async () => {
    // Call the backend endpoint POST /api/faraidh
    const payload = {
      harta: state.harta,
      ahliWaris: state.ahliWaris,
    };

    const res = await fetch('/api/faraidh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await res.json();

    if (!res.ok || !result.success) {
      throw new Error(result.message || 'Gagal menghitung warisan');
    }

    // Store in sessionStorage to share with /hasil page
    sessionStorage.setItem('warisanq_input_ahli_waris', JSON.stringify(state.ahliWaris));
    sessionStorage.setItem('warisanq_result', JSON.stringify(result.data));

    // Redirect to hasil page
    router.push('/kalkulator-waris/hasil');
  };

  if (!isLoaded) {
    return (
      <div className="flex-1 w-full bg-[#F7F6F0] pt-28 pb-12 px-6 flex justify-center items-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#1E4632] border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full bg-[#F7F6F0] pt-24 pb-10 px-4 sm:px-6 lg:min-h-[100dvh] lg:pt-20 lg:pb-6 lg:flex lg:flex-col lg:justify-center">
      <div className="max-w-5xl mx-auto w-full flex flex-col gap-4">
        <h1 className="sr-only">Kalkulator Waris (Faraidh)</h1>

        {/* Centered Bismillah & Centered Stepper */}
        <div className="flex flex-col items-center gap-2.5">
          <span className="text-lg sm:text-xl text-[#1E4632]/70 select-none leading-none">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>
          <div className="w-full max-w-xl">
            <Stepper currentStep={state.currentStep} />
          </div>
        </div>

        {/* Single Architectural Form Surface (No nested cards inside) */}
        <div className="bg-white border border-[#1E4632]/12 rounded-2xl px-5 py-5 sm:px-8 sm:py-6 shadow-[0_12px_36px_-20px_rgba(30,70,50,0.14)]">
          {/* Conditional Step Rendering */}
          {state.currentStep === 1 && (
            <StepInformasiUmum
              gender={state.jenisKelaminPewaris}
              married={state.statusPernikahan}
              onChange={updateGenderAndStatus}
              onNext={nextStep}
              errors={errors}
            />
          )}

          {state.currentStep === 2 && (
            <StepInformasiHarta
              harta={state.harta}
              onChange={updateHarta}
              onNext={nextStep}
              onBack={prevStep}
              errors={errors}
              maxWasiat={maxWasiat}
              hartaBersih={hartaBersih}
            />
          )}

          {state.currentStep === 3 && (
            <StepInformasiKeluarga
              gender={state.jenisKelaminPewaris}
              married={state.statusPernikahan}
              ahliWaris={state.ahliWaris}
              onChange={updateAhliWaris}
              onNext={nextStep}
              onBack={prevStep}
              errors={errors}
            />
          )}

          {state.currentStep === 4 && (
            <StepRingkasan
              gender={state.jenisKelaminPewaris}
              married={state.statusPernikahan}
              harta={state.harta}
              ahliWaris={state.ahliWaris}
              hartaBersih={hartaBersih}
              onBack={prevStep}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </div>
    </div>
  );
}
