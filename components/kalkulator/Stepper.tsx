'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { RubElHizbBadge } from '../ui/RubElHizbBadge';

interface StepperProps {
  currentStep: number;
}

interface StepItem {
  id: number;
  label: string;
}

export const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  const steps: StepItem[] = [
    { id: 1, label: 'Info Umum' },
    { id: 2, label: 'Harta' },
    { id: 3, label: 'Keluarga' },
    { id: 4, label: 'Ringkasan' },
  ];

  return (
    <div className="w-full py-6">
      {/* Visual Stepper */}
      <div className="flex items-center justify-between relative max-w-xl mx-auto px-4">
        {/* Progress connecting lines */}
        <div className="absolute top-[22px] left-[50px] right-[50px] h-[3px] bg-zinc-200 z-0">
          <div
            className="h-full bg-[#66E13A] transition-all duration-300"
            style={{ width: `${((Math.min(currentStep, 4) - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
        </div>

        {/* Steps badges & labels */}
        {steps.map((step) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-3">
              {/* Star Badge */}
              <RubElHizbBadge
                value={isCompleted ? <Check className="h-5 w-5 text-white" /> : step.id}
                active={isActive}
                completed={isCompleted}
                size="md"
              />

              {/* Step Label */}
              <span
                className={`text-sm font-semibold select-none transition-colors duration-200 ${
                  isActive
                    ? 'text-[#212529]'
                    : isCompleted
                    ? 'text-[#212529]/80'
                    : 'text-[#212529]/40'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
