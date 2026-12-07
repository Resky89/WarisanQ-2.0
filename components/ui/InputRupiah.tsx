'use client';

import React, { useEffect, useState, useId } from 'react';

interface InputRupiahProps {
  id?: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  error?: string;
  placeholder?: string;
  helperText?: React.ReactNode;
  disabled?: boolean;
}

export const InputRupiah: React.FC<InputRupiahProps> = ({
  id,
  label,
  value,
  onChange,
  error,
  placeholder = '0',
  helperText,
  disabled = false,
}) => {
  const fallbackId = useId();
  const inputId = id || fallbackId;

  // Local state to manage the formatted string display
  const [inputValue, setInputValue] = useState('');

  // Helper to format number to IDR string without Rp prefix
  const formatNumber = (num: number): string => {
    if (!num) return '';
    return num.toLocaleString('id-ID');
  };

  // Sync internal display value when prop value changes
  useEffect(() => {
    const formatted = formatNumber(value);
    setInputValue(formatted);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    
    // Remove all non-digits
    const cleanVal = rawVal.replace(/\D/g, '');
    const numVal = cleanVal ? parseInt(cleanVal, 10) : 0;

    // Trigger state change in parent with raw number
    onChange(numVal);

    // Update local string display
    setInputValue(cleanVal ? numVal.toLocaleString('id-ID') : '');
  };

  return (
    <div className="flex flex-col w-full gap-1.5">
      <label htmlFor={inputId} className="text-xs sm:text-sm font-semibold text-[#1E4632]">{label}</label>
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-xs font-mono text-[#1E4632]/65 font-semibold select-none">
          Rp
        </span>
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          disabled={disabled}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full pl-10 pr-3.5 py-2.5 rounded-lg border font-mono tabular-nums font-semibold text-sm text-[#1B2921] placeholder-zinc-400 transition-colors duration-150 focus:outline-none focus:ring-2 ${
            error
              ? 'border-red-500 focus:ring-red-500/20 bg-red-50/10'
              : 'border-[#1E4632]/15 focus:border-[#1E4632] focus:ring-[#1E4632]/10 bg-white'
          } ${disabled ? 'bg-zinc-100 border-zinc-200 text-zinc-500 cursor-not-allowed' : ''}`}
        />
      </div>
      {error && <span className="text-xs font-medium text-red-500">{error}</span>}
      {!error && helperText && <span className="text-[11px] leading-snug text-zinc-500 font-medium">{helperText}</span>}
    </div>
  );
};
