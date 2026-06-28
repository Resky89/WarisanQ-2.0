/**
 * @fileoverview AhliWarisContext — Kalkulasi flag kontekstual sekali pakai (DRY)
 *
 * Menghitung semua boolean flag dan agregat yang sebelumnya
 * diulang-ulang di 5+ method berbeda di KalkulatorFaraidh.
 * Dengan class ini, setiap flag hanya dikalkulasi SATU KALI.
 *
 * @module faraidh/AhliWarisContext
 * @version 2.0.0
 * @author Warisanq
 */

import type { AhliWarisInternal } from './types';

/**
 * Konteks yang menyimpan status flag dan agregat terkait ahli waris.
 * Digunakan untuk menghindari kalkulasi berulang.
 *
 * @class AhliWarisContext
 */
export class AhliWarisContext {
    /** Data ahli waris mentah */
    readonly w: AhliWarisInternal;

    // --- Keturunan ---
    readonly adaAnakLaki: boolean;
    readonly adaAnakPerempuan: boolean;
    readonly adaCucuLaki: boolean;
    readonly adaCucuPerempuan: boolean;
    readonly adaKeturunanLaki: boolean;
    readonly adaKeturunanPerempuan: boolean;
    readonly adaKeturunan: boolean;

    // --- Saudara kandung ---
    readonly adaSaudaraLakiKandung: boolean;
    readonly adaSaudaraPerempuanKandung: boolean;
    readonly adaSaudaraKandung: boolean;

    // --- Saudara se-ayah ---
    readonly adaSaudaraLakiSeAyah: boolean;
    readonly adaSaudaraPerempuanSeAyah: boolean;
    readonly adaSaudaraSeAyah: boolean;

    // --- Agregat saudara ---
    readonly totalSemuaSaudara: number;
    readonly totalSaudaraSeIbu: number;

    /**
     * Membuat instance konteks ahli waris baru dan mengkalkulasi semua flag.
     *
     * @param {AhliWarisInternal} w - Data ahli waris internal
     */
    constructor(w: AhliWarisInternal) {
        this.w = w;

        // Keturunan
        this.adaAnakLaki           = w.anakLaki > 0;
        this.adaAnakPerempuan      = w.anakPerempuan > 0;
        this.adaCucuLaki           = w.cucuLakiDariAnakLaki > 0;
        this.adaCucuPerempuan      = w.cucuPerempuanDariAnakLaki > 0;
        this.adaKeturunanLaki      = this.adaAnakLaki || this.adaCucuLaki;
        this.adaKeturunanPerempuan = this.adaAnakPerempuan || this.adaCucuPerempuan;
        this.adaKeturunan          = this.adaKeturunanLaki || this.adaKeturunanPerempuan;

        // Saudara kandung
        this.adaSaudaraLakiKandung      = w.saudaraLakiKandung > 0;
        this.adaSaudaraPerempuanKandung = w.saudaraPerempuanKandung > 0;
        this.adaSaudaraKandung          = this.adaSaudaraLakiKandung || this.adaSaudaraPerempuanKandung;

        // Saudara se-ayah
        this.adaSaudaraLakiSeAyah      = w.saudaraLakiSeAyah > 0;
        this.adaSaudaraPerempuanSeAyah = w.saudaraPerempuanSeAyah > 0;
        this.adaSaudaraSeAyah          = this.adaSaudaraLakiSeAyah || this.adaSaudaraPerempuanSeAyah;

        // Agregat
        this.totalSemuaSaudara =
            w.saudaraLakiKandung + w.saudaraPerempuanKandung +
            w.saudaraLakiSeAyah  + w.saudaraPerempuanSeAyah  +
            w.saudaraLakiSeIbu   + w.saudaraPerempuanSeIbu;

        this.totalSaudaraSeIbu = w.saudaraLakiSeIbu + w.saudaraPerempuanSeIbu;
    }
}
