/**
 * @fileoverview AshobahDistributor — Distribusi harta sisa ke ahli waris asabah (SRP)
 *
 * Memisahkan logika prioritas & pembagian unit (laki:perempuan = 2:1)
 * dari KalkulatorFaraidh sesuai prinsip Single Responsibility.
 *
 * @module faraidh/AshobahDistributor
 * @version 2.0.0
 * @author Warisanq
 */

import type { BagianAshobah } from './types';

/**
 * Mendistribusikan sisa harta ke ahli waris asabah berdasarkan prioritas.
 *
 * @class AshobahDistributor
 */
export class AshobahDistributor {
    /**
     * Hitung pembagian harta sisa ke grup asabah prioritas tertinggi.
     * Mengembalikan hanya grup yang berhak menerima (prioritas tertinggi).
     *
     * @param {Array<BagianAshobah>} bagianAshobah - Seluruh daftar asabah yang terdaftar
     * @param {number} hartaTersisa  - Nominal harta yang tersisa setelah faraidh
     * @returns {Array<BagianAshobah>} Grup asabah yang menerima harta sisa
     */
    static hitung(bagianAshobah: BagianAshobah[], hartaTersisa: number): BagianAshobah[] {
        if (bagianAshobah.length === 0 || hartaTersisa <= 0) {
            return bagianAshobah;
        }

        const terurut = [...bagianAshobah].sort((a, b) => a.prioritas - b.prioritas);
        const prioritasTertinggi = terurut[0].prioritas;
        const grupTertinggi = terurut.filter(h => h.prioritas === prioritasTertinggi);

        if (grupTertinggi.length === 1) {
            grupTertinggi[0].jumlah = hartaTersisa;
        } else {
            AshobahDistributor.distribusikanDalamGrup(grupTertinggi, hartaTersisa);
        }

        return grupTertinggi;
    }

    /**
     * Distribusikan harta dalam satu grup asabah dengan rasio 2:1
     * untuk ahli waris laki-laki vs perempuan.
     *
     * @private
     * @param {Array<BagianAshobah>} grup - Grup asabah yang akan menerima harta
     * @param {number} jumlah - Jumlah harta yang akan dibagikan
     * @returns {void}
     */
    private static distribusikanDalamGrup(grup: BagianAshobah[], jumlah: number): void {
        let totalUnit = 0;

        for (const waris of grup) {
            const unit = AshobahDistributor.getUnitPerOrang(waris.nama);
            totalUnit += unit * waris.jumlahOrang;
            waris._unitPerOrang = unit;
        }

        for (const waris of grup) {
            waris.jumlah = Math.round(
                (jumlah * (waris._unitPerOrang ?? 1) * waris.jumlahOrang) / totalUnit
            );
        }
    }

    /**
     * Tentukan unit per orang berdasarkan nama ahli waris.
     * Laki-laki = 2 unit, Perempuan = 1 unit (asas 'aul).
     *
     * @private
     * @param {string} nama - Nama ahli waris
     * @returns {number} Jumlah unit (1 atau 2)
     */
    private static getUnitPerOrang(nama: string): number {
        const namaLower = nama.toLowerCase();
        const isLaki =
            namaLower.includes('laki')  ||
            namaLower.includes('ayah')  ||
            namaLower.includes('paman') ||
            namaLower.includes('kakek');
        return isLaki ? 2 : 1;
    }
}
