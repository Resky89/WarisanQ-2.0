'use client';

import React from 'react';
import { Handle, Position } from '@xyflow/react';

interface CustomNodeData {
  label: string;
  portion: string;
  share: string;
  count: number;
  isBlocked?: boolean;
  blockedBy?: string;
  isDeceased?: boolean;
}

export const CustomHeirNode: React.FC<{ data: CustomNodeData }> = ({ data }) => {
  const { label, portion, share, count, isBlocked = false, blockedBy, isDeceased = false } = data;

  if (isDeceased) {
    return (
      <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#1E4632] text-[#F7F6F0] border-2 border-[#C5A059] min-w-[150px] shadow-sm select-none">
        <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-[#C5A059]" />
        <span className="text-xl mb-1 text-[#C5A059]">۞</span>
        <span className="text-sm font-bold">Pewaris</span>
        <span className="text-[10px] text-[#C5A059] font-extrabold uppercase tracking-wider">
          (Almarhum/ah)
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col p-4 rounded-2xl bg-white min-w-[200px] border-2 shadow-sm transition-all duration-300 select-none ${
        isBlocked
          ? 'border-dashed border-[#1E4632]/20 bg-zinc-50 opacity-60'
          : 'border-[#1E4632]/15 hover:border-[#8B6914] hover:shadow-md'
      }`}
    >
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-[#1E4632]" />
      
      {/* Node Header */}
      <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2 mb-2">
        <div className="flex flex-col">
          <span className={`text-sm font-bold leading-tight ${isBlocked ? 'text-zinc-500' : 'text-[#1E4632]'}`}>
            {label}
          </span>
          <span className="text-[10px] text-zinc-400 font-semibold mt-0.5">
            {count} Orang
          </span>
        </div>
        
        {/* Fraction Portion */}
        {!isBlocked && (
          <span className="px-2.5 py-0.5 rounded-lg bg-[#8B6914]/15 text-[#8B6914] text-xs font-black">
            {portion}
          </span>
        )}
      </div>

      {/* Node Body (Shares) */}
      <div className="flex flex-col gap-1">
        {isBlocked ? (
          <div className="text-[10px] text-red-500 font-bold leading-tight">
            Mahjub (Terhalang)
            {blockedBy && <span className="block font-medium text-zinc-400 mt-0.5">oleh: {blockedBy}</span>}
          </div>
        ) : (
          <div className="flex flex-col">
            <span className="text-xs text-zinc-400 font-medium">Bagian per Orang:</span>
            <span className="text-sm font-extrabold text-[#1E4632]">{share}</span>
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-[#1E4632]" />
    </div>
  );
};

CustomHeirNode.displayName = 'CustomHeirNode';
export default CustomHeirNode;
