'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
  title: React.ReactNode;
  children: React.ReactNode;
  isOpenDefault?: boolean;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, children, isOpenDefault = false }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <div className="border border-[#1E4632]/10 rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:shadow-sm">
      <button
        type="button"
        className="flex w-full items-center justify-between p-5 text-left font-medium text-[#1E4632] hover:bg-[#1E4632]/5 transition-colors focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold">{title}</span>
        <ChevronDown
          className={`h-5 w-5 text-[#1E4632]/60 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-[#C5A059]' : ''
          }`}
        />
      </button>
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[1000px] border-t border-[#1E4632]/5' : 'max-h-0'
        }`}
      >
        <div className="p-6 text-zinc-600 text-base leading-relaxed bg-[#F7F6F0]/50">
          {children}
        </div>
      </div>
    </div>
  );
};

interface AccordionProps {
  children: React.ReactNode;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ children, className = '' }) => {
  return <div className={`flex flex-col gap-4 ${className}`}>{children}</div>;
};
