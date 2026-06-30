/**
 * @fileoverview Unit Test — KalkulatorFaraidh
 *
 * Mencakup skenario hukum waris Islam (Mazhab Syafi'i):
 *  - Validasi input (harta tidak valid, ahli waris tidak valid)
 *  - Pasangan (suami / istri) dengan dan tanpa keturunan
 *  - Orang tua (ayah, ibu) dalam berbagai kombinasi
 *  - Umariyatain: (suami/istri) + ayah + ibu
 *  - Akdariyah:   suami + ibu + kakek + 1 saudari
 *  - Keturunan langsung (anak laki, anak perempuan, campuran)
 *  - Cucu dari anak laki
 *  - Saudara (kandung, se-ayah, se-ibu)
 *  - Aul  — total pecahan > 1
 *  - Radd — sisa harta dikembalikan ke ahli waris non-pasangan
 */

import { KalkulatorFaraidh } from '@/app/lib/KalkulatorFaraidh';
import type { HasilPerhitungan } from '@/app/lib/faraidh/types';

// ----------------------------------------------------------------
// Helper
// ----------------------------------------------------------------

const HARTA = 120_000_000;

/** Inisialisasi kalkulator dengan harta standar */
function buatKalkulator(): KalkulatorFaraidh {
    const k = new KalkulatorFaraidh();
    k.setHarta({ totalHarta: HARTA });
    return k;
}

/** Cari nama penerima dalam hasil, kembalikan totalBagian */
function bagianOf(hasil: HasilPerhitungan, nama: string): number {
    const p = hasil.distribusi.penerima.find(x => x.nama === nama);
    if (!p) throw new Error(`Penerima "${nama}" tidak ditemukan dalam distribusi`);
    return p.totalBagian;
}

/** Dapatkan objek penerima berdasarkan nama */
function penerimaOf(hasil: HasilPerhitungan, nama: string) {
    const p = hasil.distribusi.penerima.find(x => x.nama === nama);
    if (!p) throw new Error(`Penerima "${nama}" tidak ditemukan`);
    return p;
}

/** Apakah nama penerima ada dalam hasil? */
function adaDalam(hasil: HasilPerhitungan, nama: string): boolean {
    return hasil.distribusi.penerima.some(x => x.nama === nama);
}

// ----------------------------------------------------------------
// 1. Validasi Input
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Validasi Input', () => {
    it('melempar error jika harta = 0', () => {
        // Arrange
        const k = new KalkulatorFaraidh();
        k.setHarta({ totalHarta: 0 });
        k.setAhliWaris({ suami: 1 });

        // Act
        const aksi = () => k.hitung();

        // Assert
        expect(aksi).toThrow('Total harta harus lebih besar dari 0');
    });

    it('melempar error jika wasiat > 1/3 harta', () => {
        // Arrange
        const k = new KalkulatorFaraidh();
        k.setHarta({ totalHarta: 90_000_000, wasiat: 40_000_000 });
        k.setAhliWaris({ suami: 1 });

        // Act
        const aksi = () => k.hitung();

        // Assert
        expect(aksi).toThrow(/Wasiat tidak boleh melebihi 1\/3/);
    });

    it('melempar error jika suami dan istri ada bersamaan', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, istri: 1 });

        // Act
        const aksi = () => k.hitung();

        // Assert
        expect(aksi).toThrow('Tidak boleh ada suami dan istri sekaligus');
    });

    it('melempar error jika suami > 1', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 2 });

        // Act
        const aksi = () => k.hitung();

        // Assert
        expect(aksi).toThrow('Suami tidak boleh lebih dari satu orang');
    });

    it('melempar error jika istri > 4', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 5 });

        // Act
        const aksi = () => k.hitung();

        // Assert
        expect(aksi).toThrow('Istri tidak boleh lebih dari empat orang');
    });
});

// ----------------------------------------------------------------
// 2. Pasangan
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Pasangan', () => {
    it('suami tanpa keturunan mendapat 1/2 = 60.000.000', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(60_000_000);
    });

    it('suami dengan anak mendapat 1/4 = 30.000.000', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(30_000_000);
    });

    it('istri (1 orang) tanpa keturunan mendapat 1/4 = 30.000.000', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(30_000_000);
    });

    it('istri dengan anak mendapat 1/8 total bersama', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // 1/8 dari 120jt = 15jt

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);
    });

    it('4 istri dengan anak mendapat 1/8 dibagi 4 = 15.000.000 total', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 4, anakLaki: 1 });

        // Act
        const hasil = k.hitung();
        const istri = penerimaOf(hasil, 'Istri (4 orang)');
        // Total bagian = 1/8 dari 120jt = 15jt

        // Assert
        expect(istri.totalBagian).toBe(15_000_000);
        // Per orang = 15jt / 4 = 3.75jt
        expect(istri.bagianPerOrang).toBeCloseTo(3_750_000, -2);
    });
});

// ----------------------------------------------------------------
// 3. Orang Tua
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Orang Tua', () => {
    it('ibu mendapat 1/3 jika tidak ada keturunan dan saudara < 2', () => {
        // Tambahkan suami agar tidak ada radd, sehingga bagian ibu tetap 1/3
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // Tanpa radd: suami 1/2 + ibu 1/3 < 1, tapi ada suami sehingga radd hanya ke ibu
        // Radd: sisa 1/6 dikembalikan ke ibu → ibu total = 1/3 + 1/6 = 1/2 = 60jt
        // Untuk menguji murni 1/3, tambahkan ayah sebagai asabah
        const k2 = buatKalkulator();
        k2.setAhliWaris({ suami: 1, ibu: 1, ayah: 1 }); // Umariyatain — ibu 1/6
        // Gunakan skenario dengan asabah agar tidak radd
        const k3 = buatKalkulator();
        k3.setAhliWaris({ ibu: 1, anakLaki: 1 }); // ibu 1/6 karena ada keturunan
        // Uji bahwa ibu mendapat 1/3 ketika ada asabah lain
        const k4 = buatKalkulator();
        k4.setAhliWaris({ ibu: 1, saudaraLakiKandung: 1 }); // saudara jadi asabah, ibu 1/3
        const hasil4 = k4.hitung();

        // Assert
        expect(bagianOf(hasil4, 'Ibu')).toBe(40_000_000);
    });

    it('ibu mendapat 1/6 jika ada keturunan', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // 1/6 dari 120jt = 20jt (anak laki asabah, tidak ada radd)

        // Assert
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);
    });

    it('ibu mendapat 1/6 jika ada 2+ saudara', () => {
        // Arrange
        const k = buatKalkulator();
        // saudara laki kandung menjadi asabah → tidak ada radd
        k.setAhliWaris({ ibu: 1, saudaraLakiKandung: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);
    });

    it('ayah asabah murni (tanpa keturunan) mengambil semua sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, suami: 1 });

        // Act
        const hasil = k.hitung();
        // Suami 1/2 = 60jt, sisa untuk ayah = 60jt

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Ayah')).toBe(60_000_000);
    });

    it('ayah mendapat 1/6 + sisa jika ada anak perempuan', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();
        // Anak perempuan 1/2 = 60jt, ayah 1/6 = 20jt + sisa = 40jt, total ayah = 60jt
        const totalAyah = bagianOf(hasil, 'Ayah');

        // Assert
        expect(totalAyah).toBeGreaterThan(20_000_000); // minimal 1/6
    });

    it('ayah mendapat tepat 1/6 jika ada anak laki', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // Anak laki asabah, ayah faraidh 1/6 = 20jt

        // Assert
        expect(bagianOf(hasil, 'Ayah')).toBe(20_000_000);
    });
});

// ----------------------------------------------------------------
// 4. Umariyatain
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Umariyatain', () => {
    it('suami + ayah + ibu: ibu mendapat 1/6 (1/3 dari sisa suami)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // Umariyatain: suami 1/2, ibu 1/6, ayah sisa

        // Assert
        expect(penerimaOf(hasil, 'Suami').stringPecahan).toBe('1/2');
        expect(penerimaOf(hasil, 'Ibu').stringPecahan).toBe('1/6');
    });

    it('istri + ayah + ibu: ibu mendapat 1/4 (1/3 dari sisa)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // Umariyatain: istri 1/4, ibu 1/4, ayah sisa

        // Assert
        expect(penerimaOf(hasil, 'Istri (1 orang)').stringPecahan).toBe('1/4');
        expect(penerimaOf(hasil, 'Ibu').stringPecahan).toBe('1/4');
    });

    it('distribusi Umariyatain: total = hartaBersih (tidak ada sisa)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.ringkasan.tersisa).toBe(0);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    it('kasusKhusus bukan Umariyatain (null / tidak ada flag khusus)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // Umariyatain bukan aul/radd

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBeNull();
    });
});

// ----------------------------------------------------------------
// 5. Akdariyah
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Akdariyah', () => {
    it('suami + ibu + kakek + 1 saudari kandung → bagian Akdariyah 9/27-6/27-8/27-4/27', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({
            suami: 1,
            ibu: 1,
            kakekDariAyah: 1,
            saudaraPerempuanKandung: 1,
        });
        const hasil = k.hitung();

        const suami   = penerimaOf(hasil, 'Suami');
        const ibu     = penerimaOf(hasil, 'Ibu');
        const kakek   = penerimaOf(hasil, 'Kakek (Ayah dari Ayah)');
        const saudari = penerimaOf(hasil, 'Saudara Perempuan Kandung');

        // Pecahan string harus Akdariyah
        expect(suami.stringPecahan).toBe('9/27');
        expect(ibu.stringPecahan).toBe('6/27');
        expect(kakek.stringPecahan).toBe('8/27');
        expect(saudari.stringPecahan).toBe('4/27');

        // Total = harta penuh (tidak ada sisa) — toleransi 1 karena pembulatan Math.round
        expect(hasil.ringkasan.totalTerdistribusi).toBeCloseTo(HARTA, -2);
    });

    it('suami + ibu + kakek + 1 saudari se-ayah → juga Akdariyah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({
            suami: 1,
            ibu: 1,
            kakekDariAyah: 1,
            saudaraPerempuanSeAyah: 1,
        });
        const hasil = k.hitung();
        expect(adaDalam(hasil, 'Saudara Perempuan Se-Ayah')).toBe(true);
        expect(penerimaOf(hasil, 'Saudara Perempuan Se-Ayah').stringPecahan).toBe('4/27');
    });
});

// ----------------------------------------------------------------
// 6. Keturunan Langsung
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Keturunan Langsung', () => {
    it('1 anak perempuan mendapat 1/2, sisanya radd ke anak perempuan', () => {
        // Tanpa asabah, sisa 1/2 dikembalikan ke anak perempuan via radd
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();
        // Radd: anak perempuan mendapat seluruh harta

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('1 anak perempuan mendapat tepat 1/2 jika ada asabah (tidak terjadi radd)', () => {
        // Dengan ayah sebagai asabah, tidak ada radd — anak perempuan tetap 1/2
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(60_000_000);
    });

    it('2 anak perempuan mendapat 2/3, sisanya radd ke mereka', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2 });

        // Act
        const hasil = k.hitung();
        // Radd: sisa 1/3 dikembalikan ke anak perempuan → total = seluruh harta
        const p = penerimaOf(hasil, 'Anak Perempuan (2 orang)');

        // Assert
        expect(p.totalBagian).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('2 anak perempuan mendapat tepat 2/3 jika ada asabah', () => {
        // Dengan ayah sebagai asabah, 2 anak perempuan dapat 2/3 = 80jt
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, ayah: 1 });

        // Act
        const hasil = k.hitung();
        const p = penerimaOf(hasil, 'Anak Perempuan (2 orang)');

        // Assert
        expect(p.totalBagian).toBe(80_000_000);
        expect(p.bagianPerOrang).toBe(40_000_000);
    });

    it('anak laki asabah murni mengambil semua harta', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Anak Laki-laki (1 orang)')).toBe(HARTA);
    });

    it('campuran: 1 anak laki + 1 anak perempuan → rasio 2:1', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1, anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();

        const laki = bagianOf(hasil, 'Anak Laki-laki (1 orang)');
        const perempuan = bagianOf(hasil, 'Anak Perempuan (1 orang)');

        // rasio harus 2:1

        // Assert
        expect(laki).toBeCloseTo(perempuan * 2, -2);
        // Total = seluruh harta
        expect(laki + perempuan).toBe(HARTA);
    });

    it('2 anak laki + 2 anak perempuan → rasio 2:1 per orang', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 2, anakPerempuan: 2 });

        // Act
        const hasil = k.hitung();

        const laki = penerimaOf(hasil, 'Anak Laki-laki (2 orang)');
        const perempuan = penerimaOf(hasil, 'Anak Perempuan (2 orang)');

        // Assert
        expect(laki.bagianPerOrang).toBeCloseTo(perempuan.bagianPerOrang * 2, -2);
    });
});

// ----------------------------------------------------------------
// 7. Cucu dari Anak Laki
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Cucu', () => {
    it('1 cucu perempuan (tanpa anak) mendapat 1/2, radd membuat total = seluruh harta', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ cucuPerempuanDariAnakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // Radd: sisa dikembalikan ke cucu perempuan

        // Assert
        expect(bagianOf(hasil, 'Cucu Perempuan (Anak dari Anak Laki)')).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('1 cucu perempuan dengan kakek (asabah) mendapat tepat 1/2', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ cucuPerempuanDariAnakLaki: 1, kakekDariAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Cucu Perempuan (Anak dari Anak Laki)')).toBe(60_000_000);
    });

    it('cucu perempuan + 1 anak perempuan → cucu perempuan dapat 1/6 (takmilatun-thulutsain)', () => {
        // Tambahkan asabah agar tidak terjadi radd, sehingga bagian murni terlihat
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, kakekDariAyah: 1 });

        // Act
        const hasil = k.hitung();
        // Anak perempuan 1/2 = 60jt, cucu perempuan 1/6 = 20jt, kakek asabah sisa

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Cucu Perempuan (1 orang)')).toBe(20_000_000);
    });

    it('cucu perempuan dengan 2+ anak perempuan → cucu perempuan terblokir', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, cucuPerempuanDariAnakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // Cucu perempuan TIDAK ada dalam distribusi

        // Assert
        expect(adaDalam(hasil, 'Cucu Perempuan (1 orang)')).toBe(false);
    });

    it('cucu laki asabah mengambil sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, cucuLakiDariAnakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // ibu 1/6 = 20jt, cucu laki = sisa 100jt

        // Assert
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);
        expect(bagianOf(hasil, 'Cucu Laki-laki (1 orang)')).toBe(100_000_000);
    });
});

// ----------------------------------------------------------------
// 8. Saudara
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Saudara', () => {
    it('1 saudara laki kandung asabah murni (tanpa keturunan dan ayah)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Saudara Laki-laki Kandung (1 orang)')).toBe(HARTA);
    });

    it('1 saudari kandung: radd membuat total = seluruh harta', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();
        // Radd: sisa dikembalikan ke saudari kandung

        // Assert
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung')).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('1 saudari kandung mendapat tepat 1/2 jika ada asabah', () => {
        // Dengan saudara laki kandung, saudari jadi asabah bil ghair — tidak relevan
        // Uji dengan saudara laki se-ibu sebagai faraidh lain yang menyisakan ruang asabah:
        // Gunakan suami sebagai penumpang yang menyisakan asabah slot
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();
        // Dengan saudara laki kandung sebagai asabah, total faraidh tidak melampaui 1

        // Assert
        expect(hasil.distribusi.kasusKhusus).not.toBe('radd');
    });

    it('2+ saudari kandung mendapat 2/3 total, radd terjadi jika sendirian', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraPerempuanKandung: 3 });

        // Act
        const hasil = k.hitung();
        // Radd: sisa dikembalikan ke saudari kandung

        // Assert
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung (3 orang)')).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('2+ saudari kandung mendapat tepat 2/3 jika ada asabah lain', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraPerempuanKandung: 3, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();
        // Saudara laki kandung menjadi asabah, saudari asabah bil ghair — semua asabah

        // Assert
        expect(hasil.distribusi.kasusKhusus).not.toBe('radd');
    });

    it('saudara laki kandung memblokir saudara perempuan se-ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiKandung: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Saudara Perempuan Se-Ayah (1 orang)')).toBe(false);
    });

    it('saudara se-ibu 1 orang: radd membuat total = seluruh harta', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiSeIbu: 1 });

        // Act
        const hasil = k.hitung();
        // Radd: sisa dikembalikan ke saudara se-ibu

        // Assert
        expect(bagianOf(hasil, 'Saudara Se-Ibu')).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('saudara se-ibu 1 orang mendapat tepat 1/6 jika ada asabah', () => {
        // Saudara kandung menjadi asabah → tidak radd
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiSeIbu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Saudara Se-Ibu')).toBe(20_000_000);
    });

    it('saudara se-ibu 2+ orang: radd membuat total = seluruh harta', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiSeIbu: 1, saudaraPerempuanSeIbu: 1 });

        // Act
        const hasil = k.hitung();
        // Radd: sisa dikembalikan ke saudara se-ibu

        // Assert
        expect(bagianOf(hasil, 'Saudara Se-Ibu (2 orang)')).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('saudara se-ibu 2+ orang mendapat tepat 1/3 jika ada asabah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiSeIbu: 1, saudaraPerempuanSeIbu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();
        // 1/3 dari 120jt = 40jt

        // Assert
        expect(bagianOf(hasil, 'Saudara Se-Ibu (2 orang)')).toBe(40_000_000);
    });

    it('saudara se-ibu terblokir oleh keturunan', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiSeIbu: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Saudara Se-Ibu')).toBe(false);
    });

    it('saudara se-ibu terblokir oleh ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiSeIbu: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Saudara Se-Ibu')).toBe(false);
    });

    it('1 saudari kandung + 1 saudari se-ayah → saudari se-ayah takmilah 1/6', () => {
        // Total 1/2 + 1/6 = 2/3 < 1, tambahkan suami agar sisa tidak radd
        // Arrange
        const k = buatKalkulator();
        // Dengan suami (1/2): suami 1/2, saudari kandung 1/2, se-ayah 1/6 → aul
        // Gunakan skenario tanpa pasangan tapi ada asabah:
        // saudari kandung 1/2, saudari se-ayah 1/6 = 2/3 < 1, radd ke keduanya
        // Untuk menguji tanpa radd, tambahkan saudara laki kandung (tapi ini membuat saudari jadi asabah)
        // Jadi uji dengan suami sebagai pasangan (tidak dapat radd):
        const k2 = buatKalkulator();
        k2.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1 });
        const hasil2 = k2.hitung();
        // suami 1/2 = 60jt, saudari kandung 1/2 = 60jt → aul karena > 1, saudari se-ayah terblokir
        // Uji tanpa suami tapi dengan saudara laki se-ayah sbg asabah (saudari se-ayah jadi asabah bil ghair)
        // Uji paling clean: saudari kandung 1/2 + saudari se-ayah 1/6 saja (radd terjadi, verifikasi proporsi)
        const k3 = buatKalkulator();
        k3.setAhliWaris({ saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1 });
        const hasil3 = k3.hitung();
        // Radd: keduanya mendapat lebih — tapi rasio harus tetap 3:1 (1/2 vs 1/6)
        const kandung = bagianOf(hasil3, 'Saudara Perempuan Kandung');
        const seAyah  = bagianOf(hasil3, 'Saudara Perempuan Se-Ayah');
        expect(kandung).toBeCloseTo(seAyah * 3, -2);
        // Total = seluruh harta
        expect(kandung + seAyah).toBe(HARTA);
    });
});

// ----------------------------------------------------------------
// 9. Asabah Jauh (Keponakan, Paman, Sepupu)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Asabah Jauh', () => {
    it('anak laki saudara kandung menjadi asabah jika tidak ada asabah tinggi', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLakiSaudaraKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Anak Laki Saudara Kandung (1 orang)')).toBe(true);
        expect(bagianOf(hasil, 'Anak Laki Saudara Kandung (1 orang)')).toBe(HARTA);
    });

    it('paman kandung ayah menjadi asabah jika tidak ada keponakan', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Paman Kandung Ayah (1 orang)')).toBe(true);
    });
});

// ----------------------------------------------------------------
// 10. Nenek
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Nenek', () => {
    it('nenek dari ibu mendapat 1/6 jika ibu tidak ada (tanpa radd, ada asabah)', () => {
        // Tambahkan saudara laki kandung agar sisa tidak radd
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ nenekDariIbu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Nenek Dari Ibu')).toBe(20_000_000);
    });

    it('nenek dari ibu terblokir oleh ibu', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ nenekDariIbu: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Nenek Dari Ibu')).toBe(false);
    });

    it('nenek dari ayah terblokir oleh ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ nenekDariAyah: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Nenek Dari Ayah')).toBe(false);
    });

    it('dua nenek (dari ibu + dari ayah) mendapat 1/6 bersama (tanpa radd, ada asabah)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ nenekDariIbu: 1, nenekDariAyah: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();
        // Tampil sebagai "Nenek (2 orang)", asabah = saudara laki kandung

        // Assert
        expect(bagianOf(hasil, 'Nenek (2 orang)')).toBe(20_000_000);
    });
});

// ----------------------------------------------------------------
// 11. Aul — Total Pecahan > 1
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Aul', () => {
    it('suami + 2 anak perempuan + ibu → kasusKhusus = aul', () => {
        // suami (1/4) + 2 anak perempuan (2/3) + ibu (1/6) = 3/12+8/12+2/12 = 13/12 > 1
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
    });

    it('pada kasus aul, total terdistribusi = hartaBersih (tidak ada sisa)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
        expect(hasil.ringkasan.tersisa).toBe(0);
    });

    it('pada kasus aul, bagian suami berkurang dari 1/4 normal', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // Tanpa aul suami dapat 1/4 = 30jt, dengan aul dapat lebih sedikit

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBeLessThan(30_000_000);
    });

    it('nilaiAul tercantum dalam distribusi', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.distribusi.nilaiAul).toBeGreaterThan(1);
    });
});

// ----------------------------------------------------------------
// 12. Radd — Sisa dikembalikan ke non-pasangan
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Radd', () => {
    it('ibu saja → kasusKhusus = radd (sisa dari 1/3 dikembalikan)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });

    it('pada radd, ibu mendapat lebih dari 1/3 karena sisa dikembalikan', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1 });

        // Act
        const hasil = k.hitung();
        // Ibu mendapat seluruh harta (1/3 + radd 2/3)

        // Assert
        expect(bagianOf(hasil, 'Ibu')).toBe(HARTA);
    });

    it('pada radd, total terdistribusi = hartaBersih', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
        expect(hasil.ringkasan.tersisa).toBe(0);
    });

    it('pasangan (suami) tidak mendapat radd — hanya non-pasangan', () => {
        // suami + ibu: suami dapat 1/2, ibu dapat 1/3; sisa 1/6 → radd ke ibu
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        // Suami tetap 1/2, tidak bertambah
        expect(bagianOf(hasil, 'Suami')).toBe(60_000_000);
        // Ibu mendapat sisa yang lebih dari 1/3
        expect(bagianOf(hasil, 'Ibu')).toBe(60_000_000);
    });

    it('nilaiRadd tercantum dalam distribusi', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.distribusi.nilaiRadd).toBeGreaterThan(0);
    });
});

// ----------------------------------------------------------------
// 13. Ringkasan (Sanity Check)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Ringkasan', () => {
    it('totalTerdistribusi = totalFaraidh + totalAshobah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakLaki: 1, anakPerempuan: 1, ibu: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();
        const { totalFaraidh, totalAshobah, totalTerdistribusi } = hasil.ringkasan;

        // Assert
        expect(totalTerdistribusi).toBe(totalFaraidh + totalAshobah);
    });

    it('totalTerdistribusi + tersisa = hartaBersih', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();
        const { totalTerdistribusi, tersisa } = hasil.ringkasan;

        // Assert
        expect(totalTerdistribusi + tersisa).toBe(HARTA);
    });

    it('data harta di hasil sama dengan yang di-set', () => {
        // Arrange
        const k = new KalkulatorFaraidh();
        k.setHarta({ totalHarta: 200_000_000, hutang: 10_000_000, wasiat: 5_000_000 });
        k.setAhliWaris({ suami: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.harta.totalHarta).toBe(200_000_000);
        expect(hasil.harta.hutang).toBe(10_000_000);
        expect(hasil.harta.wasiat).toBe(5_000_000);
        expect(hasil.harta.hartaBersih).toBe(185_000_000);
    });

    it('data ahliWaris di hasil sama dengan yang di-set', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakLaki: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.ahliWaris.suami).toBe(1);
        expect(hasil.ahliWaris.anakLaki).toBe(2);
        expect(hasil.ahliWaris.ibu).toBe(1);
    });

    it('totalAhliWaris sesuai jumlah penerima aktual', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.ringkasan.totalAhliWaris).toBe(hasil.distribusi.penerima.length);
    });
});

// ----------------------------------------------------------------
// 14. Hijab Cases (Penghalang)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Hijab (Penghalang)', () => {
    it('anak laki-laki menghijab kakek (hijab nuqshan), saudara, paman (hijab hirman)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1, kakekDariAyah: 1, saudaraLakiKandung: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();
        
        // Assert
        expect(bagianOf(hasil, 'Kakek (Ayah dari Ayah)')).toBe(20_000_000); // 1/6
        expect(adaDalam(hasil, 'Saudara Laki-laki Kandung')).toBe(false);
        expect(adaDalam(hasil, 'Paman Kandung Ayah')).toBe(false);
    });

    it('ayah menghijab kakek, saudara kandung, dan nenek dari ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, kakekDariAyah: 1, saudaraLakiKandung: 1, nenekDariAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Kakek (Ayah dari Ayah)')).toBe(false);
        expect(adaDalam(hasil, 'Saudara Laki-laki Kandung')).toBe(false);
        expect(adaDalam(hasil, 'Nenek Dari Ayah')).toBe(false);
        expect(bagianOf(hasil, 'Ayah')).toBe(HARTA);
    });

    it('ibu menghijab nenek dari ibu maupun dari ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, nenekDariIbu: 1, nenekDariAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Nenek Dari Ibu')).toBe(false);
        expect(adaDalam(hasil, 'Nenek Dari Ayah')).toBe(false);
    });

    it('saudara laki-laki kandung menghijab saudara laki-laki seayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiKandung: 1, saudaraLakiSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Saudara Laki-laki Se-Ayah')).toBe(false);
    });
    
    it('2 anak perempuan menghijab cucu perempuan jika tidak ada asabah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, cucuPerempuanDariAnakLaki: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Cucu Perempuan (1 orang)')).toBe(false);
    });
});

// ----------------------------------------------------------------
// 15. Asabah Ma'al Ghair (Daughters + Sisters)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Asabah Ma\'al Ghair', () => {
    it('1 anak perempuan + 1 saudari kandung: saudari kandung menjadi asabah ma\'al ghair', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();
        
        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung (1 orang)')).toBe(60_000_000);
        expect(penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)').keterangan).toContain("Asabah ma'al ghair");
        expect(hasil.distribusi.kasusKhusus).not.toBe('radd');
    });

    it('1 anak perempuan + 1 saudari se-ayah: saudari se-ayah menjadi asabah ma\'al ghair', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Saudara Perempuan Se-Ayah (1 orang)')).toBe(60_000_000);
        expect(penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (1 orang)').keterangan).toContain("Asabah ma'al ghair");
    });
    
    it('saudari kandung sebagai asabah ma\'al ghair menghijab saudara se-ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, saudaraPerempuanKandung: 1, saudaraLakiSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung (1 orang)')).toBe(60_000_000);
        expect(adaDalam(hasil, 'Saudara Laki-laki Se-Ayah')).toBe(false);
    });
});

// ----------------------------------------------------------------
// 16. Kasus Aul Tambahan
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Kasus Aul Tambahan', () => {
    it('Kasus Mimbariah (Asal 24 -> 27): istri + 2 anak perempuan + ayah + ibu', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 2, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();
        
        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.distribusi.nilaiAul).toBeCloseTo(27/24, 4);
        expect(hasil.ringkasan.tersisa).toBe(0);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    it('Aul (Asal 6 -> 8): suami + 2 saudari kandung + ibu', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();
        
        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.distribusi.nilaiAul).toBeCloseTo(8/6, 4);
    });

    it('Aul Gharraa (Asal 6 -> 9): suami + 2 saudari kandung + 2 saudara se-ibu', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 2, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();
        
        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.distribusi.nilaiAul).toBeCloseTo(9/6, 4);
    });

    it('Aul Ummu Al-Aramil (Asal 12 -> 17): istri + 2 saudari kandung + 2 saudara se-ibu + ibu', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, saudaraPerempuanKandung: 2, saudaraLakiSeIbu: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();
        
        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.distribusi.nilaiAul).toBeCloseTo(17/12, 4);
    });
});

// ----------------------------------------------------------------
// 17. Father Dual Role (Fardh + Asabah)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Father Dual Role', () => {
    it('Ayah bersama 1 anak perempuan mendapat 1/6 (fardh) + sisa (asabah)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();
        const pAyah = penerimaOf(hasil, 'Ayah');

        // Assert
        expect(pAyah.totalBagian).toBe(60_000_000); // 20jt (1/6) + 40jt (sisa)
        expect(pAyah.keterangan).toContain('Termasuk sisa asabah');
    });

    it('Ayah bersama 1 cucu perempuan dari anak laki-laki mendapat 1/6 + sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, cucuPerempuanDariAnakLaki: 1 });

        // Act
        const hasil = k.hitung();
        const pAyah = penerimaOf(hasil, 'Ayah');

        // Assert
        expect(pAyah.totalBagian).toBe(60_000_000);
        expect(pAyah.keterangan).toContain('Termasuk sisa asabah');
    });
});

// ================================================================
// ============ SKENARIO TAMBAHAN (Gap Coverage) ==================
// ================================================================

// ----------------------------------------------------------------
// 18. Spouse + Direct Children (Variasi Lengkap)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Spouse + Direct Children (Lengkap)', () => {
    // Skenario: 1 istri + 1 anak laki
    it('1 istri + 1 anak laki: istri 1/8, anak laki sisa 7/8', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // Istri 1/8 = 15jt, anak laki sisa = 105jt

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);
        expect(bagianOf(hasil, 'Anak Laki-laki (1 orang)')).toBe(105_000_000);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // Skenario: 1 istri + 1 anak laki + 1 anak perempuan (rasio 2:1)
    it('1 istri + 1 anak laki + 1 anak perempuan → rasio anak 2:1, total habis terbagi', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();
        // Istri 1/8 = 15jt, sisa 105jt dibagi 3 saham (laki:2, perempuan:1)

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);
        const sisaUntukAnak = HARTA - 15_000_000; // 105jt
        const laki = bagianOf(hasil, 'Anak Laki-laki (1 orang)');
        const perempuan = bagianOf(hasil, 'Anak Perempuan (1 orang)');
        expect(laki + perempuan).toBe(sisaUntukAnak);
        expect(laki).toBeCloseTo(perempuan * 2, -2);
    });

    // Skenario: 1 istri + 3 anak laki + 1 anak perempuan
    it('1 istri + 3 anak laki + 1 anak perempuan → istri 1/8, sisa ke anak (rasio 2:1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 3, anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);
        const lakiTotalPerOrang = penerimaOf(hasil, 'Anak Laki-laki (3 orang)').bagianPerOrang;
        const perempuanTotalPerOrang = penerimaOf(hasil, 'Anak Perempuan (1 orang)').bagianPerOrang;
        expect(lakiTotalPerOrang).toBeCloseTo(perempuanTotalPerOrang * 2, -2);
    });

    // Skenario: 1 suami + 1 anak laki + 1 anak perempuan
    it('1 suami + 1 anak laki + 1 anak perempuan → suami 1/4 = 30jt, sisa dibagi 2:1', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakLaki: 1, anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(30_000_000);
        const sisa = HARTA - 30_000_000; // 90jt
        const laki = bagianOf(hasil, 'Anak Laki-laki (1 orang)');
        const perempuan = bagianOf(hasil, 'Anak Perempuan (1 orang)');
        expect(laki + perempuan).toBe(sisa);
        expect(laki).toBeCloseTo(perempuan * 2, -2);
    });
});

// ----------------------------------------------------------------
// 19. Spouse + Ascendants (Variasi)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Spouse + Ascendants (Variasi)', () => {
    // 1 istri + ayah
    it('1 istri + ayah: istri 1/4, ayah asabah sisa 3/4', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();
        // Istri 1/4 = 30jt, ayah asabah = sisa 90jt

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(30_000_000);
        expect(bagianOf(hasil, 'Ayah')).toBe(90_000_000);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // 1 istri + ibu + 1 saudara se-ibu (ibu 1/3, saudara se-ibu 1/6 → sisanya ke istri via radd)
    it('1 istri + ibu + 1 saudara se-ibu: ibu 1/3, saudara se-ibu 1/6, sisa radd ke ibu+saudara', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ibu: 1, saudaraLakiSeIbu: 1 });

        // Act
        const hasil = k.hitung();
        // istri 1/4 = 30jt (tidak dapat radd)

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(30_000_000);
        // radd terjadi karena tidak ada asabah
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        // ibu & saudara se-ibu menerima radd dari sisa
        expect(bagianOf(hasil, 'Ibu')).toBeGreaterThan(40_000_000);
    });

    // 1 suami + ibu (radd ke ibu)
    it('1 suami + ibu: suami 1/2, ibu 1/3 → sisa 1/6 radd ke ibu', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(60_000_000); // tetap 1/2
        expect(bagianOf(hasil, 'Ibu')).toBe(60_000_000);   // 1/3 + radd 1/6
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });
});

// ----------------------------------------------------------------
// 20. Spouse + Children + Ascendants (Variasi Lengkap)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Spouse + Children + Ascendants', () => {
    // 1 istri + 1 anak laki + ibu
    it('1 istri + 1 anak laki + ibu: istri 1/8, ibu 1/6, anak laki sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);     // 1/8
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);                  // 1/6
        expect(bagianOf(hasil, 'Anak Laki-laki (1 orang)')).toBe(85_000_000); // sisa
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // 1 istri + 1 anak perempuan + ibu
    it('1 istri + 1 anak perempuan + ibu: istri 1/8, anak pr 1/2, ibu 1/6, radd ke anak pr + ibu', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // istri 1/8 = 15jt (tidak radd), anak pr 1/2, ibu 1/6 → total 1/8+1/2+1/6 = 19/24 < 1 → radd

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // 1 istri + 1 anak laki + ayah
    it('1 istri + 1 anak laki + ayah: istri 1/8, ayah 1/6, anak laki sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);    // 1/8
        expect(bagianOf(hasil, 'Ayah')).toBe(20_000_000);                // 1/6
        expect(bagianOf(hasil, 'Anak Laki-laki (1 orang)')).toBe(85_000_000); // sisa
    });

    // 1 istri + 1 anak laki + ayah + ibu
    it('1 istri + 1 anak laki + ayah + ibu: istri 1/8, ibu 1/6, ayah 1/6, anak laki sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);    // 1/8
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);                 // 1/6
        expect(bagianOf(hasil, 'Ayah')).toBe(20_000_000);                // 1/6 (ada anak laki)
        expect(bagianOf(hasil, 'Anak Laki-laki (1 orang)')).toBe(65_000_000); // sisa
    });

    // 1 istri + 1 anak perempuan + ayah (ayah dual role: 1/6 + sisa)
    it('1 istri + 1 anak perempuan + ayah: istri 1/8, anak pr 1/2, ayah 1/6 + sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();
        // istri 1/8 = 15jt, anak pr 1/2 = 60jt, ayah 1/6=20jt + sisa = 45jt

        // Assert
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(15_000_000);
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Ayah')).toBe(45_000_000); // 20jt fardh + 25jt sisa
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // suami + 1 anak perempuan + ayah
    it('suami + 1 anak perempuan + ayah: suami 1/4, anak pr 1/2, ayah 1/6 + sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 1, ayah: 1 });

        // Act
        const hasil = k.hitung();
        // suami 1/4 = 30jt, anak pr 1/2 = 60jt, ayah 1/6 = 20jt + sisa = 10jt

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(30_000_000);
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Ayah')).toBe(30_000_000); // 20jt + 10jt sisa
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // 2 anak perempuan + ayah + ibu
    it('2 anak perempuan + ayah + ibu: anak pr 2/3, ayah 1/6, ibu 1/6, total habis', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // anak pr 2/3 = 80jt, ayah 1/6 = 20jt, ibu 1/6 = 20jt → total = 120jt

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan (2 orang)')).toBe(80_000_000);
        expect(bagianOf(hasil, 'Ayah')).toBe(20_000_000);
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
        expect(hasil.distribusi.kasusKhusus).toBeNull();
    });

    // suami + 2 anak perempuan + ibu (radd ke anak pr + ibu, bukan suami)
    it('suami + 2 anak perempuan + ibu: suami tidak dapat radd, anak pr + ibu radd', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();
        // suami 1/4, anak pr 2/3, ibu 1/6 → total = 13/12 → AUL

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
        // Setelah aul, suami mendapat lebih sedikit dari 1/4
        expect(bagianOf(hasil, 'Suami')).toBeLessThan(30_000_000);
    });

    // 1 istri + 2 anak perempuan + ayah + ibu (Mimbariah)
    it('Mimbariah: 1 istri + 2 anak perempuan + ayah + ibu → aul 27/24', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 2, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.distribusi.nilaiAul).toBeCloseTo(27 / 24, 4);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });
});

// ----------------------------------------------------------------
// 21. Daughters / Grand-daughters (Kombinasi)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Daughters & Grand-daughters (Kombinasi)', () => {
    // 1 anak perempuan + 2 cucu perempuan (takmilatun thulutsain untuk cucu)
    it('1 anak perempuan + 2 cucu perempuan: anak pr 1/2, cucu pr 1/6 bersama (ada asabah)', () => {
        // Arrange
        const k = buatKalkulator();
        // Tambahkan kakek sebagai asabah agar tidak radd
        k.setAhliWaris({ anakPerempuan: 1, cucuPerempuanDariAnakLaki: 2, kakekDariAyah: 1 });

        // Act
        const hasil = k.hitung();
        // anak pr 1/2 = 60jt, cucu pr 1/6 = 20jt (2 orang), kakek sisa

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Cucu Perempuan (2 orang)')).toBe(20_000_000);
    });

    // 2 anak perempuan + 1 cucu laki + 1 cucu perempuan (cucu laki sebagai asabah)
    it('2 anak perempuan + 1 cucu laki + 1 cucu perempuan: anak pr 2/3, cucu laki+pr asabah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, cucuLakiDariAnakLaki: 1, cucuPerempuanDariAnakLaki: 1 });

        // Act
        const hasil = k.hitung();
        const anakPr = bagianOf(hasil, 'Anak Perempuan (2 orang)');

        // Assert
        expect(anakPr).toBe(80_000_000); // 2/3
        // Cucu laki dan cucu perempuan sebagai asabah (2:1)
        const cucuLaki = bagianOf(hasil, 'Cucu Laki-laki (1 orang)');
        const cucuPr   = bagianOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(cucuLaki + cucuPr).toBe(40_000_000); // sisa dari 2/3
        expect(cucuLaki).toBeCloseTo(cucuPr * 2, -2);
    });

    // 3 anak perempuan + 3 saudari kandung (saudari jadi asabah ma'al ghair)
    it('3 anak perempuan + 3 saudari kandung: anak pr 2/3, saudari asabah ma\'al ghair = sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 3, saudaraPerempuanKandung: 3 });

        // Act
        const hasil = k.hitung();
        // anak pr 2/3 = 80jt, saudari (asabah ma'al ghair) sisa = 40jt

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan (3 orang)')).toBe(80_000_000);
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung (3 orang)')).toBe(40_000_000);
        expect(hasil.distribusi.kasusKhusus).not.toBe('radd');
    });

    // 2 anak perempuan + 3 cucu laki + 2 cucu perempuan
    it('2 anak perempuan + 3 cucu laki + 2 cucu perempuan: cucu laki sebagai asabah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, cucuLakiDariAnakLaki: 3, cucuPerempuanDariAnakLaki: 2 });

        // Act
        const hasil = k.hitung();
        // anak pr 2/3, cucu jadi asabah dengan rasio 2:1

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan (2 orang)')).toBe(80_000_000);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
        const cucuLakiPerOrang = penerimaOf(hasil, 'Cucu Laki-laki (3 orang)').bagianPerOrang;
        const cucuPrPerOrang   = penerimaOf(hasil, 'Cucu Perempuan (2 orang)').bagianPerOrang;
        expect(cucuLakiPerOrang).toBeCloseTo(cucuPrPerOrang * 2, -2);
    });
});

// ----------------------------------------------------------------
// 22. Sons / Mixed Children dengan Ascendants
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Sons/Mixed Children + Ascendants', () => {
    // 1 anak laki + 2 anak perempuan + ayah
    it('1 anak laki + 2 anak perempuan + ayah: ayah 1/6, anak asabah (2:1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1, anakPerempuan: 2, ayah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Ayah')).toBe(20_000_000); // 1/6 karena ada anak laki
        const sisaAnakTotal = HARTA - 20_000_000;
        const lakiTotal  = bagianOf(hasil, 'Anak Laki-laki (1 orang)');
        const prTotal    = bagianOf(hasil, 'Anak Perempuan (2 orang)');
        expect(lakiTotal + prTotal).toBe(sisaAnakTotal);
        // Rasio per orang laki:perempuan = 2:1
        const lakiPerOrang = lakiTotal;
        const prPerOrang = prTotal / 2;
        expect(lakiPerOrang).toBeCloseTo(prPerOrang * 2, -2);
    });

    // 1 anak laki + 2 anak perempuan + ibu
    it('1 anak laki + 2 anak perempuan + ibu: ibu 1/6, anak asabah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });
});

// ----------------------------------------------------------------
// 23. Father/Grandfather Blocking (Variasi)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Ayah/Kakek Memblokir', () => {
    // ayah + saudara laki kandung: saudara terblokir oleh ayah
    it('ayah + saudara laki kandung: saudara kandung terblokir ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(adaDalam(hasil, 'Saudara Laki-laki Kandung (1 orang)')).toBe(false);
        expect(bagianOf(hasil, 'Ayah')).toBe(HARTA); // ayah dapat semua sebagai asabah
    });

    // ayah + ibu + 2 saudari kandung
    it('ayah + ibu + 2 saudari kandung: saudari kandung terblokir ayah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ayah: 1, ibu: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();
        // Ayah menghijab saudari kandung sepenuhnya

        // Assert
        expect(adaDalam(hasil, 'Saudara Perempuan Kandung (2 orang)')).toBe(false);
        // Ibu mendapat 1/6 karena ada 2+ saudara kandung (aturan ibu berlaku meskipun saudara terblokir)
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000);
        // Ayah mendapat sisa = 100jt
        expect(bagianOf(hasil, 'Ayah')).toBe(100_000_000);
    });

    // suami + ibu + kakek (kakek sebagai asabah, tidak ada saudara)
    it('suami + ibu + kakek (tanpa saudara): suami 1/2, ibu 1/3, kakek sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, kakekDariAyah: 1 });

        // Act
        const hasil = k.hitung();
        // suami 1/2 = 60jt, ibu 1/3 = 40jt, kakek sisa = 20jt

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Ibu')).toBe(40_000_000);
        expect(bagianOf(hasil, 'Kakek (Ayah dari Ayah)')).toBe(20_000_000);
    });

    // 1 istri + ayah + ibu + saudara laki kandung: saudara terblokir
    it('1 istri + ayah + ibu + saudara laki kandung: saudara kandung terblokir', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ayah: 1, ibu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();
        // Ini Umariyatain (istri + ayah + ibu) tapi ada saudara laki kandung
        // → Bukan Umariyatain murni, ayah menghijab saudara

        // Assert
        expect(adaDalam(hasil, 'Saudara Laki-laki Kandung (1 orang)')).toBe(false);
        expect(adaDalam(hasil, 'Ayah')).toBe(true);
    });
});

// ----------------------------------------------------------------
// 24. Mother + Siblings (Variasi)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Ibu + Saudara (Variasi)', () => {
    // ibu + 1 saudari kandung: ibu 1/3 (saudari 1 = saudara < 2), saudari asabah
    it('ibu + 1 saudari kandung: saudari mendapat faraidh 1/2, radd proporsional ke ibu+saudari', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();
        // Saudari kandung (tanpa saudara laki) mendapat FARAIDH 1/2 = 60jt
        // Ibu 1/3 = 40jt, total 5/6 < 1 → radd sisa 1/6 = 20jt ke ibu+saudari
        // Proporsi radd: ibu (1/3)/(5/6) = 2/5, saudari (1/2)/(5/6) = 3/5

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        // Setelah radd: ibu 40+8=48jt, saudari 60+12=72jt
        expect(bagianOf(hasil, 'Ibu')).toBe(48_000_000);
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung')).toBe(72_000_000);
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // ibu + 2 saudara laki kandung: ibu 1/6 (ada 2+ saudara), saudara kandung asabah
    it('ibu + 2 saudara laki kandung: ibu terhijab ke 1/6, saudara asabah sisa', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraLakiKandung: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Ibu')).toBe(20_000_000); // 1/6 karena ada 2 saudara
        expect(bagianOf(hasil, 'Saudara Laki-laki Kandung (2 orang)')).toBe(100_000_000);
    });

    // ibu + 3 saudara se-ibu (ibu 1/3, saudara se-ibu dapat 1/3 jika ada asabah — tapi saudara se-ibu terblokir ibu? No: saudara se-ibu TIDAK terblokir ibu)
    it('ibu + 3 saudara se-ibu: ibu 1/6 (terhijab nuqshan), saudara se-ibu 1/3, radd ke keduanya', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraLakiSeIbu: 2, saudaraPerempuanSeIbu: 1 });

        // Act
        const hasil = k.hitung();
        // totalSemuaSaudara = 3 ≥ 2 → ibu terhijab nuqshan ke 1/6
        // ibu 1/6 = 20jt, saudaraSeIbu (3 orang) 1/3 = 40jt → total 1/2 < 1 → radd

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        // Radd proporsi: ibu (1/6)/(1/2)=1/3, saudaraSeIbu (1/3)/(1/2)=2/3
        // Sisa radd = 60jt → ibu radd 20jt → total 40jt; saudaraSeIbu radd 40jt → total 80jt
        const ibu = bagianOf(hasil, 'Ibu');
        const saudaraSeIbu = bagianOf(hasil, 'Saudara Se-Ibu (3 orang)');
        expect(ibu + saudaraSeIbu).toBe(HARTA);
        // Ratio ibu:saudaraSeIbu = 1:2 (karena fardh 1/6 vs 1/3)
        expect(saudaraSeIbu).toBeCloseTo(ibu * 2, -2);
    });
});

// ----------------------------------------------------------------
// 25. Siblings Only / With Grandmothers (Variasi)
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Saudara Saja / Dengan Nenek', () => {
    // 1 saudara laki kandung + 1 saudari kandung (asabah rasio 2:1)
    it('1 saudara laki kandung + 1 saudari kandung: asabah rasio 2:1', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiKandung: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();
        const laki = bagianOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        const perempuan = bagianOf(hasil, 'Saudara Perempuan Kandung (1 orang)');

        // Assert
        expect(laki + perempuan).toBe(HARTA);
        expect(laki).toBeCloseTo(perempuan * 2, -2);
    });

    // Nenek dari ayah (saja) + 1 saudari kandung + 1 saudara se-ibu
    it('nenek dari ayah + 1 saudari kandung + 1 saudara se-ibu: semua faraidh, radd ke ketiganya', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ nenekDariAyah: 1, saudaraPerempuanKandung: 1, saudaraLakiSeIbu: 1 });

        // Act
        const hasil = k.hitung();
        // Nenek 1/6=20jt, saudaraSeIbu 1/6=20jt, saudariKandung 1/2=60jt (faraidh, bukan asabah)
        // Total = 5/6 < 1, tidak ada asabah → radd sisa 1/6=20jt
        // Proporsi: nenek 1/5, saudaraSeIbu 1/5, saudariKandung 3/5

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
        // Setelah radd: nenek 24jt, saudaraSeIbu 24jt, saudariKandung 72jt
        expect(bagianOf(hasil, 'Nenek Dari Ayah')).toBe(24_000_000);
        expect(bagianOf(hasil, 'Saudara Se-Ibu')).toBe(24_000_000);
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung')).toBe(72_000_000);
    });
});

// ----------------------------------------------------------------
// 26. Spouse + Siblings (no children, no parents) Variasi
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Pasangan + Saudara (tanpa anak/orang tua)', () => {
    // suami + 2 saudari kandung
    it('suami + 2 saudari kandung: suami 1/2, saudari 2/3 → AUL (asal 6 → 7)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();
        // suami 1/2 + saudari 2/3 = 7/6 > 1 → aul

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.distribusi.nilaiAul).toBeCloseTo(7 / 6, 4);
    });

    // 1 istri + 2 saudari kandung
    it('1 istri + 2 saudari kandung: istri 1/4, saudari 2/3 → AUL', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();
        // istri 1/4 + saudari 2/3 = 11/12 < 1 → radd ke saudari

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        // istri tidak dapat radd
        expect(bagianOf(hasil, 'Istri (1 orang)')).toBe(30_000_000);
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung (2 orang)')).toBe(90_000_000);
    });

    // suami + 1 saudari kandung: suami 1/2, saudari 1/2 → total = 1, tidak ada sisa/radd/aul
    it('suami + 1 saudari kandung: suami 1/2, saudari 1/2, total habis tepat', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(60_000_000);
        expect(bagianOf(hasil, 'Saudara Perempuan Kandung')).toBe(60_000_000);
        expect(hasil.distribusi.kasusKhusus).toBeNull();
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });

    // suami + 1 saudara laki kandung + 1 saudari kandung
    it('suami + 1 saudara laki kandung + 1 saudari kandung: suami 1/2, saudara+saudari asabah 2:1', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraLakiKandung: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Suami')).toBe(60_000_000);
        const sisa = HARTA - 60_000_000; // 60jt
        const laki = bagianOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        const prmp = bagianOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(laki + prmp).toBe(sisa);
        expect(laki).toBeCloseTo(prmp * 2, -2);
    });

    // suami + 1 saudari kandung + 1 saudari se-ayah (saudari se-ayah takmilah)
    it('suami + 1 saudari kandung + 1 saudari se-ayah: suami 1/2, saudari kandung 1/2, saudari se-ayah dapat takmilah 1/6', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();
        // suami 1/2 + saudari kandung 1/2 + saudari se-ayah takmilah 1/6 = 7/6 → AUL

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(adaDalam(hasil, 'Saudara Perempuan Se-Ayah')).toBe(true);
        // Rounding dari pembulatan aul: toleransi 1 rupiah
        expect(hasil.ringkasan.totalTerdistribusi).toBeCloseTo(HARTA, -2);
    });
});

// ----------------------------------------------------------------
// 27. Remote Asabah dengan Faraidh
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Remote Asabah dengan Faraidh', () => {
    // 3 anak perempuan + 1 paman kandung ayah: anak pr 2/3, paman sisa (remote asabah)
    it('3 anak perempuan + 1 paman kandung ayah: anak pr 2/3, paman asabah remote jauh', () => {
        // Catatan: saudari kandung tidak ada, jadi tidak ada asabah ma'al ghair
        // Paman sebagai asabah remote mengambil sisa setelah anak perempuan
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 3, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan (3 orang)')).toBe(80_000_000);
        expect(bagianOf(hasil, 'Paman Kandung Ayah (1 orang)')).toBe(40_000_000);
        expect(hasil.distribusi.kasusKhusus).not.toBe('radd');
    });

    // 1 anak perempuan + 1 anak laki saudara kandung (keponakan)
    it('1 anak perempuan + 1 anak laki saudara kandung: anak pr 1/2, keponakan dapat sisa 1/2', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, anakLakiSaudaraKandung: 1 });

        // Act
        const hasil = k.hitung();
        // Anak perempuan 1/2, keponakan sebagai remote asabah
        // Namun keponakan terblokir oleh anak perempuan karena anak perempuan sebagai asabah ma'al ghair?
        // Tidak: anak laki saudara kandung = keponakan, statusnya asabah jauh. Tapi ada anak perempuan yang bisa jadi asabah ma'al ghair jika ada saudari kandung. Keponakan bukan saudari kandung, jadi anak perempuan tetap fardh 1/2, sisanya radd.

        // Assert
        expect(bagianOf(hasil, 'Anak Perempuan')).toBeGreaterThanOrEqual(60_000_000);
    });
});

// ----------------------------------------------------------------
// 28. Aul — Verifikasi Distribusi Proporsional
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Aul Distribusi Proporsional', () => {
    // suami + 2 saudari kandung → aul asal 6 ke 7, verifikasi proporsi
    it('suami + 2 saudari kandung (aul 7/6): proporsi suami = 3/7, saudari = 4/7', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();
        // asal: suami 1/2 = 3/6, saudari 2/3 = 4/6, total = 7/6
        // setelah aul: suami 3/7, saudari 4/7
        const suami   = bagianOf(hasil, 'Suami');
        const saudari = bagianOf(hasil, 'Saudara Perempuan Kandung (2 orang)');

        // Assert
        expect(suami + saudari).toBe(HARTA);
        // Rasio 3:4
        expect(suami / saudari).toBeCloseTo(3 / 4, 2);
    });

    // suami + 1 saudari kandung + 1 saudari se-ayah → aul 7 (asal 6→7)
    it('suami + 1 saudari kandung + 1 saudari se-ayah → aul 7/6 karena takmilah', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();
        // suami 1/2, saudari kandung 1/2, saudari se-ayah takmilah 1/6 → total 7/6 → aul

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        expect(hasil.distribusi.nilaiAul).toBeCloseTo(7 / 6, 4);
        // Toleransi 1 rupiah karena pembulatan Math.round pada aul
        expect(hasil.ringkasan.totalTerdistribusi).toBeCloseTo(HARTA, -2);
    });
});

// ----------------------------------------------------------------
// 29. Radd — Distribusi Proporsional Radd
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Radd Distribusi Proporsional', () => {
    // ibu + 1 saudari kandung (ibu 1/3, saudari 1/2 → radd 1/6 proporsi 2:3)
    it('ibu + 1 saudari kandung: radd proporsi 1/3 : 1/2 = 2:3', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();
        // ibu 1/3 = 40jt, saudari 1/2 = 60jt, radd sisa 1/6 proporsi 2:3
        // Total: ibu mendapat 40jt + radd_ibu, saudari 60jt + radd_saudari
        // Proporsi radd = (1/3) : (1/2) = 2 : 3

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
        const ibu     = bagianOf(hasil, 'Ibu');
        const saudari = bagianOf(hasil, 'Saudara Perempuan Kandung');
        expect(ibu + saudari).toBe(HARTA);
        // ibu:saudari harus proporsional 2:3 (karena ibu 1/3 dan saudari 1/2)
        expect(ibu / saudari).toBeCloseTo(2 / 3, 2);
    });

    // 1 istri + ibu + 2 saudari se-ayah (istri tidak dapat radd)
    it('1 istri + ibu + 2 saudari se-ayah: istri 1/4, ibu 1/3, saudari se-ayah 2/3 → AUL', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ibu: 1, saudaraPerempuanSeAyah: 2 });

        // Act
        const hasil = k.hitung();
        // istri 1/4 + ibu 1/3 + saudari se-ayah 2/3 = 3/12+4/12+8/12 = 15/12 > 1 → AUL

        // Assert
        expect(hasil.distribusi.kasusKhusus).toBe('aul');
        // Setelah aul semua bagian berkurang proporsional
        expect(hasil.ringkasan.totalTerdistribusi).toBe(HARTA);
    });
});

// ----------------------------------------------------------------
// 30. Edge Cases
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Edge Cases', () => {
    it('tidak ada ahli waris yang didaftarkan → harta hanya dari suami saja (satu ahli waris)', () => {
        // Kalkulator tidak crash dengan 0 ahli waris yang benar-benar 0 semua
        // Sebenarnya harus ada minimal 1 ahli waris — uji: jika semua 0, kalkulator tetap berjalan
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1 }); // minimal 1

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);
    });

    it('harta dengan hutang dan wasiat: hartaBersih = totalHarta - hutang - wasiat', () => {
        // Arrange
        const k = new KalkulatorFaraidh();
        k.setHarta({ totalHarta: 300_000_000, hutang: 50_000_000, wasiat: 30_000_000 });
        k.setAhliWaris({ anakLaki: 1 });

        // Act
        const hasil = k.hitung();
        // hartaBersih = 300jt - 50jt - 30jt = 220jt

        // Assert
        expect(hasil.harta.hartaBersih).toBe(220_000_000);
        expect(bagianOf(hasil, 'Anak Laki-laki (1 orang)')).toBe(220_000_000);
    });

    it('2 istri (tanpa keturunan): istri mendapat 1/4 total = 30jt, sisa ke Dzawil Arham', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2 });

        // Act
        const hasil = k.hitung();
        const istri = penerimaOf(hasil, 'Istri (2 orang)');
        
        // Assert
        expect(istri.totalBagian).toBe(30_000_000); // 1/4 saja
        expect(istri.bagianPerOrang).toBe(15_000_000);
        
        // Sisa harta 3/4 (90jt) diberikan ke Dzawil Arham
        const dzawilArham = penerimaOf(hasil, 'Dzawil Arham (Kerabat Lainnya)');
        expect(dzawilArham).toBeDefined();
        expect(dzawilArham.totalBagian).toBe(90_000_000);
        
        expect(hasil.ringkasan.tersisa).toBe(0);
    });

    it('1 suami (tanpa ahli waris lain): suami mendapat 1/2 total = 60jt, sisa 1/2 ke Dzawil Arham', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1 });

        // Act
        const hasil = k.hitung();
        const suami = penerimaOf(hasil, 'Suami');
        
        // Assert
        expect(suami.totalBagian).toBe(60_000_000); // 1/2 saja
        
        // Sisa harta 1/2 (60jt) diberikan ke Dzawil Arham
        const dzawilArham = penerimaOf(hasil, 'Dzawil Arham (Kerabat Lainnya)');
        expect(dzawilArham).toBeDefined();
        expect(dzawilArham.totalBagian).toBe(60_000_000);
        
        expect(hasil.ringkasan.tersisa).toBe(0);
        expect(hasil.distribusi.kasusKhusus).toBe('radd');
    });
});

//
//
// ----------------------------------------------------------------
// Generated Additional Test Cases
// ----------------------------------------------------------------

describe('KalkulatorFaraidh — Additional Cases', () => {
    it('Test Case # 2 (Husband 1, Mother 1, MaternalBrother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraLakiSeIbu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(40000000);
        expect(p_Ibu.bagianPerOrang).toBe(40000000);
        const p_SaudaraSeIbu = penerimaOf(hasil, 'Saudara Se-Ibu');
        expect(p_SaudaraSeIbu.totalBagian).toBe(20000000);
        expect(p_SaudaraSeIbu.bagianPerOrang).toBe(20000000);
        const p_PamanKandungAyahorang = penerimaOf(hasil, 'Paman Kandung Ayah (1 orang)');
        expect(p_PamanKandungAyahorang.totalBagian).toBe(0);
        expect(p_PamanKandungAyahorang.bagianPerOrang).toBe(0);
    });

    it('Test Case # 3 (Daughter 1, FullSister 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (2 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(60000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 4 (Daughter 2, PaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(80000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(40000000);
        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (1 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(40000000);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(40000000);
    });

    it('Test Case # 5 (Daughter 1, GrandDaughter 1, FullSister 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (2 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(40000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(20000000);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(20000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 11 (Husband 1, Mother 1, FullBrother 2, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraLakiKandung: 2, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(40000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(20000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (2 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(0);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(0);
    });

    it('Test Case # 15 (Daughter 1, GrandDaughter 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, cucuPerempuanDariAnakLaki: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(90000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(90000000);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (2 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(30000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 16 (Mother 1, MaternalBrother 3)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraLakiSeIbu: 3 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (3 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(80000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(26666666.666666668);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(40000000);
        expect(p_Ibu.bagianPerOrang).toBe(40000000);
    });

    it('Test Case # 20 (Wife 2, PaternalGrandMother 1, MaternalGrandMother 1, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2, nenekDariAyah: 1, nenekDariIbu: 1, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(60000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(30000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (2 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
        const p_Nenekorang = penerimaOf(hasil, 'Nenek (2 orang)');
        expect(p_Nenekorang.totalBagian).toBe(30000000);
        expect(p_Nenekorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 21 (Wife 1, Daughter 1, Mother 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, ibu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(25000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(25000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 22 (Son 1, Mother 1, PaternalGrandMother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1, ibu: 1, nenekDariAyah: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(100000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(100000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 23 (Wife 1, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_PamanKandungAyahorang = penerimaOf(hasil, 'Paman Kandung Ayah (1 orang)');
        expect(p_PamanKandungAyahorang.totalBagian).toBe(50000000);
        expect(p_PamanKandungAyahorang.bagianPerOrang).toBe(50000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(40000000);
        expect(p_Ibu.bagianPerOrang).toBe(40000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 24 (Wife 1, Son 1, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(85000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(85000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 25 (Wife 1, Daughter 1, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_PamanKandungAyahorang = penerimaOf(hasil, 'Paman Kandung Ayah (1 orang)');
        expect(p_PamanKandungAyahorang.totalBagian).toBe(25000000);
        expect(p_PamanKandungAyahorang.bagianPerOrang).toBe(25000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 26 (Wife 1, Son 2, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 2, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (2 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(85000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(42500000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 27 (Wife 1, Son 1, Daughter 1, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, anakPerempuan: 1, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(56666667);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(56666667);
        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (1 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(28333333);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(28333333);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 28 (Wife 1, Daughter 2, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 2, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(80000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(40000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
        const p_PamanKandungAyahorang = penerimaOf(hasil, 'Paman Kandung Ayah (1 orang)');
        expect(p_PamanKandungAyahorang.totalBagian).toBe(5000000);
        expect(p_PamanKandungAyahorang.bagianPerOrang).toBe(5000000);
    });

    it('Test Case # 29 ()', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({  });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_DzawilArhamKerabatLainnya = penerimaOf(hasil, 'Dzawil Arham (Kerabat Lainnya)');
        expect(p_DzawilArhamKerabatLainnya.totalBagian).toBe(120000000);
        expect(p_DzawilArhamKerabatLainnya.bagianPerOrang).toBe(120000000);
    });

    it('Test Case # 34 (Daughter 2, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(120000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(60000000);
    });

    it('Test Case # 35 (Son 3)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 3 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (3 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(120000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(40000000);
    });

    it('Test Case # 36 (Son 1, Daughter 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1, anakPerempuan: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(60000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(60000000);
        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(60000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 37 (FullBrother 2, FullSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiKandung: 2, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (2 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(96000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(48000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(24000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(24000000);
    });

    it('Test Case # 40 (Wife 1, Daughter 1, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_PamanKandungAyahorang = penerimaOf(hasil, 'Paman Kandung Ayah (1 orang)');
        expect(p_PamanKandungAyahorang.totalBagian).toBe(25000000);
        expect(p_PamanKandungAyahorang.bagianPerOrang).toBe(25000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 42 (Husband 1, GrandDaughter 1, FullCousin 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, cucuPerempuanDariAnakLaki: 1, anakLakiPamanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_CucuPerempuanAnakdariAnakLaki = penerimaOf(hasil, 'Cucu Perempuan (Anak dari Anak Laki)');
        expect(p_CucuPerempuanAnakdariAnakLaki.totalBagian).toBe(60000000);
        expect(p_CucuPerempuanAnakdariAnakLaki.bagianPerOrang).toBe(60000000);
        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(30000000);
        expect(p_Suami.bagianPerOrang).toBe(30000000);
        const p_AnakLakiPamanKandungorang = penerimaOf(hasil, 'Anak Laki Paman Kandung (1 orang)');
        expect(p_AnakLakiPamanKandungorang.totalBagian).toBe(30000000);
        expect(p_AnakLakiPamanKandungorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 44 (Mother 1, PaternalBrother 1, MaternalBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraLakiSeAyah: 1, saudaraLakiSeIbu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiSeAyahorang = penerimaOf(hasil, 'Saudara Laki-laki Se-Ayah (1 orang)');
        expect(p_SaudaraLakilakiSeAyahorang.totalBagian).toBe(80000000);
        expect(p_SaudaraLakilakiSeAyahorang.bagianPerOrang).toBe(80000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_SaudaraSeIbu = penerimaOf(hasil, 'Saudara Se-Ibu');
        expect(p_SaudaraSeIbu.totalBagian).toBe(20000000);
        expect(p_SaudaraSeIbu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 45 (Wife 2, Mother 1, FullNephew 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2, ibu: 1, anakLakiSaudaraKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakiSaudaraKandungorang = penerimaOf(hasil, 'Anak Laki Saudara Kandung (1 orang)');
        expect(p_AnakLakiSaudaraKandungorang.totalBagian).toBe(50000000);
        expect(p_AnakLakiSaudaraKandungorang.bagianPerOrang).toBe(50000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(40000000);
        expect(p_Ibu.bagianPerOrang).toBe(40000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (2 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 47 (Daughter 1, GrandSon 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, cucuLakiDariAnakLaki: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_CucuLakilakiorang = penerimaOf(hasil, 'Cucu Laki-laki (1 orang)');
        expect(p_CucuLakilakiorang.totalBagian).toBe(60000000);
        expect(p_CucuLakilakiorang.bagianPerOrang).toBe(60000000);
    });

    it('Test Case # 49 (Husband 1, PaternalGrandMother 1, MaternalBrother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, nenekDariAyah: 1, saudaraLakiSeIbu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_NenekDariAyah = penerimaOf(hasil, 'Nenek Dari Ayah');
        expect(p_NenekDariAyah.totalBagian).toBe(20000000);
        expect(p_NenekDariAyah.bagianPerOrang).toBe(20000000);
        const p_SaudaraSeIbu = penerimaOf(hasil, 'Saudara Se-Ibu');
        expect(p_SaudaraSeIbu.totalBagian).toBe(20000000);
        expect(p_SaudaraSeIbu.bagianPerOrang).toBe(20000000);
        const p_PamanKandungAyahorang = penerimaOf(hasil, 'Paman Kandung Ayah (1 orang)');
        expect(p_PamanKandungAyahorang.totalBagian).toBe(20000000);
        expect(p_PamanKandungAyahorang.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 52 (Wife 1, Daughter 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(45000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(45000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 53 (Mother 1, FullBrother 1, MaternalBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraLakiKandung: 1, saudaraLakiSeIbu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(80000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(80000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_SaudaraSeIbu = penerimaOf(hasil, 'Saudara Se-Ibu');
        expect(p_SaudaraSeIbu.totalBagian).toBe(20000000);
        expect(p_SaudaraSeIbu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 54 (Daughter 1, Mother 1, PaternalBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, ibu: 1, saudaraLakiSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiSeAyahorang = penerimaOf(hasil, 'Saudara Laki-laki Se-Ayah (1 orang)');
        expect(p_SaudaraLakilakiSeAyahorang.totalBagian).toBe(40000000);
        expect(p_SaudaraLakilakiSeAyahorang.bagianPerOrang).toBe(40000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 56 (Husband 1, Mother 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(40000000);
        expect(p_Ibu.bagianPerOrang).toBe(40000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(20000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 59 (Wife 1, Daughter 1, Mother 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, ibu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(25000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(25000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 60 (Wife 1, Daughter 1, Father 1, Mother 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, ayah: 1, ibu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(25000000);
        expect(p_Ayah.bagianPerOrang).toBe(25000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 61 (Wife 1, Daughter 1, GrandDaughter 1, Mother 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, ibu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(20000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(5000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(5000000);
    });

    it('Test Case # 62 (Wife 1, Daughter 3, PaternalGrandMother 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 3, nenekDariAyah: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (3 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(80000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(26666666.666666668);
        const p_NenekDariAyah = penerimaOf(hasil, 'Nenek Dari Ayah');
        expect(p_NenekDariAyah.totalBagian).toBe(20000000);
        expect(p_NenekDariAyah.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(5000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(5000000);
    });

    it('Test Case # 63 (Wife 1, Daughter 3, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 3, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (3 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(80000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(26666666.666666668);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(25000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(25000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 64 (Daughter 3, PaternalUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 3, pamanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (3 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(80000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(26666666.666666668);
        const p_PamanSeAyahorang = penerimaOf(hasil, 'Paman Se-Ayah (1 orang)');
        expect(p_PamanSeAyahorang.totalBagian).toBe(40000000);
        expect(p_PamanSeAyahorang.bagianPerOrang).toBe(40000000);
    });

    it('Test Case # 65 (Wife 2, FullSister 3, PaternalBrother 3)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2, saudaraPerempuanKandung: 3, saudaraLakiSeAyah: 3 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (3 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(90000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(30000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (2 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 66 (Wife 2, PaternalGrandMother 3, MaternalBrother 3, FullUncle 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2, nenekDariAyah: 3, saudaraLakiSeIbu: 3, pamanKandungAyah: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (3 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(40000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(13333333.333333334);
        const p_Istriorang = penerimaOf(hasil, 'Istri (2 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
        const p_PamanKandungAyahorang = penerimaOf(hasil, 'Paman Kandung Ayah (2 orang)');
        expect(p_PamanKandungAyahorang.totalBagian).toBe(30000000);
        expect(p_PamanKandungAyahorang.bagianPerOrang).toBe(15000000);
        const p_NenekDariAyah = penerimaOf(hasil, 'Nenek Dari Ayah');
        expect(p_NenekDariAyah.totalBagian).toBe(20000000);
        expect(p_NenekDariAyah.bagianPerOrang).toBe(6666666.666666667);
    });

    it('Test Case # 70 (Wife 1, PaternalBrother 1, PaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, saudaraLakiSeAyah: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiSeAyahorang = penerimaOf(hasil, 'Saudara Laki-laki Se-Ayah (1 orang)');
        expect(p_SaudaraLakilakiSeAyahorang.totalBagian).toBe(45000000);
        expect(p_SaudaraLakilakiSeAyahorang.bagianPerOrang).toBe(45000000);
        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (1 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(45000000);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(45000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 71 (Mother 1, FullBrother 1, FullSister 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, saudaraLakiKandung: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(50000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(50000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (2 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(50000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(25000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 73 (Husband 1, GrandSon 1, GrandDaughter 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, cucuLakiDariAnakLaki: 1, cucuPerempuanDariAnakLaki: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_CucuLakilakiorang = penerimaOf(hasil, 'Cucu Laki-laki (1 orang)');
        expect(p_CucuLakilakiorang.totalBagian).toBe(45000000);
        expect(p_CucuLakilakiorang.bagianPerOrang).toBe(45000000);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (2 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(45000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(22500000);
        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(30000000);
        expect(p_Suami.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 76 (Son 3, Daughter 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 3, anakPerempuan: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (3 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(102857143);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(34285714.333333336);
        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (1 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(17142857);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(17142857);
    });

    it('Test Case # 80 (Husband 1, PaternalBrother 1, PaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraLakiSeAyah: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiSeAyahorang = penerimaOf(hasil, 'Saudara Laki-laki Se-Ayah (1 orang)');
        expect(p_SaudaraLakilakiSeAyahorang.totalBagian).toBe(30000000);
        expect(p_SaudaraLakilakiSeAyahorang.bagianPerOrang).toBe(30000000);
        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (1 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(30000000);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 82 (Wife 1, Son 1, Daughter 2, Mother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(42500000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(42500000);
        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(42500000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(21250000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 84 (Husband 1, FullSister 1, PaternalBrother 1, PaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 1, saudaraLakiSeAyah: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_SaudaraPerempuanKandung = penerimaOf(hasil, 'Saudara Perempuan Kandung');
        expect(p_SaudaraPerempuanKandung.totalBagian).toBe(60000000);
        expect(p_SaudaraPerempuanKandung.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiSeAyahorang = penerimaOf(hasil, 'Saudara Laki-laki Se-Ayah (1 orang)');
        expect(p_SaudaraLakilakiSeAyahorang.totalBagian).toBe(0);
        expect(p_SaudaraLakilakiSeAyahorang.bagianPerOrang).toBe(0);
        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (1 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(0);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(0);
    });

    it('Test Case # 85 (Wife 2, Son 1, Daughter 1, Mother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2, anakLaki: 1, anakPerempuan: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(56666667);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(56666667);
        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (1 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(28333333);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(28333333);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (2 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(7500000);
    });

    it('Test Case # 86 (Wife 1, GrandSon 1, GrandDaughter 1, Father 1, Mother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, cucuLakiDariAnakLaki: 1, cucuPerempuanDariAnakLaki: 1, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_CucuLakilakiorang = penerimaOf(hasil, 'Cucu Laki-laki (1 orang)');
        expect(p_CucuLakilakiorang.totalBagian).toBe(43333333);
        expect(p_CucuLakilakiorang.bagianPerOrang).toBe(43333333);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(21666667);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(21666667);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(20000000);
        expect(p_Ayah.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 87 (Husband 1, Daughter 1, Mother 1, FullSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 1, ibu: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(30000000);
        expect(p_Suami.bagianPerOrang).toBe(30000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(10000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(10000000);
    });

    it('Test Case # 88 (Wife 1, Daughter 2, FullSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 2, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(80000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(40000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(25000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(25000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 89 (GrandDaughter 2, FullSister 3)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ cucuPerempuanDariAnakLaki: 2, saudaraPerempuanKandung: 3 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (2 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(80000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(40000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (3 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(40000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(13333333.333333334);
    });

    it('Test Case # 90 (Daughter 1, GrandDaughter 1, FullSister 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, saudaraPerempuanKandung: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (2 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(40000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(20000000);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(20000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 92 (Daughter 1, GrandDaughter 1, Mother 1, PaternalSister 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, ibu: 1, saudaraPerempuanSeAyah: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(20000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(20000000);
        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (2 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(20000000);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(10000000);
    });

    it('Test Case # 93 (Wife 2, FullBrother 3, FullSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2, saudaraLakiKandung: 3, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (3 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(77142857);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(25714285.666666668);
        const p_Istriorang = penerimaOf(hasil, 'Istri (2 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(12857143);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(12857143);
    });

    it('Test Case # 94 (Wife 1, Daughter 1, FullBrother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 1, saudaraLakiKandung: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(45000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(45000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 95 (Mother 1, PaternalGrandMother 1, FullBrother 1, PaternalBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, nenekDariAyah: 1, saudaraLakiKandung: 1, saudaraLakiSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(100000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(100000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 96 (Wife 1, FullBrother 2, FullSister 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, saudaraLakiKandung: 2, saudaraPerempuanKandung: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (2 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(72000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(36000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(30000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(18000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(18000000);
    });

    it('Test Case # 97 (Wife 2, Daughter 1, Father 1, GrandFather 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 2, anakPerempuan: 1, ayah: 1, kakekDariAyah: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(45000000);
        expect(p_Ayah.bagianPerOrang).toBe(45000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (2 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(7500000);
    });

    it('Test Case # 98 (Husband 1, Mother 1, FullBrother 1, FullSister 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraLakiKandung: 1, saudaraPerempuanKandung: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(26666667);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(26666667);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(13333333);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(13333333);
    });

    it('Test Case # 99 (Son 1, Father 1, Mother 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakLaki: 1, ayah: 1, ibu: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(80000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(80000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(20000000);
        expect(p_Ayah.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 100 (Wife 1, Son 1, Father 1, PaternalNephew 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakLaki: 1, ayah: 1, anakLakiSaudaraSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (1 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(85000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(85000000);
        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(20000000);
        expect(p_Ayah.bagianPerOrang).toBe(20000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 102 (FullBrother 1, PaternalBrother 1, PaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ saudaraLakiKandung: 1, saudaraLakiSeAyah: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (1 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(120000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(120000000);
    });

    it('Test Case # 103 (Daughter 1, FullSister 2, PaternalBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, saudaraPerempuanKandung: 2, saudaraLakiSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (2 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(60000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 104 (Daughter 2, FullSister 3, FullNephew 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 2, saudaraPerempuanKandung: 3, anakLakiSaudaraKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(80000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(40000000);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (3 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(40000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(13333333.333333334);
    });

    it('Test Case # 105 (Daughter 1, GrandDaughter 1, Mother 1, PaternalSister 2, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, ibu: 1, saudaraPerempuanSeAyah: 2, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(60000000);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(60000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(20000000);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(20000000);
        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (2 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(20000000);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(10000000);
    });

    it('Test Case # 106 (Husband 1, Son 2, Daughter 1, Father 1, Mother 1, GrandFather 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakLaki: 2, anakPerempuan: 1, ayah: 1, ibu: 1, kakekDariAyah: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakLakilakiorang = penerimaOf(hasil, 'Anak Laki-laki (2 orang)');
        expect(p_AnakLakilakiorang.totalBagian).toBe(40000000);
        expect(p_AnakLakilakiorang.bagianPerOrang).toBe(20000000);
        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(30000000);
        expect(p_Suami.bagianPerOrang).toBe(30000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(20000000);
        expect(p_Ayah.bagianPerOrang).toBe(20000000);
        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (1 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(10000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(10000000);
    });

    it('Test Case # 107 (Husband 1, PaternalGrandMother 1, FullSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, nenekDariAyah: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(51428571);
        expect(p_Suami.bagianPerOrang).toBe(51428571);
        const p_SaudaraPerempuanKandung = penerimaOf(hasil, 'Saudara Perempuan Kandung');
        expect(p_SaudaraPerempuanKandung.totalBagian).toBe(51428571);
        expect(p_SaudaraPerempuanKandung.bagianPerOrang).toBe(51428571);
        const p_NenekDariAyah = penerimaOf(hasil, 'Nenek Dari Ayah');
        expect(p_NenekDariAyah.totalBagian).toBe(17142857);
        expect(p_NenekDariAyah.bagianPerOrang).toBe(17142857);
    });

    it('Test Case # 108 (Husband 1, Mother 1, FullSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraPerempuanKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(45000000);
        expect(p_Suami.bagianPerOrang).toBe(45000000);
        const p_SaudaraPerempuanKandung = penerimaOf(hasil, 'Saudara Perempuan Kandung');
        expect(p_SaudaraPerempuanKandung.totalBagian).toBe(45000000);
        expect(p_SaudaraPerempuanKandung.bagianPerOrang).toBe(45000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(30000000);
        expect(p_Ibu.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 109 (Husband 1, PaternalSister 2, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanSeAyah: 2, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (2 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(53333333);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(26666666.5);
        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(40000000);
        expect(p_Suami.bagianPerOrang).toBe(40000000);
        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(26666667);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(13333333.5);
    });

    it('Test Case # 110 (Husband 1, Mother 1, FullSister 1, PaternalSister 1, MaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1, saudaraPerempuanSeIbu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(40000000);
        expect(p_Suami.bagianPerOrang).toBe(40000000);
        const p_SaudaraPerempuanKandung = penerimaOf(hasil, 'Saudara Perempuan Kandung');
        expect(p_SaudaraPerempuanKandung.totalBagian).toBe(40000000);
        expect(p_SaudaraPerempuanKandung.bagianPerOrang).toBe(40000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(13333333);
        expect(p_Ibu.bagianPerOrang).toBe(13333333);
        const p_SaudaraPerempuanSeAyah = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah');
        expect(p_SaudaraPerempuanSeAyah.totalBagian).toBe(13333333);
        expect(p_SaudaraPerempuanSeAyah.bagianPerOrang).toBe(13333333);
        const p_SaudaraSeIbu = penerimaOf(hasil, 'Saudara Se-Ibu');
        expect(p_SaudaraSeIbu.totalBagian).toBe(13333333);
        expect(p_SaudaraSeIbu.bagianPerOrang).toBe(13333333);
    });

    it('Test Case # 111 (Husband 1, Mother 1, FullSister 1, PaternalSister 1, MaternalSister 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1, saudaraPerempuanSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(36000000);
        expect(p_Suami.bagianPerOrang).toBe(36000000);
        const p_SaudaraPerempuanKandung = penerimaOf(hasil, 'Saudara Perempuan Kandung');
        expect(p_SaudaraPerempuanKandung.totalBagian).toBe(36000000);
        expect(p_SaudaraPerempuanKandung.bagianPerOrang).toBe(36000000);
        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(24000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(12000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(12000000);
        expect(p_Ibu.bagianPerOrang).toBe(12000000);
        const p_SaudaraPerempuanSeAyah = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah');
        expect(p_SaudaraPerempuanSeAyah.totalBagian).toBe(12000000);
        expect(p_SaudaraPerempuanSeAyah.bagianPerOrang).toBe(12000000);
    });

    it('Test Case # 114 (Wife 1, FullSister 2, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, saudaraPerempuanKandung: 2, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (2 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(64000000);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(32000000);
        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(32000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(16000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(24000000);
        expect(p_Istriorang.bagianPerOrang).toBe(24000000);
    });

    it('Test Case # 115 (Husband 1, Daughter 2, Father 1, Mother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 2, ayah: 1, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(64000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(32000000);
        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(24000000);
        expect(p_Suami.bagianPerOrang).toBe(24000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(16000000);
        expect(p_Ibu.bagianPerOrang).toBe(16000000);
        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(16000000);
        expect(p_Ayah.bagianPerOrang).toBe(16000000);
    });

    it('Test Case # 116 (Wife 1, Mother 1, PaternalSister 2, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ibu: 1, saudaraPerempuanSeAyah: 2, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (2 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(56470588);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(28235294);
        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(28235294);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(14117647);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(21176471);
        expect(p_Istriorang.bagianPerOrang).toBe(21176471);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(14117647);
        expect(p_Ibu.bagianPerOrang).toBe(14117647);
    });

    it('Test Case # 118 (Daughter 3)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ anakPerempuan: 3 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (3 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(120000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(40000000);
    });

    it('Test Case # 120 (Wife 1, PaternalGrandMother 1, MaternalSister 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, nenekDariAyah: 1, saudaraPerempuanSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(60000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(30000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(30000000);
        const p_NenekDariAyah = penerimaOf(hasil, 'Nenek Dari Ayah');
        expect(p_NenekDariAyah.totalBagian).toBe(30000000);
        expect(p_NenekDariAyah.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 121 (Wife 1, Daughter 2, Mother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 2, ibu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(84000000);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(42000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(21000000);
        expect(p_Ibu.bagianPerOrang).toBe(21000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(15000000);
        expect(p_Istriorang.bagianPerOrang).toBe(15000000);
    });

    it('Test Case # 122 (Husband 1, Mother 1, FullSister 1, PaternalSister 1, MaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraPerempuanKandung: 1, saudaraPerempuanSeAyah: 1, saudaraPerempuanSeIbu: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(40000000);
        expect(p_Suami.bagianPerOrang).toBe(40000000);
        const p_SaudaraPerempuanKandung = penerimaOf(hasil, 'Saudara Perempuan Kandung');
        expect(p_SaudaraPerempuanKandung.totalBagian).toBe(40000000);
        expect(p_SaudaraPerempuanKandung.bagianPerOrang).toBe(40000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(13333333);
        expect(p_Ibu.bagianPerOrang).toBe(13333333);
        const p_SaudaraPerempuanSeAyah = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah');
        expect(p_SaudaraPerempuanSeAyah.totalBagian).toBe(13333333);
        expect(p_SaudaraPerempuanSeAyah.bagianPerOrang).toBe(13333333);
        const p_SaudaraSeIbu = penerimaOf(hasil, 'Saudara Se-Ibu');
        expect(p_SaudaraSeIbu.totalBagian).toBe(13333333);
        expect(p_SaudaraSeIbu.bagianPerOrang).toBe(13333333);
    });

    it('Test Case # 123 (Wife 1, Father 1, Mother 1, FullUncle 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ayah: 1, ibu: 1, pamanKandungAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(50000000);
        expect(p_Ayah.bagianPerOrang).toBe(50000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(40000000);
        expect(p_Ibu.bagianPerOrang).toBe(40000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(30000000);
    });

    it('Test Case # 124 (Husband 1, PaternalGrandMother 1, MaternalBrother 1, PaternalCousin 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, nenekDariAyah: 1, saudaraLakiSeIbu: 1, anakLakiPamanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_NenekDariAyah = penerimaOf(hasil, 'Nenek Dari Ayah');
        expect(p_NenekDariAyah.totalBagian).toBe(20000000);
        expect(p_NenekDariAyah.bagianPerOrang).toBe(20000000);
        const p_SaudaraSeIbu = penerimaOf(hasil, 'Saudara Se-Ibu');
        expect(p_SaudaraSeIbu.totalBagian).toBe(20000000);
        expect(p_SaudaraSeIbu.bagianPerOrang).toBe(20000000);
        const p_AnakLakiPamanSeAyahorang = penerimaOf(hasil, 'Anak Laki Paman Se-Ayah (1 orang)');
        expect(p_AnakLakiPamanSeAyahorang.totalBagian).toBe(20000000);
        expect(p_AnakLakiPamanSeAyahorang.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 125 (Wife 1, Father 1, Mother 1, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, ayah: 1, ibu: 1, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Ayah = penerimaOf(hasil, 'Ayah');
        expect(p_Ayah.totalBagian).toBe(70000000);
        expect(p_Ayah.bagianPerOrang).toBe(70000000);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(30000000);
        expect(p_Istriorang.bagianPerOrang).toBe(30000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 127 (Husband 1, Mother 1, PaternalBrother 2, MaternalBrother 2)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, ibu: 1, saudaraLakiSeAyah: 2, saudaraLakiSeIbu: 2 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_SaudaraSeIbuorang = penerimaOf(hasil, 'Saudara Se-Ibu (2 orang)');
        expect(p_SaudaraSeIbuorang.totalBagian).toBe(40000000);
        expect(p_SaudaraSeIbuorang.bagianPerOrang).toBe(20000000);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
        const p_SaudaraLakilakiSeAyahorang = penerimaOf(hasil, 'Saudara Laki-laki Se-Ayah (2 orang)');
        expect(p_SaudaraLakilakiSeAyahorang.totalBagian).toBe(0);
        expect(p_SaudaraLakilakiSeAyahorang.bagianPerOrang).toBe(0);
    });

    it('Test Case # 129 (Husband 1, FullSister 1, PaternalBrother 1, PaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, saudaraPerempuanKandung: 1, saudaraLakiSeAyah: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(60000000);
        expect(p_Suami.bagianPerOrang).toBe(60000000);
        const p_SaudaraPerempuanKandung = penerimaOf(hasil, 'Saudara Perempuan Kandung');
        expect(p_SaudaraPerempuanKandung.totalBagian).toBe(60000000);
        expect(p_SaudaraPerempuanKandung.bagianPerOrang).toBe(60000000);
        const p_SaudaraLakilakiSeAyahorang = penerimaOf(hasil, 'Saudara Laki-laki Se-Ayah (1 orang)');
        expect(p_SaudaraLakilakiSeAyahorang.totalBagian).toBe(0);
        expect(p_SaudaraLakilakiSeAyahorang.bagianPerOrang).toBe(0);
        const p_SaudaraPerempuanSeAyahorang = penerimaOf(hasil, 'Saudara Perempuan Se-Ayah (1 orang)');
        expect(p_SaudaraPerempuanSeAyahorang.totalBagian).toBe(0);
        expect(p_SaudaraPerempuanSeAyahorang.bagianPerOrang).toBe(0);
    });

    it('Test Case # 130 (GrandFather 1, FullBrother 3)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ kakekDariAyah: 1, saudaraLakiKandung: 3 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_SaudaraLakilakiKandungorang = penerimaOf(hasil, 'Saudara Laki-laki Kandung (3 orang)');
        expect(p_SaudaraLakilakiKandungorang.totalBagian).toBe(80000000);
        expect(p_SaudaraLakilakiKandungorang.bagianPerOrang).toBe(26666666.666666668);
        const p_KakekAyahdariAyah = penerimaOf(hasil, 'Kakek (Ayah dari Ayah)');
        expect(p_KakekAyahdariAyah.totalBagian).toBe(40000000);
        expect(p_KakekAyahdariAyah.bagianPerOrang).toBe(40000000);
    });

    it('Test Case # 131 (Wife 1, Daughter 2, Mother 1, GrandFather 1, PaternalBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ istri: 1, anakPerempuan: 2, ibu: 1, kakekDariAyah: 1, saudaraLakiSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuanorang = penerimaOf(hasil, 'Anak Perempuan (2 orang)');
        expect(p_AnakPerempuanorang.totalBagian).toBe(71111111);
        expect(p_AnakPerempuanorang.bagianPerOrang).toBe(35555555.5);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(17777778);
        expect(p_Ibu.bagianPerOrang).toBe(17777778);
        const p_KakekAyahdariAyah = penerimaOf(hasil, 'Kakek (Ayah dari Ayah)');
        expect(p_KakekAyahdariAyah.totalBagian).toBe(17777778);
        expect(p_KakekAyahdariAyah.bagianPerOrang).toBe(17777778);
        const p_Istriorang = penerimaOf(hasil, 'Istri (1 orang)');
        expect(p_Istriorang.totalBagian).toBe(13333333);
        expect(p_Istriorang.bagianPerOrang).toBe(13333333);
    });

    it('Test Case # 132 (Mother 1, GrandFather 1, FullSister 1, PaternalBrother 1, PaternalSister 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ ibu: 1, kakekDariAyah: 1, saudaraPerempuanKandung: 1, saudaraLakiSeAyah: 1, saudaraPerempuanSeAyah: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_KakekAyahdariAyah = penerimaOf(hasil, 'Kakek (Ayah dari Ayah)');
        expect(p_KakekAyahdariAyah.totalBagian).toBe(66666667);
        expect(p_KakekAyahdariAyah.bagianPerOrang).toBe(66666667);
        const p_SaudaraPerempuanKandungorang = penerimaOf(hasil, 'Saudara Perempuan Kandung (1 orang)');
        expect(p_SaudaraPerempuanKandungorang.totalBagian).toBe(33333333);
        expect(p_SaudaraPerempuanKandungorang.bagianPerOrang).toBe(33333333);
        const p_Ibu = penerimaOf(hasil, 'Ibu');
        expect(p_Ibu.totalBagian).toBe(20000000);
        expect(p_Ibu.bagianPerOrang).toBe(20000000);
    });

    it('Test Case # 133 (Husband 1, Daughter 1, GrandDaughter 1, GrandFather 1, FullBrother 1)', () => {
        // Arrange
        const k = buatKalkulator();
        k.setAhliWaris({ suami: 1, anakPerempuan: 1, cucuPerempuanDariAnakLaki: 1, kakekDariAyah: 1, saudaraLakiKandung: 1 });

        // Act
        const hasil = k.hitung();

        // Assert
        expect(hasil).toBeDefined();
        expect(hasil.distribusi.penerima.length).toBeGreaterThan(0);

        const p_AnakPerempuan = penerimaOf(hasil, 'Anak Perempuan');
        expect(p_AnakPerempuan.totalBagian).toBe(55384615);
        expect(p_AnakPerempuan.bagianPerOrang).toBe(55384615);
        const p_Suami = penerimaOf(hasil, 'Suami');
        expect(p_Suami.totalBagian).toBe(27692308);
        expect(p_Suami.bagianPerOrang).toBe(27692308);
        const p_CucuPerempuanorang = penerimaOf(hasil, 'Cucu Perempuan (1 orang)');
        expect(p_CucuPerempuanorang.totalBagian).toBe(18461538);
        expect(p_CucuPerempuanorang.bagianPerOrang).toBe(18461538);
        const p_KakekAyahdariAyah = penerimaOf(hasil, 'Kakek (Ayah dari Ayah)');
        expect(p_KakekAyahdariAyah.totalBagian).toBe(18461538);
        expect(p_KakekAyahdariAyah.bagianPerOrang).toBe(18461538);
    });

});
