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
      return 'bg-[#C5A059] text-[#1E4632] font-black shadow-[0_0_15px_rgba(197,160,89,0.3)]';
    }
    if (completed) {
      return 'bg-[#1E4632] text-white';
    }
    return 'bg-zinc-200 text-[#1B2921]/60';
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-sm rounded-sm',
    md: 'w-11 h-11 text-base rounded-md',
    lg: 'w-14 h-14 text-xl rounded-lg',
  };

  return (
    <div className={`relative flex items-center justify-center select-none ${sizeClasses[size]} ${className}`}>
      {/* Overlapping rotated squares creating the 8-pointed star inside a container */}
      <div className={`absolute inset-0 transition-transform duration-300 ${active ? 'animate-[spin_30s_linear_infinite]' : ''}`}>
        <div className={`absolute inset-0 transition-all duration-300 rotate-0 ${getBadgeColors()}`}></div>
        <div className={`absolute inset-0 transition-all duration-300 rotate-45 ${getBadgeColors()}`}></div>
      </div>

      {/* Actual content centered */}
      <span className="relative z-10 flex items-center justify-center font-bold">
        {value}
      </span>
    </div>
  );
};
