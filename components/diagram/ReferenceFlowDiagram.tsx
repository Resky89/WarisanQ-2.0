'use client';

import React from 'react';

interface HeirNodeData {
  id: string;
  label: string;
  number: number;
  colorType: 'pewaris' | 'spouse' | 'descendant' | 'ancestor' | 'sibling' | 'extended';
  x: number;
  y: number;
}

const NODES: HeirNodeData[] = [
  // Level 0: Grandparents
  { id: 'ibuIbu', label: 'Ibunya Ibu', number: 21, colorType: 'ancestor', x: 290, y: 40 },
  { id: 'ibuAyah', label: 'Ibunya Ayah', number: 8, colorType: 'ancestor', x: 720, y: 40 },
  { id: 'ayahAyah', label: 'Ayahnya Ayah', number: 7, colorType: 'ancestor', x: 890, y: 40 },

  // Level 1: Parents / Uncles
  { id: 'ibu', label: 'Ibu', number: 6, colorType: 'ancestor', x: 290, y: 180 },
  { id: 'ayah', label: 'Ayah', number: 5, colorType: 'ancestor', x: 720, y: 180 },
  { id: 'pamanKandung', label: 'Paman Seayah Seibu', number: 15, colorType: 'extended', x: 1300, y: 180 },
  { id: 'pamanSeayah', label: 'Paman Seayah', number: 16, colorType: 'extended', x: 1460, y: 180 },

  // Level 2: Pewaris / Spouse / Sibling / Cousin
  { id: 'saudaraSeibu', label: 'Saudara Saudari Seibu', number: 22, colorType: 'sibling', x: 20, y: 320 },
  { id: 'istri', label: 'Istri', number: 3, colorType: 'spouse', x: 170, y: 320 },
  { id: 'suami', label: 'Suami', number: 4, colorType: 'spouse', x: 320, y: 320 },
  { id: 'pewaris', label: 'Pewaris', number: 0, colorType: 'pewaris', x: 480, y: 320 },
  { id: 'saudariKandung', label: 'Saudari Seayah Seibu', number: 10, colorType: 'sibling', x: 640, y: 320 },
  { id: 'saudaraKandung', label: 'Saudara Seayah Seibu', number: 9, colorType: 'sibling', x: 800, y: 320 },
  { id: 'saudaraSeayah', label: 'Saudara Seayah', number: 11, colorType: 'sibling', x: 960, y: 320 },
  { id: 'saudariSeayah', label: 'Saudari Seayah', number: 12, colorType: 'sibling', x: 1120, y: 320 },
  { id: 'sepupuKandung', label: 'Sepupu Laki-laki', number: 17, colorType: 'extended', x: 1300, y: 320 },
  { id: 'sepupuSeayah', label: 'Sepupu Laki-laki', number: 18, colorType: 'extended', x: 1460, y: 320 },

  // Level 3: Children / Nephews
  { id: 'anakPr', label: 'Anak Perempuan', number: 2, colorType: 'descendant', x: 390, y: 460 },
  { id: 'anakLaki', label: 'Anak Laki-laki', number: 1, colorType: 'descendant', x: 550, y: 460 },
  { id: 'keponakanKandung', label: 'Keponakan Laki-laki', number: 13, colorType: 'sibling', x: 800, y: 460 },
  { id: 'keponakanSeayah', label: 'Keponakan Laki-laki', number: 14, colorType: 'sibling', x: 960, y: 460 },

  // Level 4: Grandchildren
  { id: 'cucuPr', label: 'Cucu Perempuan', number: 20, colorType: 'descendant', x: 470, y: 600 },
  { id: 'cucuLaki', label: 'Cucu Laki-laki', number: 19, colorType: 'descendant', x: 630, y: 600 }
];

export const ReferenceFlowDiagram: React.FC = () => {
  const cardWidth = 130;
  const cardHeight = 50;

  const bgColors = {
    pewaris: 'bg-emerald-700 text-white font-extrabold border-emerald-800 shadow-sm',
    spouse: 'bg-amber-500 text-white font-bold border-amber-600 shadow-sm',
    descendant: 'bg-pink-400 text-white font-bold border-pink-500 shadow-sm',
    ancestor: 'bg-sky-400 text-white font-bold border-sky-500 shadow-sm',
    sibling: 'bg-[#66E13A]/20 text-[#212529] font-bold border-[#66E13A] shadow-sm',
    extended: 'bg-indigo-100 text-[#212529] font-bold border-indigo-200 shadow-sm',
  };

  return (
    <div className="w-full bg-white border border-zinc-200/80 rounded-3xl overflow-hidden shadow-inner flex flex-col p-6">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 items-center justify-center mb-6 pb-4 border-b border-zinc-100 text-xs font-semibold text-zinc-500">
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-emerald-700 border border-emerald-800"></span>
          <span>Pewaris</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-amber-500 border border-amber-600"></span>
          <span>Pasangan</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-sky-400 border border-sky-500"></span>
          <span>Leluhur (Ushul)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-[#66E13A]/30 border border-[#66E13A]"></span>
          <span>Saudara / Keturunan Samping (Hawasyi)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-pink-400 border border-pink-500"></span>
          <span>Keturunan (Furu')</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-indigo-100 border border-indigo-200"></span>
          <span>Paman / Sepupu</span>
        </div>
      </div>

      {/* Diagram Canvas Wrapper with custom scrollbar */}
      <div className="w-full overflow-x-auto relative scrollbar-thin">
        <div 
          className="relative mx-auto select-none" 
          style={{ width: '1620px', height: '670px' }}
        >
          {/* SVG Connection Lines */}
          <svg 
            className="absolute top-0 left-0 w-full h-full pointer-events-none" 
            style={{ zIndex: 0 }}
          >
            {/* Defs for arrow marker / custom styles if needed */}
            <defs>
              <marker
                id="dot"
                viewBox="0 0 10 10"
                refX="5"
                refY="5"
                markerWidth="4"
                markerHeight="4"
              >
                <circle cx="5" cy="5" r="4" fill="#212529" />
              </marker>
            </defs>

            {/* 1. ibunya ibu (21) -> ibu (6) */}
            <path d="M 355 90 L 355 180" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 2. ibu (6) -> saudara seibu (22) */}
            <path d="M 355 230 L 355 270 L 85 270 L 85 320" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 3. Bridge Ibu (6) & Ayah (5) to Pewaris & Kandung Siblings */}
            {/* Ibu (6) to bridge */}
            <path d="M 355 230 L 355 270" stroke="#212529" strokeWidth="2.5" fill="none" />
            {/* Ayah (5) to bridge */}
            <path d="M 785 230 L 785 270" stroke="#212529" strokeWidth="2.5" fill="none" />
            {/* Horizontal bridge line */}
            <path d="M 355 270 L 785 270" stroke="#212529" strokeWidth="2.5" fill="none" />
            
            {/* Vertical stem down to Pewaris */}
            <path d="M 545 270 L 545 320" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* Vertical stem down to Saudari Kandung (10) & Saudara Kandung (9) */}
            <path d="M 705 270 L 705 320" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 865 270 L 865 320" stroke="#212529" strokeWidth="2.5" fill="none" />
            
            {/* 4. saudara kandung (9) -> keponakan kandung (13) */}
            <path d="M 865 370 L 865 460" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 5. Ayah (5) to saudara seayah (11) & saudari seayah (12) */}
            <path d="M 785 270 L 1185 270" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 1025 270 L 1025 320" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 1185 270 L 1185 320" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 6. saudara seayah (11) -> keponakan seayah (14) */}
            <path d="M 1025 370 L 1025 460" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 7. Grandparents (7 & 8) -> Ayah (5) */}
            <path d="M 545 90 L 545 120 L 785 120 L 785 90" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 665 120 L 665 150" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 8. Ayahnya Ayah (7) -> Paman Kandung (15) & Paman Seayah (16) */}
            <path d="M 785 120 L 1525 120" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 1365 120 L 1365 180" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 1525 120 L 1525 180" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 9. Paman Kandung (15) -> Sepupu Kandung (17) */}
            <path d="M 1365 230 L 1365 320" stroke="#212529" strokeWidth="2.5" fill="none" />
            {/* 10. Paman Seayah (16) -> Sepupu Seayah (18) */}
            <path d="M 1525 230 L 1525 320" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 11. Spouses horizontal links */}
            <path d="M 300 345 L 320 345" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 450 345 L 480 345" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 12. Pewaris -> Children */}
            <path d="M 545 370 L 545 410" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 455 410 L 615 410" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 455 410 L 455 460" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 615 410 L 615 460" stroke="#212529" strokeWidth="2.5" fill="none" />

            {/* 13. Anak Laki (1) -> Grandchildren */}
            <path d="M 615 510 L 615 550" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 535 550 L 695 550" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 535 550 L 535 600" stroke="#212529" strokeWidth="2.5" fill="none" />
            <path d="M 695 550 L 695 600" stroke="#212529" strokeWidth="2.5" fill="none" />
          </svg>

          {/* HTML Cards positioned absolutely on top */}
          {NODES.map((node) => {
            const isPewaris = node.colorType === 'pewaris';
            return (
              <div
                key={node.id}
                className="absolute flex flex-col items-center pt-3"
                style={{ 
                  left: `${node.x}px`, 
                  top: `${node.y}px`, 
                  width: `${cardWidth}px`, 
                  height: `${cardHeight + 15}px`,
                  zIndex: isPewaris ? 10 : 5
                }}
              >
                {/* Red Number Circle */}
                {node.number > 0 && (
                  <div className="absolute top-0 z-20 flex items-center justify-center w-6 h-6 bg-red-600 text-white font-black text-[10px] rounded-full border-2 border-white shadow-sm">
                    {node.number}
                  </div>
                )}

                {/* Inner Card */}
                <div 
                  className={`w-full h-[48px] rounded-xl border text-center text-[10px] font-bold tracking-wide uppercase px-2 flex items-center justify-center leading-snug transition-transform duration-300 hover:scale-105 select-none ${bgColors[node.colorType]}`}
                >
                  <span>{node.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ReferenceFlowDiagram;
