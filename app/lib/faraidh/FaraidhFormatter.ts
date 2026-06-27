/**
 * FaraidhFormatter — Format angka & pecahan untuk output (SRP)
 *
 * Memisahkan semua logika pemformatan dari KalkulatorFaraidh
 * sesuai prinsip Single Responsibility.
 *
 * @module faraidh/FaraidhFormatter
 */

import { PECAHAN_MAP } from './constants';

export class FaraidhFormatter {
    /**
     * Konversi desimal ke string pecahan yang mudah dibaca.
     * Contoh: 0.5 → '1/2', 0.333... → '1/3'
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
