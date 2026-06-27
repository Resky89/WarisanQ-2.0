/**
 * FaraidhValidator — Validasi input sebelum perhitungan (SRP)
 *
 * Memisahkan semua logika validasi dari KalkulatorFaraidh
 * sesuai prinsip Single Responsibility.
 *
 * @module faraidh/FaraidhValidator
 */

import type { AhliWarisInternal, HasilHarta } from './types';

export class FaraidhValidator {
    /**
     * Validasi data harta dan ahli waris sebelum perhitungan dimulai.
     * Melempar Error dengan pesan deskriptif jika ada aturan yang dilanggar.
     *
     * @param harta   - Ringkasan harta (termasuk hartaBersih yang sudah dihitung)
     * @param ahliWaris - Data ahli waris internal
     */
    static validasi(harta: HasilHarta, ahliWaris: AhliWarisInternal): void {
        FaraidhValidator.validasiHarta(harta);
        FaraidhValidator.validasiAhliWaris(ahliWaris);
    }

    private static validasiHarta(harta: HasilHarta): void {
        const { totalHarta, hutang, biayaPemakaman, wasiat, hartaBersih } = harta;

        if (totalHarta <= 0) {
            throw new Error('Total harta harus lebih besar dari 0');
        }

        const sisaSebelumWasiat = totalHarta - hutang - biayaPemakaman;
        if (sisaSebelumWasiat < 0) {
            throw new Error('Harta tidak mencukupi setelah dikurangi hutang dan biaya pemakaman');
        }

        const batasWasiat = sisaSebelumWasiat / 3;
        if (wasiat > batasWasiat) {
            throw new Error(
                `Wasiat tidak boleh melebihi 1/3 dari harta setelah dikurangi hutang dan biaya pemakaman` +
                ` (maksimal: ${batasWasiat.toFixed(0)})`
            );
        }

        if (hartaBersih <= 0) {
            throw new Error(
                'Harta bersih tidak mencukupi setelah dikurangi hutang, biaya pemakaman, dan wasiat'
            );
        }
    }

    private static validasiAhliWaris(ahliWaris: AhliWarisInternal): void {
        if (ahliWaris.suami > 0 && ahliWaris.istri > 0) {
            throw new Error('Tidak boleh ada suami dan istri sekaligus sebagai ahli waris');
        }
        if (ahliWaris.suami > 1) {
            throw new Error('Suami tidak boleh lebih dari satu orang');
        }
    }
}
