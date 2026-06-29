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
            svc.set({ totalHarta: 100_000_000 });
            expect(svc.hartaBersih).toBe(100_000_000);
        });

        it('dikurangi hutang', () => {
            svc.set({ totalHarta: 100_000_000, hutang: 20_000_000 });
            expect(svc.hartaBersih).toBe(80_000_000);
        });

        it('dikurangi biayaPemakaman', () => {
            svc.set({ totalHarta: 100_000_000, biayaPemakaman: 5_000_000 });
            expect(svc.hartaBersih).toBe(95_000_000);
        });

        it('dikurangi wasiat', () => {
            svc.set({ totalHarta: 90_000_000, wasiat: 10_000_000 });
            expect(svc.hartaBersih).toBe(80_000_000);
        });

        it('dikurangi semua sekaligus', () => {
            svc.set({
                totalHarta: 100_000_000,
                hutang: 10_000_000,
                biayaPemakaman: 5_000_000,
                wasiat: 15_000_000,
            });
            // 100 - 10 - 5 - 15 = 70
            expect(svc.hartaBersih).toBe(70_000_000);
        });

        it('default semua 0 → hartaBersih = 0', () => {
            expect(svc.hartaBersih).toBe(0);
        });
    });

    // ----------------------------------------------------------------
    // toResult
    // ----------------------------------------------------------------

    describe('toResult()', () => {
        it('mengembalikan snapshot data yang benar', () => {
            svc.set({
                totalHarta: 50_000_000,
                hutang: 5_000_000,
                biayaPemakaman: 2_000_000,
                wasiat: 3_000_000,
            });
            const result = svc.toResult();
            expect(result.totalHarta).toBe(50_000_000);
            expect(result.hutang).toBe(5_000_000);
            expect(result.biayaPemakaman).toBe(2_000_000);
            expect(result.wasiat).toBe(3_000_000);
            expect(result.hartaBersih).toBe(40_000_000);
        });

        it('nilai optional yang tidak di-set default ke 0', () => {
            svc.set({ totalHarta: 60_000_000 });
            const result = svc.toResult();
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
            svc.set({
                totalHarta: 200_000_000,
                hutang: 10_000_000,
                biayaPemakaman: 3_000_000,
                wasiat: 7_000_000,
            });
            expect(svc.totalHarta).toBe(200_000_000);
            expect(svc.hutang).toBe(10_000_000);
            expect(svc.biayaPemakaman).toBe(3_000_000);
            expect(svc.wasiat).toBe(7_000_000);
        });
    });
});
