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
  { id: 'ayah', label: 'Ayah', number: 5, colorType: 'ancestor', x: 805, y: 180 },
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
    pewaris: 'bg-[#1E4632] text-white font-extrabold border-[#1E4632] shadow-sm',
    spouse: 'bg-[#C5A059] text-white font-bold border-[#C5A059] shadow-sm',
    descendant: 'bg-rose-700 text-white font-bold border-rose-800 shadow-sm',
    ancestor: 'bg-emerald-600 text-white font-bold border-emerald-700 shadow-sm',
    sibling: 'bg-[#C5A059]/15 text-[#1E4632] font-semibold border-[#C5A059]/30 shadow-sm',
    extended: 'bg-indigo-50 text-[#1B2921]/80 border-indigo-200/60 shadow-sm',
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 items-center justify-center mb-8 text-xs font-semibold text-zinc-500">
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-[#1E4632] border border-[#1E4632]"></span>
          <span>Pewaris</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-[#C5A059] border border-[#C5A059]"></span>
          <span>Pasangan</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-emerald-600 border border-emerald-700"></span>
          <span>Leluhur (Ushul)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-[#C5A059]/30 border border-[#C5A059]/40"></span>
          <span>Saudara / Keturunan Samping (Hawasyi)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-rose-700 border border-rose-800"></span>
          <span>Keturunan (Furu')</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-indigo-50 border border-indigo-200/60"></span>
          <span>Paman / Sepupu</span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="w-full relative overflow-visible">
        <svg 
          viewBox="0 0 1620 670" 
          className="w-full h-auto select-none overflow-visible"
        >
          {/* SVG Connection Lines */}
          <g>
            {/* 1. ibunya ibu (21) -> ibu (6) */}
            <path d="M 355 100 L 355 180" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 2. ibu (6) -> saudara seibu (22) */}
            <path d="M 355 240 L 355 295 L 85 295 L 85 320" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 3. Bridge Ibu (6) & Ayah (5) to Pewaris & Kandung Siblings */}
            {/* Parents Bridge */}
            <path d="M 355 240 L 355 270 L 870 270 L 870 240" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            
            {/* Stem from Parents Bridge to Kandung split */}
            <path d="M 612.5 270 L 612.5 295" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            
            {/* Kandung Split line & drops */}
            <path d="M 545 295 L 865 295" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 545 295 L 545 332" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 705 295 L 705 320" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 865 295 L 865 320" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            
            {/* 4. saudara kandung (9) -> keponakan kandung (13) */}
            <path d="M 865 380 L 865 460" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 5. Ayah (5) to saudara seayah (11) & saudari seayah (12) */}
            {/* Vertical stem from Ayah bottom (870, 270) down to y: 295 */}
            <path d="M 870 270 L 870 295" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            {/* Seayah Split line & drops */}
            <path d="M 870 295 L 1185 295" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 1025 295 L 1025 320" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 1185 295 L 1185 320" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 6. saudara seayah (11) -> keponakan seayah (14) */}
            <path d="M 1025 380 L 1025 460" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 7. Grandparents (7 & 8) -> Ayah (5) & Uncles (15 & 16) */}
            {/* Horizontal line between Ibunya Ayah (8), Ayahnya Ayah (7), and Uncles */}
            <path d="M 785 100 L 785 110 L 955 110 L 955 100" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 870 110 L 870 180" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 870 110 L 1525 110" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 1365 110 L 1365 180" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 1525 110 L 1525 180" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 9. Paman Kandung (15) -> Sepupu Kandung (17) */}
            <path d="M 1365 240 L 1365 320" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            {/* 10. Paman Seayah (16) -> Sepupu Seayah (18) */}
            <path d="M 1525 240 L 1525 320" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 11. Spouses horizontal links */}
            <path d="M 300 356 L 320 356" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 450 356 L 480 356" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 12. Pewaris -> Children */}
            <path d="M 545 380 L 545 420" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 455 420 L 615 420" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 455 420 L 455 460" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 615 420 L 615 460" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />

            {/* 13. Anak Laki (1) -> Grandchildren */}
            <path d="M 615 520 L 615 560" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 535 560 L 695 560" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 535 560 L 535 600" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
            <path d="M 695 560 L 695 600" stroke="#1E4632" strokeWidth="2" strokeOpacity="0.4" fill="none" />
          </g>

          {/* HTML Cards rendered natively inside the SVG using foreignObject */}
          {NODES.map((node) => (
            <foreignObject
              key={node.id}
              x={node.x}
              y={node.y}
              width={cardWidth}
              height={cardHeight + 20}
              className="overflow-visible"
            >
              <div className="flex flex-col items-center pt-3 w-full h-full relative overflow-visible animate-none">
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
            </foreignObject>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default ReferenceFlowDiagram;
