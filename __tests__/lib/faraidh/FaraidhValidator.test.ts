/**
 * @fileoverview Unit Test — FaraidhValidator
 * Menguji semua kondisi validasi input harta dan ahli waris.
 */

import { FaraidhValidator } from '@/app/lib/faraidh/FaraidhValidator';
import type { HasilHarta, AhliWarisInternal } from '@/app/lib/faraidh/types';

// ----------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------

/** Membuat HasilHarta valid dengan hartaBersih = totalHarta */
function buatHarta(override: Partial<HasilHarta> = {}): HasilHarta {
    return {
        totalHarta:     100_000_000,
        hutang:         0,
        biayaPemakaman: 0,
        wasiat:         0,
        hartaBersih:    100_000_000,
        ...override,
    };
}

/** Membuat AhliWarisInternal minimal valid (1 suami) */
function buatAhliWaris(override: Partial<AhliWarisInternal> = {}): AhliWarisInternal {
    return {
        suami: 1, istri: 0,
        anakLaki: 0, anakPerempuan: 0,
        cucuLakiDariAnakLaki: 0, cucuPerempuanDariAnakLaki: 0,
        ayah: 0, ibu: 0,
        kakekDariAyah: 0, nenekDariIbu: 0, nenekDariAyah: 0,
        saudaraLakiKandung: 0, saudaraPerempuanKandung: 0,
        saudaraLakiSeAyah: 0, saudaraPerempuanSeAyah: 0,
        saudaraLakiSeIbu: 0, saudaraPerempuanSeIbu: 0,
        anakLakiSaudaraKandung: 0, anakLakiSaudaraSeAyah: 0,
        pamanKandungAyah: 0, pamanSeAyah: 0,
        anakLakiPamanKandung: 0, anakLakiPamanSeAyah: 0,
        ...override,
    };
}

// ----------------------------------------------------------------
// Tests
// ----------------------------------------------------------------

describe('FaraidhValidator', () => {

    describe('validasiHarta', () => {
        it('tidak melempar error untuk data valid', () => {
            // Arrange
            const harta = buatHarta();
            const ahliWaris = buatAhliWaris();

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).not.toThrow();
        });

        it('melempar error jika totalHarta = 0', () => {
            // Arrange
            const harta = buatHarta({ totalHarta: 0, hartaBersih: 0 });
            const ahliWaris = buatAhliWaris();

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).toThrow('Total harta harus lebih besar dari 0');
        });

        it('melempar error jika totalHarta negatif', () => {
            // Arrange
            const harta = buatHarta({ totalHarta: -1, hartaBersih: -1 });
            const ahliWaris = buatAhliWaris();

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).toThrow('Total harta harus lebih besar dari 0');
        });

        it('melempar error jika hutang + biaya pemakaman melebihi harta', () => {
            // Arrange
            const harta = buatHarta({
                totalHarta:     50_000_000,
                hutang:         40_000_000,
                biayaPemakaman: 20_000_000,
                hartaBersih:    -10_000_000,
            });
            const ahliWaris = buatAhliWaris();

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).toThrow('Harta tidak mencukupi setelah dikurangi hutang dan biaya pemakaman');
        });

        it('melempar error jika wasiat melebihi 1/3 dari sisa', () => {
            // Arrange
            // sisa sebelum wasiat = 90_000_000, batas wasiat = 30_000_000
            const harta = buatHarta({
                totalHarta:  90_000_000,
                hutang:      0,
                wasiat:      40_000_000, // > 30_000_000
                hartaBersih: 50_000_000,
            });
            const ahliWaris = buatAhliWaris();

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).toThrow(/Wasiat tidak boleh melebihi 1\/3/);
        });

        it('tidak melempar error untuk harta valid meskipun banyak potongan', () => {
            // Arrange
            // 30jt total, hutang 10jt, biaya 5jt, wasiat tepat 1/3 dari sisa (5jt) = 5jt
            // sisa sebelum wasiat = 30 - 10 - 5 = 15jt, batas wasiat = 5jt
            // wasiat 5jt == batas → tidak melebihi → hartaBersih = 30 - 10 - 5 - 5 = 10jt > 0 → valid
            const harta = buatHarta({
                totalHarta:     30_000_000,
                hutang:         10_000_000,
                biayaPemakaman: 5_000_000,
                wasiat:         5_000_000, // tepat 1/3 dari sisa (tidak melebihi)
                hartaBersih:    10_000_000,
            });
            const ahliWaris = buatAhliWaris();

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).not.toThrow();
        });

        it('melempar error jika hartaBersih = 0 setelah wasiat', () => {
            // Arrange
            const harta = buatHarta({
                totalHarta:  30_000_000,
                wasiat:      10_000_000, // tepat 1/3
                hartaBersih: 0,
            });
            const ahliWaris = buatAhliWaris();

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).toThrow('Harta bersih tidak mencukupi');
        });
    });

    describe('validasiAhliWaris', () => {
        it('melempar error jika ada suami DAN istri bersamaan', () => {
            // Arrange
            const harta = buatHarta();
            const ahliWaris = buatAhliWaris({ suami: 1, istri: 2 });

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).toThrow('Tidak boleh ada suami dan istri sekaligus');
        });

        it('melempar error jika suami lebih dari 1', () => {
            // Arrange
            const harta = buatHarta();
            const ahliWaris = buatAhliWaris({ suami: 2, istri: 0 });

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).toThrow('Suami tidak boleh lebih dari satu orang');
        });

        it('tidak melempar error untuk 4 istri (diizinkan)', () => {
            // Arrange
            const harta = buatHarta();
            const ahliWaris = buatAhliWaris({ suami: 0, istri: 4 });

            // Act
            const aksi = () => FaraidhValidator.validasi(harta, ahliWaris);

            // Assert
            expect(aksi).not.toThrow();
        });
    });
});
