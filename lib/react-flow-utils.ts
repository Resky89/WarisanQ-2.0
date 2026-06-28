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
  };
  position: { x: number; y: number };
}

interface FlowEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  animated?: boolean;
  style?: React.CSSProperties;
}

// Pre-defined layout grid coordinates relative to Pewaris (300, 150)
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
const WARIS_META: Record<string, { label: string; parent: string }> = {
  suami: { label: 'Suami', parent: 'pewaris' },
  istri: { label: 'Istri', parent: 'pewaris' },
  anakLaki: { label: 'Anak Laki-laki', parent: 'pewaris' },
  anakPerempuan: { label: 'Anak Perempuan', parent: 'pewaris' },
  cucuLakiDariAnakLaki: { label: 'Cucu Laki-laki d/ Anak Laki', parent: 'anakLaki' },
  cucuPerempuanDariAnakLaki: { label: 'Cucu Perempuan d/ Anak Laki', parent: 'anakLaki' },
  ayah: { label: 'Ayah Kandung', parent: 'pewaris' },
  ibu: { label: 'Ibu Kandung', parent: 'pewaris' },
  kakekDariAyah: { label: 'Kakek (Ayah d/ Ayah)', parent: 'ayah' },
  nenekDariIbu: { label: 'Nenek dari Ibu', parent: 'ibu' },
  nenekDariAyah: { label: 'Nenek dari Ayah', parent: 'ayah' },
  saudaraLakiKandung: { label: 'Saudara Laki Kandung', parent: 'pewaris' },
  saudaraPerempuanKandung: { label: 'Saudara Perempuan Kandung', parent: 'pewaris' },
  saudaraLakiSeAyah: { label: 'Saudara Laki Se-Ayah', parent: 'pewaris' },
  saudaraPerempuanSeAyah: { label: 'Saudara Perempuan Se-Ayah', parent: 'pewaris' },
  saudaraLakiSeIbu: { label: 'Saudara Laki Se-Ibu', parent: 'pewaris' },
  saudaraPerempuanSeIbu: { label: 'Saudara Perempuan Se-Ibu', parent: 'pewaris' },
  anakLakiSaudaraKandung: { label: 'Anak Laki Sdr Kandung', parent: 'pewaris' },
  anakLakiSaudaraSeAyah: { label: 'Anak Laki Sdr Se-Ayah', parent: 'pewaris' },
  pamanKandungAyah: { label: 'Paman Kandung Ayah', parent: 'pewaris' },
  pamanSeAyah: { label: 'Paman Se-Ayah', parent: 'pewaris' },
  anakLakiPamanKandung: { label: 'Anak Laki Paman Kandung', parent: 'pewaris' },
  anakLakiPamanSeAyah: { label: 'Anak Laki Paman Se-Ayah', parent: 'pewaris' },
};

export function buildFlowData(
  ahliWarisInput: AhliWarisData,
  penerimaList: PenerimaWarisan[]
): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];

  // 1. Tambah Node Pewaris (Almarhum) di tengah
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

  // Helper untuk mencocokkan penerima dari API dengan input ahli waris
  const findPenerima = (key: string): PenerimaWarisan | undefined => {
    // Normalisasi pencocokan nama
    const labelLower = WARIS_META[key]?.label.toLowerCase();
    if (!labelLower) return undefined;

    return penerimaList.find((p) => {
      const pNameLower = p.nama.toLowerCase();
      return (
        pNameLower.includes(labelLower) ||
        (key === 'istri' && pNameLower.includes('istri')) ||
        (key === 'suami' && pNameLower.includes('suami')) ||
        (key === 'nenekDariIbu' && pNameLower.includes('nenek (2 orang)')) ||
        (key === 'nenekDariAyah' && pNameLower.includes('nenek (2 orang)'))
      );
    });
  };

  // Helper untuk menentukan siapa penghijab (yang memblokir)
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

  // 2. Evaluasi seluruh input ahli waris
  Object.entries(ahliWarisInput).forEach(([key, count]) => {
    if (!count || count <= 0) return; // Abaikan jika input 0 / tidak ada

    const meta = WARIS_META[key];
    if (!meta) return;

    const p = findPenerima(key);
    const isBlocked = !p; // Jika tidak ada di penerima waris, berarti terhalang (mahjub)

    // Tambah Node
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
      },
      position: POSITION_MAP[key] || { x: 300, y: 300 },
    });

    // Tambah Edge (Hubungan)
    const parentId = meta.parent;
    const isParentActive = parentId === 'pewaris' || (ahliWarisInput[parentId as keyof AhliWarisData] ?? 0) > 0;

    edges.push({
      id: `edge-${parentId}-${key}`,
      source: isParentActive ? parentId : 'pewaris',
      target: key,
      type: 'smoothstep',
      animated: !isBlocked,
      style: isBlocked
        ? { stroke: '#dc2626', strokeDasharray: '4 4', opacity: 0.4 } // Merah putus-putus
        : { stroke: '#66E13A', strokeWidth: 2 }, // Hijau solid tebal
    });
  });

  return { nodes, edges };
}
