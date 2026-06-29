/**
 * @fileoverview Faraidh Types — Semua interface & type untuk Kalkulator Faraidh
 * @module faraidh/types
 * @version 3.0.0 (fraction.js)
 * @author Warisanq
 */

import type Fraction from 'fraction.js';

// =============================================================
// INPUT TYPES
// =============================================================

/**
 * Data harta peninggalan yang menjadi input.
 *
 * @typedef {Object} HartaData
 * @property {number} [totalHarta] - Total harta
 * @property {number} [hutang] - Total hutang
 * @property {number} [biayaPemakaman] - Biaya pemakaman
 * @property {number} [wasiat] - Nilai wasiat
 */
export interface HartaData {
    totalHarta?: number;
    hutang?: number;
    biayaPemakaman?: number;
    wasiat?: number;
}

/**
 * Data jumlah masing-masing ahli waris yang menjadi input.
 *
 * @typedef {Object} AhliWarisData
 */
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

/** 
 * Data ahli waris dengan semua nilai default 0 (untuk dipakai internal) 
 * 
 * @typedef {Required<AhliWarisData>} AhliWarisInternal
 */
export type AhliWarisInternal = Required<AhliWarisData>;

/**
 * Status keberadaan dan jumlah saudara.
 *
 * @typedef {Object} StatusSaudara
 * @property {('kandung'|'seayah'|null)} jenis - Jenis saudara
 * @property {number} jumlahLaki - Jumlah saudara laki-laki
 * @property {number} jumlahPerempuan - Jumlah saudara perempuan
 */
export interface StatusSaudara {
    jenis: 'kandung' | 'seayah' | null;
    jumlahLaki: number;
    jumlahPerempuan: number;
}

/**
 * Jenis kasus khusus faraidh (Aul atau Radd).
 *
 * @typedef {('aul'|'radd'|null)} JenisKasusKhusus
 */
export type JenisKasusKhusus = 'aul' | 'radd' | null;

// =============================================================
// OUTPUT TYPES
// =============================================================

/**
 * Bagian harta warisan untuk ashabul furudh.
 *
 * @typedef {Object} BagianFaraidh
 */
export interface BagianFaraidh {
    nama: string;
    jumlah: number;
    jumlahOrang: number;
    stringPecahan: string;
    /** Nilai pecahan dalam representasi eksak (fraction.js) — digunakan internal */
    pecahanFraksi: Fraction;
    /** Nilai desimal pecahan — diisi dari pecahanFraksi.valueOf() saat output */
    pecahan: number;
    jenis: 'Ashabul Furudh (أصحاب الفروض)';
    pecahanDisesuaikan?: number;
    catatan?: string;
}

/**
 * Bagian harta warisan untuk asabah.
 *
 * @typedef {Object} BagianAshobah
 */
export interface BagianAshobah {
    nama: string;
    jumlah?: number;
    jumlahOrang: number;
    prioritas: number;
    deskripsi: string;
    jenis: 'Asabah (العصبة)';
    _unitPerOrang?: number;
    /** Nilai pecahan dalam representasi eksak (fraction.js) — digunakan internal */
    pecahanFraksi?: Fraction;
    /** Nilai string pecahan asabah */
    stringPecahan?: string;
}

/**
 * Hasil perhitungan nilai harta.
 *
 * @typedef {Object} HasilHarta
 */
export interface HasilHarta {
    totalHarta: number;
    hutang: number;
    biayaPemakaman: number;
    wasiat: number;
    hartaBersih: number;
}

/**
 * Data lengkap penerima warisan.
 *
 * @typedef {Object} PenerimaWarisan
 */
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

/**
 * Hasil distribusi warisan.
 *
 * @typedef {Object} HasilDistribusi
 */
export interface HasilDistribusi {
    penerima: PenerimaWarisan[];
    kasusKhusus: JenisKasusKhusus;
    nilaiAul: number;
    nilaiRadd: number;
}

/**
 * Ringkasan total perhitungan faraidh.
 *
 * @typedef {Object} HasilRingkasan
 */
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

/**
 * Hasil akhir perhitungan kalkulator faraidh.
 *
 * @typedef {Object} HasilPerhitungan
 */
export interface HasilPerhitungan {
    harta: HasilHarta;
    ahliWaris: AhliWarisInternal;
    distribusi: HasilDistribusi;
    ringkasan: HasilRingkasan;
}
