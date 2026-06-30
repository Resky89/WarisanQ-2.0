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
  category?: string;
}

export const CustomHeirNode: React.FC<{ data: CustomNodeData }> = ({ data }) => {
  const { label, portion, share, count, isBlocked = false, blockedBy, isDeceased = false, category } = data;

  if (isDeceased) {
    return (
      <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#1E4632] text-[#F7F6F0] border-2 border-[#C5A059] min-w-[150px] shadow-sm select-none">
        <Handle type="source" position={Position.Bottom} id="bottom-source" className="w-2 h-2 bg-[#C5A059]" />
        <Handle type="source" position={Position.Left} id="left-source" className="w-2 h-2 bg-[#C5A059]" />
        <Handle type="source" position={Position.Right} id="right-source" className="w-2 h-2 bg-[#C5A059]" />
        <Handle type="source" position={Position.Top} id="top-source" className="w-2 h-2 bg-[#C5A059]" />
        <Handle type="target" position={Position.Bottom} id="bottom-target" className="w-2 h-2 bg-[#C5A059] opacity-0" />
        <Handle type="target" position={Position.Left} id="left-target" className="w-2 h-2 bg-[#C5A059] opacity-0" />
        <Handle type="target" position={Position.Right} id="right-target" className="w-2 h-2 bg-[#C5A059] opacity-0" />
        <Handle type="target" position={Position.Top} id="top-target" className="w-2 h-2 bg-[#C5A059] opacity-0" />
        <span className="text-xl mb-1 text-[#C5A059]">۞</span>
        <span className="text-sm font-bold">Pewaris</span>
        <span className="text-[10px] text-[#C5A059] font-extrabold uppercase tracking-wider">
          (Almarhum/ah)
        </span>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="flex flex-col p-4 rounded-2xl bg-zinc-50/10 border-2 border-dashed border-zinc-200/50 min-w-[200px] shadow-xs opacity-35 select-none">
        <Handle type="target" position={Position.Top} id="top-target" className="w-2 h-2 bg-zinc-300" />
        <Handle type="target" position={Position.Left} id="left-target" className="w-2 h-2 bg-zinc-300" />
        <Handle type="target" position={Position.Right} id="right-target" className="w-2 h-2 bg-zinc-300" />
        <Handle type="target" position={Position.Bottom} id="bottom-target" className="w-2 h-2 bg-zinc-300" />
        
        {/* Node Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-zinc-400 leading-tight">
              {label}
            </span>
            <span className="text-[10px] text-zinc-300 font-semibold mt-0.5">
              Tidak Hadir
            </span>
          </div>
        </div>
        
        <Handle type="source" position={Position.Bottom} id="bottom-source" className="w-2 h-2 bg-zinc-300" />
        <Handle type="source" position={Position.Left} id="left-source" className="w-2 h-2 bg-zinc-300" />
        <Handle type="source" position={Position.Right} id="right-source" className="w-2 h-2 bg-zinc-300" />
        <Handle type="source" position={Position.Top} id="top-source" className="w-2 h-2 bg-zinc-300" />
      </div>
    );
  }

  if (isBlocked) {
    return (
      <div className="flex flex-col p-4 rounded-2xl bg-zinc-50 border-2 border-dashed border-[#dc2626]/40 min-w-[200px] shadow-sm opacity-80 select-none">
        <Handle type="target" position={Position.Top} id="top-target" className="w-2 h-2 bg-red-400" />
        <Handle type="target" position={Position.Left} id="left-target" className="w-2 h-2 bg-red-400" />
        <Handle type="target" position={Position.Right} id="right-target" className="w-2 h-2 bg-red-400" />
        <Handle type="target" position={Position.Bottom} id="bottom-target" className="w-2 h-2 bg-red-400" />
        
        {/* Node Header */}
        <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2 mb-2">
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight text-zinc-500">
              {label}
            </span>
            <span className="text-[10px] text-zinc-400 font-semibold mt-0.5">
              {count} Orang
            </span>
          </div>
        </div>

        {/* Node Body (Shares) */}
        <div className="flex flex-col gap-1">
          <div className="text-[10px] text-[#dc2626] font-bold leading-tight">
            Mahjub (Terhalang)
            {blockedBy && <span className="block font-medium text-zinc-400 mt-0.5">oleh: {blockedBy}</span>}
          </div>
        </div>

        <Handle type="source" position={Position.Bottom} id="bottom-source" className="w-2 h-2 bg-red-400" />
        <Handle type="source" position={Position.Left} id="left-source" className="w-2 h-2 bg-red-400" />
        <Handle type="source" position={Position.Right} id="right-source" className="w-2 h-2 bg-red-400" />
        <Handle type="source" position={Position.Top} id="top-source" className="w-2 h-2 bg-red-400" />
      </div>
    );
  }

  // Active styles based on relationship category
  const activeStyles: Record<string, string> = {
    spouse: 'bg-[#8B6914] text-white border-[#8B6914] hover:shadow-md',
    descendant: 'bg-rose-700 text-white border-rose-800 hover:shadow-md',
    ancestor: 'bg-emerald-600 text-white border-emerald-700 hover:shadow-md',
    sibling: 'bg-[#8B6914]/15 text-[#1E4632] border-[#8B6914]/30 hover:border-[#8B6914] hover:shadow-md',
    extended: 'bg-indigo-50 text-[#1B2921]/80 border-indigo-200/60 hover:border-indigo-300 hover:shadow-md',
  };

  const isDarkCategory = category && ['spouse', 'descendant', 'ancestor'].includes(category);
  const styleClass = activeStyles[category || ''] || 'bg-white text-[#1E4632] border-[#1E4632]/15 hover:border-[#8B6914] hover:shadow-md';

  return (
    <div
      className={`flex flex-col p-4 rounded-2xl min-w-[200px] border-2 shadow-sm transition-all duration-300 select-none ${styleClass}`}
    >
      <Handle type="target" position={Position.Top} id="top-target" className="w-2 h-2 bg-[#C5A059]" />
      <Handle type="target" position={Position.Left} id="left-target" className="w-2 h-2 bg-[#C5A059]" />
      <Handle type="target" position={Position.Right} id="right-target" className="w-2 h-2 bg-[#C5A059]" />
      <Handle type="target" position={Position.Bottom} id="bottom-target" className="w-2 h-2 bg-[#C5A059]" />
      
      {/* Node Header */}
      <div className={`flex items-start justify-between gap-2 border-b pb-2 mb-2 ${isDarkCategory ? 'border-white/10' : 'border-zinc-100'}`}>
        <div className="flex flex-col">
          <span className={`text-sm font-bold leading-tight ${isDarkCategory ? 'text-white' : 'text-[#1E4632]'}`}>
            {label}
          </span>
          <span className={`text-[10px] font-semibold mt-0.5 ${isDarkCategory ? 'text-zinc-200' : 'text-zinc-400'}`}>
            {count} Orang
          </span>
        </div>
        
        {/* Fraction Portion */}
        <span className={`px-2.5 py-0.5 rounded-lg text-xs font-black ${
          isDarkCategory 
            ? 'bg-white/20 text-white border border-white/20' 
            : 'bg-[#8B6914]/15 text-[#8B6914]'
        }`}>
          {portion}
        </span>
      </div>

      {/* Node Body (Shares) */}
      <div className="flex flex-col gap-0.5">
        <span className={`text-[10px] font-medium ${isDarkCategory ? 'text-zinc-200' : 'text-zinc-400'}`}>
          Bagian per Orang:
        </span>
        <span className={`text-sm font-extrabold ${isDarkCategory ? 'text-[#E2C78D]' : 'text-[#1E4632]'}`}>
          {share}
        </span>
      </div>

      <Handle type="source" position={Position.Bottom} id="bottom-source" className="w-2 h-2 bg-[#C5A059]" />
      <Handle type="source" position={Position.Left} id="left-source" className="w-2 h-2 bg-[#C5A059]" />
      <Handle type="source" position={Position.Right} id="right-source" className="w-2 h-2 bg-[#C5A059]" />
      <Handle type="source" position={Position.Top} id="top-source" className="w-2 h-2 bg-[#C5A059]" />
    </div>
  );
};

CustomHeirNode.displayName = 'CustomHeirNode';
export default CustomHeirNode;
