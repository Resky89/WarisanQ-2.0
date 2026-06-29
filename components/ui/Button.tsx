'use client';

import * as React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', fullWidth = false, children, ...props }, ref) => {
    const baseStyle =
      'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary: 'bg-[#1E4632] text-[#F7F6F0] hover:bg-[#153224] focus:ring-[#1E4632] active:scale-98 font-semibold shadow-sm',
      secondary: 'bg-[#C5A059] text-[#1E4632] hover:bg-[#b08d4b] hover:text-[#F7F6F0] focus:ring-[#C5A059] active:scale-98 font-semibold shadow-sm',
      outline:
        'border border-[#1E4632] text-[#1E4632] hover:bg-[#1E4632]/5 focus:ring-[#1E4632] bg-transparent',
      ghost: 'text-[#1E4632] hover:bg-[#1E4632]/5 focus:ring-[#1E4632] bg-transparent',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const widthStyle = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
