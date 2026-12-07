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
    <div className="w-full py-1">
      {/* Centered Visual Stepper */}
      <div className="flex items-center justify-between relative max-w-lg mx-auto px-4">
        {/* Progress connecting lines */}
        <div className="absolute top-[16px] left-[40px] right-[40px] h-[2px] bg-[#1E4632]/12 z-0">
          <div
            className="h-full bg-[#C5A059] transition-all duration-300"
            style={{ width: `${((Math.min(currentStep, 4) - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
        </div>

        {/* Steps badges & labels */}
        {steps.map((step) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-1.5">
              {/* Star Badge */}
              <RubElHizbBadge
                value={isCompleted ? <Check className="h-4 w-4 text-white" /> : step.id}
                active={isActive}
                completed={isCompleted}
                size="sm"
              />

              {/* Step Label */}
              <span
                className={`text-xs font-semibold select-none transition-colors duration-200 ${
                  isActive
                    ? 'text-[#1E4632]'
                    : isCompleted
                    ? 'text-[#1E4632]/80'
                    : 'text-[#1E4632]/40'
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
