/**
 * @fileoverview HartaService — Enkapsulasi data & kalkulasi harta peninggalan (SRP)
 *
 * Memisahkan pengelolaan state harta dari KalkulatorFaraidh.
 * `hartaBersih` dihitung secara otomatis via getter.
 *
 * @module faraidh/HartaService
 * @version 2.0.0
 * @author Warisanq
 */

import type { HartaData, HasilHarta } from './types';

/**
 * Layanan untuk mengelola dan menghitung total harta peninggalan.
 *
 * @class HartaService
 */
export class HartaService {
    private _totalHarta:     number = 0;
    private _hutang:         number = 0;
    private _biayaPemakaman: number = 0;
    private _wasiat:         number = 0;

    // --- Getters ---

    get totalHarta():     number { return this._totalHarta; }
    get hutang():         number { return this._hutang; }
    get biayaPemakaman(): number { return this._biayaPemakaman; }
    get wasiat():         number { return this._wasiat; }

    /** 
     * Harta bersih = total − hutang − biaya pemakaman − wasiat 
     * 
     * @returns {number} Nilai harta bersih
     */
    get hartaBersih(): number {
        return this._totalHarta - this._hutang - this._biayaPemakaman - this._wasiat;
    }

    // --- Mutator ---

    /** 
     * Set semua nilai harta sekaligus 
     *
     * @param {HartaData} data - Data harta yang diberikan
     * @returns {void}
     */
    set(data: HartaData): void {
        this._totalHarta     = data.totalHarta     ?? 0;
        this._hutang         = data.hutang         ?? 0;
        this._biayaPemakaman = data.biayaPemakaman ?? 0;
        this._wasiat         = data.wasiat         ?? 0;
    }

    // --- Serialisasi ---

    /** 
     * Kembalikan snapshot harta untuk output `HasilPerhitungan` 
     *
     * @returns {HasilHarta} Snapshot data harta terkini
     */
    toResult(): HasilHarta {
        return {
            totalHarta:     this._totalHarta,
            hutang:         this._hutang,
            biayaPemakaman: this._biayaPemakaman,
            wasiat:         this._wasiat,
            hartaBersih:    this.hartaBersih,
        };
    }
}
