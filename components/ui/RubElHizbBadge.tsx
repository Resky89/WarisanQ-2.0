'use client';

import React from 'react';

interface RubElHizbBadgeProps {
  value: React.ReactNode;
  active?: boolean;
  completed?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const RubElHizbBadge: React.FC<RubElHizbBadgeProps> = ({
  value,
  active = false,
  completed = false,
  className = '',
  size = 'md',
}) => {
  // Styles based on active and completed states
  const getBadgeColors = () => {
    if (active) {
      return 'bg-[#66E13A] text-[#212529] font-bold';
    }
    if (completed) {
      return 'bg-[#212529] text-white';
    }
    return 'bg-zinc-200 text-[#212529]/60';
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-sm rounded-sm',
    md: 'w-11 h-11 text-base rounded-md',
    lg: 'w-14 h-14 text-xl rounded-lg',
  };

  return (
    <div className={`relative flex items-center justify-center select-none ${sizeClasses[size]} ${className}`}>
      {/* Overlapping rotated squares creating the 8-pointed star */}
      <div className={`absolute inset-0 transition-all duration-300 rotate-0 ${getBadgeColors()}`}></div>
      <div className={`absolute inset-0 transition-all duration-300 rotate-45 ${getBadgeColors()}`}></div>

      {/* Actual content centered */}
      <span className="relative z-10 flex items-center justify-center font-bold">
        {value}
      </span>
    </div>
  );
};
