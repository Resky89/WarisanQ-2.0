/**
 * @fileoverview FaraidhFormatter — Format angka & pecahan untuk output (SRP)
 *
 * Memisahkan semua logika pemformatan dari KalkulatorFaraidh
 * sesuai prinsip Single Responsibility.
 *
 * @module faraidh/FaraidhFormatter
 * @version 2.0.0
 * @author Warisanq
 */

import { PECAHAN_MAP } from './constants';

/**
 * Kelas utilitas untuk memformat angka dan pecahan.
 *
 * @class FaraidhFormatter
 */
export class FaraidhFormatter {
    /**
     * Konversi desimal ke string pecahan yang mudah dibaca.
     * Contoh: 0.5 → '1/2', 0.333... → '1/3'
     *
     * @param {number} desimal - Nilai desimal yang akan dikonversi
     * @returns {string} String pecahan atau nilai desimal yang diformat
     */
    static formatPecahan(desimal: number): string {
        const dibulatkan = Math.round(desimal * 1_000_000) / 1_000_000;
        for (const [kunci, pecahan] of Object.entries(PECAHAN_MAP)) {
            if (Math.abs(dibulatkan - parseFloat(kunci)) < 0.001) {
                return pecahan;
            }
        }
        return desimal.toFixed(4);
    }

    /**
     * Format angka ke mata uang Rupiah Indonesia.
     * Contoh: 60000000 → 'Rp 60.000.000'
     *
     * @param {number} jumlah - Jumlah nominal uang
     * @returns {string} String uang dalam format Rupiah
     */
    static formatMataUang(jumlah: number): string {
        return new Intl.NumberFormat('id-ID', {
            style:                 'currency',
            currency:              'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(jumlah);
    }
}
