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

import type Fraction from 'fraction.js';

/**
 * Kelas utilitas untuk memformat angka dan pecahan.
 *
 * @class FaraidhFormatter
 */
export class FaraidhFormatter {
    /**
     * Konversi Fraction ke string pecahan yang mudah dibaca.
     * Menggunakan Fraction.toFraction() yang mengembalikan representasi eksak.
     * Contoh: Fraction(1,2) → '1/2', Fraction(1,3) → '1/3'
     *
     * @param {Fraction} fraksi - Objek Fraction yang akan dikonversi
     * @returns {string} String pecahan eksak
     */
    static formatPecahan(fraksi: Fraction): string {
        return fraksi.toFraction();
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
