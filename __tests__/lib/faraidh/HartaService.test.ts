/**
 * @fileoverview Unit Test — HartaService
 * Menguji kalkulasi harta bersih dan serialisasi snapshot.
 */

import { HartaService } from '@/app/lib/faraidh/HartaService';

describe('HartaService', () => {
    let svc: HartaService;

    beforeEach(() => {
        svc = new HartaService();
    });

    // ----------------------------------------------------------------
    // hartaBersih
    // ----------------------------------------------------------------

    describe('hartaBersih', () => {
        it('hanya totalHarta tanpa pengurangan', () => {
            // Arrange
            const input = { totalHarta: 100_000_000 };

            // Act
            svc.set(input);
            const hasil = svc.hartaBersih;

            // Assert
            expect(hasil).toBe(100_000_000);
        });

        it('dikurangi hutang', () => {
            // Arrange
            const input = { totalHarta: 100_000_000, hutang: 20_000_000 };

            // Act
            svc.set(input);
            const hasil = svc.hartaBersih;

            // Assert
            expect(hasil).toBe(80_000_000);
        });

        it('dikurangi biayaPemakaman', () => {
            // Arrange
            const input = { totalHarta: 100_000_000, biayaPemakaman: 5_000_000 };

            // Act
            svc.set(input);
            const hasil = svc.hartaBersih;

            // Assert
            expect(hasil).toBe(95_000_000);
        });

        it('dikurangi wasiat', () => {
            // Arrange
            const input = { totalHarta: 90_000_000, wasiat: 10_000_000 };

            // Act
            svc.set(input);
            const hasil = svc.hartaBersih;

            // Assert
            expect(hasil).toBe(80_000_000);
        });

        it('dikurangi semua sekaligus', () => {
            // Arrange
            const input = {
                totalHarta: 100_000_000,
                hutang: 10_000_000,
                biayaPemakaman: 5_000_000,
                wasiat: 15_000_000,
            };

            // Act
            svc.set(input);
            const hasil = svc.hartaBersih;

            // Assert
            // 100 - 10 - 5 - 15 = 70
            expect(hasil).toBe(70_000_000);
        });

        it('default semua 0 → hartaBersih = 0', () => {
            // Arrange
            // (no input to set, using default)

            // Act
            const hasil = svc.hartaBersih;

            // Assert
            expect(hasil).toBe(0);
        });
    });

    // ----------------------------------------------------------------
    // toResult
    // ----------------------------------------------------------------

    describe('toResult()', () => {
        it('mengembalikan snapshot data yang benar', () => {
            // Arrange
            const input = {
                totalHarta: 50_000_000,
                hutang: 5_000_000,
                biayaPemakaman: 2_000_000,
                wasiat: 3_000_000,
            };
            svc.set(input);

            // Act
            const result = svc.toResult();

            // Assert
            expect(result.totalHarta).toBe(50_000_000);
            expect(result.hutang).toBe(5_000_000);
            expect(result.biayaPemakaman).toBe(2_000_000);
            expect(result.wasiat).toBe(3_000_000);
            expect(result.hartaBersih).toBe(40_000_000);
        });

        it('nilai optional yang tidak di-set default ke 0', () => {
            // Arrange
            const input = { totalHarta: 60_000_000 };
            svc.set(input);

            // Act
            const result = svc.toResult();

            // Assert
            expect(result.hutang).toBe(0);
            expect(result.biayaPemakaman).toBe(0);
            expect(result.wasiat).toBe(0);
            expect(result.hartaBersih).toBe(60_000_000);
        });
    });

    // ----------------------------------------------------------------
    // Getters
    // ----------------------------------------------------------------

    describe('getters', () => {
        it('mengembalikan nilai yang di-set', () => {
            // Arrange
            const input = {
                totalHarta: 200_000_000,
                hutang: 10_000_000,
                biayaPemakaman: 3_000_000,
                wasiat: 7_000_000,
            };

            // Act
            svc.set(input);

            // Assert
            expect(svc.totalHarta).toBe(200_000_000);
            expect(svc.hutang).toBe(10_000_000);
            expect(svc.biayaPemakaman).toBe(3_000_000);
            expect(svc.wasiat).toBe(7_000_000);
        });
    });
});
