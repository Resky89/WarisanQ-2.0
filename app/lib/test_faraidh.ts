import { KalkulatorFaraidh } from './KalkulatorFaraidh';
import type { HartaData, AhliWarisData } from './KalkulatorFaraidh';

interface TestCase {
    name: string;
    harta: HartaData;
    ahliWaris: AhliWarisData;
    expected: {
        distribusi: { nama: string; jumlah: number }[];
    };
}

function runningTest(): void {
    const tests: TestCase[] = [
        {
            name: "Kasus 1: Kakek + 1 Saudara Laki (Tanpa Furudh - Syafi'i)",
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { kakekDariAyah: 1, saudaraLakiKandung: 1 },
            expected: {
                distribusi: [
                    { nama: 'Kakek (Ayah dari Ayah)', jumlah: 30000000 },
                    { nama: 'Saudara Laki-laki Kandung (1 orang)', jumlah: 30000000 },
                ],
            },
        },
        {
            name: "Kasus 2: Kakek + 5 Saudara Laki (Tanpa Furudh - Syafi'i)",
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { kakekDariAyah: 1, saudaraLakiKandung: 5 },
            expected: {
                distribusi: [
                    { nama: 'Kakek (Ayah dari Ayah)', jumlah: 20000000 },
                    { nama: 'Saudara Laki-laki Kandung (5 orang)', jumlah: 40000000 },
                ],
            },
        },
        {
            name: "Kasus 3: Akdariyah (Syafi'i)",
            harta: { totalHarta: 270000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { suami: 1, ibu: 1, kakekDariAyah: 1, saudaraPerempuanKandung: 1 },
            expected: {
                distribusi: [
                    { nama: 'Suami', jumlah: 90000000 },
                    { nama: 'Ibu', jumlah: 60000000 },
                    { nama: 'Kakek (Ayah dari Ayah)', jumlah: 80000000 },
                    { nama: 'Saudara Perempuan Kandung (1 orang)', jumlah: 40000000 },
                ],
            },
        },
        {
            name: 'Kasus 4: Umariyatain (Husband + Mother + Father)',
            harta: { totalHarta: 120000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { suami: 1, ibu: 1, ayah: 1 },
            expected: {
                distribusi: [
                    { nama: 'Suami', jumlah: 60000000 },
                    { nama: 'Ibu', jumlah: 20000000 },
                    { nama: 'Ayah', jumlah: 40000000 },
                ],
            },
        },
        {
            name: 'Kasus 5: Anak Perempuan + Cucu Perempuan + Ayah',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, ayah: 1 },
            expected: {
                distribusi: [
                    { nama: 'Anak Perempuan', jumlah: 30000000 },
                    { nama: 'Cucu Perempuan (Anak dari Anak Laki)', jumlah: 10000000 },
                    { nama: 'Ayah', jumlah: 20000000 },
                ],
            },
        },
        {
            name: 'Kasus 6a: Hujub Ibu oleh 1 Saudara',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { ibu: 1, saudaraLakiKandung: 1 },
            expected: {
                distribusi: [
                    { nama: 'Ibu', jumlah: 20000000 },
                    { nama: 'Saudara Laki-laki Kandung (1 orang)', jumlah: 40000000 },
                ],
            },
        },
        {
            name: 'Kasus 6b: Hujub Ibu oleh 2 Saudara',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { ibu: 1, saudaraLakiKandung: 2 },
            expected: {
                distribusi: [
                    { nama: 'Ibu', jumlah: 10000000 },
                    { nama: 'Saudara Laki-laki Kandung (2 orang)', jumlah: 50000000 },
                ],
            },
        },
        {
            name: "Kasus 7: Anak Perempuan + Saudara Perempuan Kandung (Asabah Ma'al Ghair)",
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { anakPerempuan: 1, saudaraPerempuanKandung: 1 },
            expected: {
                distribusi: [
                    { nama: 'Anak Perempuan', jumlah: 30000000 },
                    { nama: 'Saudara Perempuan Kandung (1 orang)', jumlah: 30000000 },
                ],
            },
        },
        {
            name: 'Kasus 8: Nenek Paternal diblokir Ayah',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { ayah: 1, nenekDariAyah: 1 },
            expected: {
                distribusi: [{ nama: 'Ayah', jumlah: 60000000 }],
            },
        },
        {
            name: 'Kasus 9: Aul (Istri, Ibu, 2 Saudari Kandung)',
            harta: { totalHarta: 130000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { istri: 1, ibu: 1, saudaraPerempuanKandung: 2 },
            expected: {
                distribusi: [
                    { nama: 'Istri', jumlah: 30000000 },
                    { nama: 'Ibu', jumlah: 20000000 },
                    { nama: 'Saudara Perempuan Kandung', jumlah: 80000000 },
                ],
            },
        },
        {
            name: 'Kasus 10: Radd (Ibu, Anak Perempuan)',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { ibu: 1, anakPerempuan: 1 },
            expected: {
                distribusi: [
                    { nama: 'Ibu', jumlah: 15000000 },
                    { nama: 'Anak Perempuan', jumlah: 45000000 },
                ],
            },
        },
        {
            name: 'Kasus 11: Kakek memilih 1/3 (lebih baik dari Muqasamah)',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { kakekDariAyah: 1, saudaraLakiKandung: 10 },
            expected: {
                distribusi: [
                    { nama: 'Kakek (Ayah dari Ayah)', jumlah: 20000000 },
                    { nama: 'Saudara Laki-laki Kandung (10 orang)', jumlah: 40000000 },
                ],
            },
        },
        {
            name: 'Kasus 12: Ayah 1/6 + Asabah',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { ayah: 1, ibu: 1, anakPerempuan: 1 },
            expected: {
                distribusi: [
                    { nama: 'Anak Perempuan', jumlah: 30000000 },
                    { nama: 'Ibu', jumlah: 10000000 },
                    { nama: 'Ayah', jumlah: 20000000 },
                ],
            },
        },
        {
            name: 'Kasus 13: Kakek 1/6 + Asabah',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { kakekDariAyah: 1, anakPerempuan: 1 },
            expected: {
                distribusi: [
                    { nama: 'Anak Perempuan', jumlah: 30000000 },
                    { nama: 'Kakek (Ayah dari Ayah)', jumlah: 30000000 },
                ],
            },
        },
        {
            name: 'Kasus 14: Saudara Se-Ayah Terhalang Saudara Kandung',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { saudaraLakiKandung: 1, saudaraLakiSeAyah: 1 },
            expected: {
                distribusi: [{ nama: 'Saudara Laki-laki Kandung (1 orang)', jumlah: 60000000 }],
            },
        },
        {
            name: 'Kasus 15: Saudari Se-Ayah Takmilah + Radd',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1 },
            expected: {
                distribusi: [
                    { nama: 'Saudara Perempuan Kandung', jumlah: 45000000 },
                    { nama: 'Saudara Perempuan Se-Ayah', jumlah: 15000000 },
                ],
            },
        },
        {
            name: 'Kasus 16: Saudara Se-Ibu Diblokir Kakek',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { kakekDariAyah: 1, saudaraLakiSeIbu: 1 },
            expected: {
                distribusi: [{ nama: 'Kakek (Ayah dari Ayah)', jumlah: 60000000 }],
            },
        },
        {
            name: 'Kasus 17: Dua Nenek Berbagi 1/6',
            harta: { totalHarta: 60000000, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
            ahliWaris: { nenekDariAyah: 1, nenekDariIbu: 1 },
            expected: {
                distribusi: [{ nama: 'Nenek (2 orang)', jumlah: 60000000 }],
            },
        },
    ];

    let passed = 0;
    let failed = 0;

    console.log('=== MENJALANKAN UJI COBA KALKULATOR FARAIDH ===\n');

    for (const test of tests) {
        try {
            const calc = new KalkulatorFaraidh();
            calc.setHarta(test.harta);
            calc.setAhliWaris(test.ahliWaris);
            const res = calc.hitung();

            const flatHasil = res.distribusi.penerima;

            let testFailed = false;
            let errorMsg = '';

            for (const exp of test.expected.distribusi) {
                const actual = flatHasil.find(h => h.nama.startsWith(exp.nama.split(' (')[0]));
                if (!actual) {
                    testFailed = true;
                    errorMsg += `  - Ahli waris [${exp.nama}] tidak ditemukan di hasil.\n`;
                } else {
                    const actualJumlah = actual.totalBagian ?? 0;
                    const diff = Math.abs(actualJumlah - exp.jumlah);
                    if (diff > 5) {
                        testFailed = true;
                        errorMsg += `  - Ahli waris [${exp.nama}] memiliki jumlah ${actualJumlah} (Ekspektasi: ${exp.jumlah}).\n`;
                    }
                }
            }

            for (const act of flatHasil) {
                const exp = test.expected.distribusi.find(e => act.nama.startsWith(e.nama.split(' (')[0]));
                const actJumlah = act.totalBagian ?? 0;
                if (!exp && actJumlah > 0) {
                    testFailed = true;
                    errorMsg += `  - Ahli waris tak terduga [${act.nama}] mendapat Rp ${actJumlah}.\n`;
                }
            }

            if (testFailed) {
                failed++;
                console.log(`[FAIL] ${test.name}`);
                console.log(errorMsg);
            } else {
                passed++;
                console.log(`[PASS] ${test.name}`);
            }
        } catch (err) {
            failed++;
            const message = err instanceof Error ? err.message : String(err);
            console.log(`[ERROR] ${test.name}: ${message}`);
        }
    }

    console.log(`\n=== RINGKASAN: ${passed} BERHASIL, ${failed} GAGAL ===`);
    process.exit(failed > 0 ? 1 : 0);
}

runningTest();
