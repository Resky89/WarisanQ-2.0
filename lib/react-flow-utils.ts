import type { PenerimaWarisan, AhliWarisData } from '@/app/lib/faraidh/types';

interface FlowNode {
  id: string;
  type: string;
  data: {
    label: string;
    portion: string;
    share: string;
    count: number;
    isBlocked?: boolean;
    blockedBy?: string;
    isDeceased?: boolean;
    category?: string;
  };
  position: { x: number; y: number };
}

interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  type?: string;
  animated?: boolean;
  style?: React.CSSProperties;
}

// Pre-defined layout grid coordinates relative to Pewaris (480, 300)
const POSITION_MAP: Record<string, { x: number; y: number }> = {
  pewaris: { x: 480, y: 300 },
  
  // Spouse
  suami: { x: 240, y: 300 },
  istri: { x: 0, y: 300 },
  
  // Parents
  ayah: { x: 600, y: 150 },
  ibu: { x: 240, y: 150 },
  
  // Grandparents
  kakekDariAyah: { x: 720, y: 0 },
  nenekDariAyah: { x: 480, y: 0 },
  nenekDariIbu: { x: 240, y: 0 },
  
  // Children
  anakLaki: { x: 600, y: 450 },
  anakPerempuan: { x: 360, y: 450 },
  
  // Grandchildren
  cucuLakiDariAnakLaki: { x: 720, y: 600 },
  cucuPerempuanDariAnakLaki: { x: 480, y: 600 },
  
  // Siblings
  saudaraLakiKandung: { x: 960, y: 300 },
  saudaraPerempuanKandung: { x: 720, y: 300 },
  saudaraLakiSeAyah: { x: 1200, y: 300 },
  saudaraPerempuanSeAyah: { x: 1440, y: 300 },
  saudaraLakiSeIbu: { x: -240, y: 300 },
  saudaraPerempuanSeIbu: { x: -480, y: 300 },

  // Asabah Jauh
  anakLakiSaudaraKandung: { x: 960, y: 450 },
  anakLakiSaudaraSeAyah: { x: 1200, y: 450 },
  pamanKandungAyah: { x: 960, y: 150 },
  pamanSeAyah: { x: 1200, y: 150 },
  anakLakiPamanKandung: { x: 1440, y: 150 },
  anakLakiPamanSeAyah: { x: 1680, y: 150 },
};

// Map input field key to human readable names & parent node for edge connection
const WARIS_META: Record<string, { label: string; parent: string; category: string }> = {
  suami: { label: 'Suami', parent: 'pewaris', category: 'spouse' },
  istri: { label: 'Istri', parent: 'pewaris', category: 'spouse' },
  anakLaki: { label: 'Anak Laki-laki', parent: 'pewaris', category: 'descendant' },
  anakPerempuan: { label: 'Anak Perempuan', parent: 'pewaris', category: 'descendant' },
  cucuLakiDariAnakLaki: { label: 'Cucu Laki-laki d/ Anak Laki', parent: 'anakLaki', category: 'descendant' },
  cucuPerempuanDariAnakLaki: { label: 'Cucu Perempuan d/ Anak Laki', parent: 'anakLaki', category: 'descendant' },
  ayah: { label: 'Ayah Kandung', parent: 'pewaris', category: 'ancestor' },
  ibu: { label: 'Ibu Kandung', parent: 'pewaris', category: 'ancestor' },
  kakekDariAyah: { label: 'Kakek (Ayah dari Ayah)', parent: 'ayah', category: 'ancestor' },
  nenekDariIbu: { label: 'Nenek dari Ibu', parent: 'ibu', category: 'ancestor' },
  nenekDariAyah: { label: 'Nenek dari Ayah', parent: 'ayah', category: 'ancestor' },
  
  // Siblings chained horizontally from left to right (Pewaris is the central anchor x=480)
  saudaraPerempuanKandung: { label: 'Saudara Perempuan Kandung', parent: 'pewaris', category: 'sibling' },
  saudaraLakiKandung: { label: 'Saudara Laki-laki Kandung', parent: 'saudaraPerempuanKandung', category: 'sibling' },
  saudaraLakiSeAyah: { label: 'Saudara Laki-laki Se-Ayah', parent: 'saudaraLakiKandung', category: 'sibling' },
  saudaraPerempuanSeAyah: { label: 'Saudara Perempuan Se-Ayah', parent: 'saudaraLakiSeAyah', category: 'sibling' },
  saudaraLakiSeIbu: { label: 'Saudara Laki-laki Se-Ibu', parent: 'pewaris', category: 'sibling' },
  saudaraPerempuanSeIbu: { label: 'Saudara Perempuan Se-Ibu', parent: 'saudaraLakiSeIbu', category: 'sibling' },
  
  // Nephews (connected vertically below their parents)
  anakLakiSaudaraKandung: { label: 'Anak Laki Saudara Kandung', parent: 'saudaraLakiKandung', category: 'sibling' },
  anakLakiSaudaraSeAyah: { label: 'Anak Laki Saudara Se-Ayah', parent: 'saudaraLakiSeAyah', category: 'sibling' },
  
  // Uncles & Cousins (chained horizontally from Ayah x=600)
  pamanKandungAyah: { label: 'Paman Kandung Ayah', parent: 'ayah', category: 'extended' },
  pamanSeAyah: { label: 'Paman Se-Ayah', parent: 'pamanKandungAyah', category: 'extended' },
  anakLakiPamanKandung: { label: 'Anak Laki Paman Kandung', parent: 'pamanSeAyah', category: 'extended' },
  anakLakiPamanSeAyah: { label: 'Anak Laki Paman Se-Ayah', parent: 'anakLakiPamanKandung', category: 'extended' },
};

// Robust search terms for finding the recipient in the calculator response list
const SEARCH_PATTERNS: Record<string, string[]> = {
  suami: ['suami'],
  istri: ['istri'],
  anakLaki: ['anak laki-laki'],
  anakPerempuan: ['anak perempuan'],
  cucuLakiDariAnakLaki: ['cucu laki-laki'],
  cucuPerempuanDariAnakLaki: ['cucu perempuan'],
  ayah: ['ayah'],
  ibu: ['ibu'],
  kakekDariAyah: ['kakek (ayah dari ayah)', 'kakek'],
  nenekDariIbu: ['nenek dari ibu', 'nenek (2 orang)'],
  nenekDariAyah: ['nenek dari ayah', 'nenek (2 orang)'],
  saudaraLakiKandung: ['saudara laki-laki kandung', 'saudara laki kandung'],
  saudaraPerempuanKandung: ['saudara perempuan kandung'],
  saudaraLakiSeAyah: ['saudara laki-laki se-ayah', 'saudara laki se-ayah'],
  saudaraPerempuanSeAyah: ['saudara perempuan se-ayah'],
  saudaraLakiSeIbu: ['saudara se-ibu', 'saudara laki-laki se-ibu'],
  saudaraPerempuanSeIbu: ['saudara se-ibu', 'saudara perempuan se-ibu'],
  anakLakiSaudaraKandung: ['anak laki saudara kandung', 'anak laki sdr kandung'],
  anakLakiSaudaraSeAyah: ['anak laki saudara se-ayah', 'anak laki sdr se-ayah'],
  pamanKandungAyah: ['paman kandung ayah'],
  pamanSeAyah: ['paman se-ayah'],
  anakLakiPamanKandung: ['anak laki paman kandung'],
  anakLakiPamanSeAyah: ['anak laki paman se-ayah'],
};

export function buildFlowData(
  ahliWarisInput: AhliWarisData,
  penerimaList: PenerimaWarisan[]
): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];

  // 1. Add Deceased Pewaris Node
  nodes.push({
    id: 'pewaris',
    type: 'customHeir',
    data: {
      label: 'Pewaris',
      portion: '',
      share: '',
      count: 0,
      isDeceased: true,
    },
    position: POSITION_MAP.pewaris,
  });

  // Helper to match recipient by key and robust patterns
  const findPenerima = (key: string): PenerimaWarisan | undefined => {
    const patterns = SEARCH_PATTERNS[key];
    if (!patterns) return undefined;

    return penerimaList.find((p) => {
      const pNameLower = p.nama.toLowerCase();
      return patterns.some(pattern => pNameLower.includes(pattern));
    });
  };

  // Helper to determine blocker (hijab)
  const getPenghijab = (key: string): string => {
    if (key.startsWith('cucu') && (ahliWarisInput.anakLaki ?? 0) > 0) {
      return 'Anak Laki-laki';
    }
    if (key === 'nenekDariIbu' && (ahliWarisInput.ibu ?? 0) > 0) {
      return 'Ibu Kandung';
    }
    if ((key === 'kakekDariAyah' || key === 'nenekDariAyah') && (ahliWarisInput.ayah ?? 0) > 0) {
      return 'Ayah Kandung';
    }
    if (
      (key.startsWith('saudaraLaki') || key.startsWith('saudaraPerempuan')) &&
      ((ahliWarisInput.anakLaki ?? 0) > 0 || (ahliWarisInput.ayah ?? 0) > 0)
    ) {
      return 'Anak Laki / Ayah';
    }
    return 'Kerabat lebih dekat';
  };

  // Find all keys that are active in the calculation response (getting inheritance)
  const activeHeirKeys = Object.keys(WARIS_META).filter((key) => {
    const count = ahliWarisInput[key as keyof AhliWarisData] || 0;
    const p = findPenerima(key);
    return count > 0 && !!p;
  });

  // Trace active paths upwards to Pewaris to make full lineage lines active/visible
  const nodesOnActivePath = new Set<string>();
  activeHeirKeys.forEach((key) => {
    let currentKey = key;
    while (currentKey && currentKey !== 'pewaris') {
      nodesOnActivePath.add(currentKey);
      const meta = WARIS_META[currentKey];
      currentKey = meta ? meta.parent : '';
    }
  });

  // 2. Evaluate all potential heirs to show complete lineage diagram structure
  Object.keys(WARIS_META).forEach((key) => {
    const count = ahliWarisInput[key as keyof AhliWarisData] || 0;
    const meta = WARIS_META[key];
    const p = findPenerima(key);
    
    // An heir is blocked (Mahjub) if they exist in the family inputs but didn't receive any portion
    const isBlocked = count > 0 && !p;

    // Add Node (Active, Blocked, or Absent)
    nodes.push({
      id: key,
      type: 'customHeir',
      data: {
        label: meta.label,
        portion: p?.stringPecahan || '',
        share: p?.bagianPerOrangTerformat || 'Rp 0',
        count: count,
        isBlocked,
        blockedBy: isBlocked ? getPenghijab(key) : undefined,
        category: meta.category,
      },
      position: POSITION_MAP[key] || { x: 300, y: 300 },
    });

    // Add Edge connection to its natural parent node
    const parentId = meta.parent;
    let sourceHandle = 'bottom-source';
    let targetHandle = 'top-target';

    const sourcePos = POSITION_MAP[parentId];
    const targetPos = POSITION_MAP[key];

    // If source and target are at the same horizontal level (y-coordinates match), connect horizontally
    if (sourcePos && targetPos && sourcePos.y === targetPos.y) {
      if (targetPos.x < sourcePos.x) {
        sourceHandle = 'left-source';
        targetHandle = 'right-target';
      } else {
        sourceHandle = 'right-source';
        targetHandle = 'left-target';
      }
    }

    // Style the edges based on activity status
    const isEdgeActive = nodesOnActivePath.has(key);
    const isEdgeBlocked = count > 0 && isBlocked;

    let edgeStyle: React.CSSProperties = { stroke: '#cbd5e1', strokeWidth: 1.5, opacity: 0.6 }; // Structural/inactive paths (visible slate-300)
    
    if (isEdgeActive) {
      edgeStyle = { stroke: '#C5A059', strokeWidth: 2.5, opacity: 1 }; // Active connection path (solid gold)
    } else if (isEdgeBlocked) {
      edgeStyle = { stroke: '#dc2626', strokeDasharray: '4 4', strokeWidth: 1.5, opacity: 0.75 }; // Blocked relationship (dashed red)
    }

    edges.push({
      id: `edge-${parentId}-${key}`,
      source: parentId,
      target: key,
      sourceHandle,
      targetHandle,
      type: 'smoothstep',
      animated: isEdgeActive,
      style: edgeStyle,
    });
  });

  return { nodes, edges };
}
