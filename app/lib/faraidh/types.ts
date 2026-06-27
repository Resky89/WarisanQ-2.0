/**
 * Faraidh Types — Semua interface & type untuk Kalkulator Faraidh
 * @module faraidh/types
 */

// =============================================================
// INPUT TYPES
// =============================================================

export interface HartaData {
    totalHarta?: number;
    hutang?: number;
    biayaPemakaman?: number;
    wasiat?: number;
}

export interface AhliWarisData {
    // Pasangan
    suami?: number;
    istri?: number;

    // Keturunan langsung
    anakLaki?: number;
    anakPerempuan?: number;
    cucuLakiDariAnakLaki?: number;
    cucuPerempuanDariAnakLaki?: number;

    // Orang tua dan kakek-nenek
    ayah?: number;
    ibu?: number;
    kakekDariAyah?: number;
    nenekDariIbu?: number;
    nenekDariAyah?: number;

    // Saudara
    saudaraLakiKandung?: number;
    saudaraPerempuanKandung?: number;
    saudaraLakiSeAyah?: number;
    saudaraPerempuanSeAyah?: number;
    saudaraLakiSeIbu?: number;
    saudaraPerempuanSeIbu?: number;

    // Keponakan
    anakLakiSaudaraKandung?: number;
    anakLakiSaudaraSeAyah?: number;

    // Paman
    pamanKandungAyah?: number;
    pamanSeAyah?: number;

    // Sepupu
    anakLakiPamanKandung?: number;
    anakLakiPamanSeAyah?: number;
}

/** Data ahli waris dengan semua nilai default 0 (untuk dipakai internal) */
export type AhliWarisInternal = Required<AhliWarisData>;

export interface StatusSaudara {
    jenis: 'kandung' | 'seayah' | null;
    jumlahLaki: number;
    jumlahPerempuan: number;
}

export type JenisKasusKhusus = 'aul' | 'radd' | null;

// =============================================================
// OUTPUT TYPES
// =============================================================

export interface BagianFaraidh {
    nama: string;
    jumlah: number;
    jumlahOrang: number;
    stringPecahan: string;
    pecahan: number;
    jenis: 'Ashabul Furudh (أصحاب الفروض)';
    pecahanDisesuaikan?: number;
    catatan?: string;
}

export interface BagianAshobah {
    nama: string;
    jumlah?: number;
    jumlahOrang: number;
    prioritas: number;
    deskripsi: string;
    jenis: 'Asabah (العصبة)';
    _unitPerOrang?: number;
}

export interface HasilHarta {
    totalHarta: number;
    hutang: number;
    biayaPemakaman: number;
    wasiat: number;
    hartaBersih: number;
}

export interface PenerimaWarisan {
    nama: string;
    jenis: 'Ashabul Furudh (أصحاب الفروض)' | 'Asabah (العصبة)';
    jumlahOrang: number;
    totalBagian: number;
    totalBagianTerformat: string;
    bagianPerOrang: number;
    bagianPerOrangTerformat: string;
    stringPecahan?: string;
    keterangan?: string;
}

export interface HasilDistribusi {
    penerima: PenerimaWarisan[];
    kasusKhusus: JenisKasusKhusus;
    nilaiAul: number;
    nilaiRadd: number;
}

export interface HasilRingkasan {
    totalFaraidh: number;
    totalAshobah: number;
    totalTerdistribusi: number;
    tersisa: number;
    totalAhliWaris: number;
    totalFaraidhTerformat: string;
    totalAshobahTerformat: string;
    totalTerdistribusiTerformat: string;
    tersisaTerformat: string;
}

export interface HasilPerhitungan {
    harta: HasilHarta;
    ahliWaris: AhliWarisInternal;
    distribusi: HasilDistribusi;
    ringkasan: HasilRingkasan;
}
