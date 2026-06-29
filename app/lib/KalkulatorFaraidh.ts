/**
 * @fileoverview Kalkulator Faraidh - Implementasi Hukum Waris Islam
 * @version 2.0.0
 * @author Warisanq
 * @description Mazhab Syafi'i
 *
 * Arsitektur:
 *  - KalkulatorFaraidh  → Orkestrator (pohon keputusan & kasus khusus)
 *  - HartaService       → Enkapsulasi data & kalkulasi harta
 *  - AhliWarisContext   → Kalkulasi flag kontekstual sekali pakai (DRY)
 *  - FaraidhValidator   → Validasi input
 *  - FaraidhFormatter   → Format angka & pecahan
 *  - AshobahDistributor → Distribusi harta sisa ke asabah
 *
 * @module KalkulatorFaraidh
 */

// Re-export semua types agar konsumen lama tidak perlu mengubah import
export type {
    HartaData, AhliWarisData, AhliWarisInternal,
    BagianFaraidh, BagianAshobah,
    HasilHarta, HasilDistribusi, PenerimaWarisan, HasilRingkasan, HasilPerhitungan,
} from './faraidh/types';

import Fraction from 'fraction.js';
import type { AhliWarisInternal, HartaData, AhliWarisData, HasilPerhitungan, BagianFaraidh, BagianAshobah, PenerimaWarisan, StatusSaudara, JenisKasusKhusus } from './faraidh/types';
import { AKDARIYAH_SUAMI, AKDARIYAH_IBU, AKDARIYAH_KAKEK, AKDARIYAH_SAUDARI, PECAHAN, F_SATU, F_NOL, F_TIGA } from './faraidh/constants';
import { AhliWarisContext } from './faraidh/AhliWarisContext';
import { FaraidhValidator } from './faraidh/FaraidhValidator';
import { FaraidhFormatter } from './faraidh/FaraidhFormatter';
import { HartaService } from './faraidh/HartaService';
import { AshobahDistributor } from './faraidh/AshobahDistributor';

// =============================================================
// KALKULATOR ORKESTRATOR
// =============================================================

/**
 * Kelas utama pengorkestrasi perhitungan pembagian harta warisan.
 *
 * @class KalkulatorFaraidh
 * @example
 * const kalkulator = new KalkulatorFaraidh();
 * kalkulator.setHarta({ totalHarta: 100000000 });
 * kalkulator.setAhliWaris({ suami: 1, anakLaki: 1 });
 * const hasil = kalkulator.hitung();
 */
export class KalkulatorFaraidh {
    private readonly hartaService = new HartaService();
    private ahliWaris: AhliWarisInternal;

    private bagianFaraidh: BagianFaraidh[] = [];
    private bagianAshobah: BagianAshobah[] = [];
    private kasusKhusus: JenisKasusKhusus = null;
    private nilaiAul  = F_NOL;
    private nilaiRadd = F_NOL;

    /**
     * Membuat instance kalkulator baru dengan ahli waris default.
     */
    constructor() {
        this.ahliWaris = this.buatDefaultAhliWaris();
    }


    /**
     * Set nilai harta peninggalan.
     *
     * @param {HartaData} data - Data harta yang diinputkan pengguna
     * @returns {void}
     */
    setHarta(data: HartaData): void {
        this.hartaService.set(data);
    }

    /**
     * Set jumlah masing-masing ahli waris.
     *
     * @param {AhliWarisData} data - Data ahli waris yang diinputkan pengguna
     * @returns {void}
     */
    setAhliWaris(data: AhliWarisData): void {
        Object.assign(this.ahliWaris, data);
    }

    /**
     * Jalankan perhitungan dan kembalikan hasil lengkap.
     *
     * @returns {HasilPerhitungan} Object hasil perhitungan lengkap
     * @throws {Error} Saat validasi input gagal
     */
    hitung(): HasilPerhitungan {
        FaraidhValidator.validasi(this.hartaService.toResult(), this.ahliWaris);
        this.resetHasil();

        const ctx = new AhliWarisContext(this.ahliWaris);
        this.mulaiPohonKeputusan(ctx);
        this.tanganiKasusKhusus();

        return this.dapatkanHasil();
    }

    // ==========================================================
    // PRIVATE: INIT & RESET
    // ==========================================================

    private buatDefaultAhliWaris(): AhliWarisInternal {
        return {
            suami: 0, istri: 0,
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
        };
    }

    private resetHasil(): void {
        this.bagianFaraidh = [];
        this.bagianAshobah = [];
        this.kasusKhusus   = null;
        this.nilaiAul      = F_NOL;
        this.nilaiRadd     = F_NOL;
    }

    // ==========================================================
    // POHON KEPUTUSAN UTAMA
    // ==========================================================

    private mulaiPohonKeputusan(ctx: AhliWarisContext): void {
        const { w, adaKeturunan, adaKeturunanLaki, adaKeturunanPerempuan,
                totalSemuaSaudara, totalSaudaraSeIbu } = ctx;

        // 1. AKDARIYAH — Kasus khusus suami + ibu + kakek + 1 saudari
        const akdariyahType = this.deteksiAkdariyah(ctx);
        if (akdariyahType) {
            this.prosesAkdariyah(akdariyahType);
            return;
        }

        // 2. UMARIYATAIN — Kasus khusus suami/istri + ibu + ayah
        const umariyatainType = this.deteksiUmariyatain(ctx);
        if (umariyatainType) {
            this.prosesUmariyatain(umariyatainType, w.istri);
            return;
        }

        // 3. PASANGAN (suami / istri)
        this.prosesPasangan(ctx);

        // 4. IBU — terhijab oleh 2+ saudara atau keturunan
        if (w.ibu > 0) {
            const terhijab    = adaKeturunan || totalSemuaSaudara >= 2;
            const pecahanIbu  = terhijab ? PECAHAN.SEPERENAM : PECAHAN.SEPERTIGA;
            const labelIbu    = pecahanIbu.toFraction();
            this.tambahFaraidh('Ibu', 1, labelIbu, pecahanIbu);
        }

        // 5. NENEK
        this.prosesNenek(ctx);

        // 6. KETURUNAN (anak & cucu)
        this.prosesKeturunan(ctx);

        // 7. AYAH
        this.prosesAyah(ctx);

        // 8. KAKEK & SAUDARA (Mazhab Syafi'i — Muqasamah)
        if (w.kakekDariAyah > 0 && w.ayah === 0) {
            this.prosesKakekDanSaudara(ctx);
        } else if (w.ayah === 0) {
            this.prosesSaudaraTanpaKakek(ctx);
        }

        // 9. SAUDARA SE-IBU — diblokir oleh keturunan, ayah, atau kakek
        if (totalSaudaraSeIbu > 0 && !adaKeturunan && w.ayah === 0 && w.kakekDariAyah === 0) {
            this.prosesSaudaraSeIbu(totalSaudaraSeIbu);
        }

        // 10. ASABAH JAUH (keponakan, paman, sepupu)
        this.prosesAsabahJauh(w);
    }

    // ==========================================================
    // DETEKSI KASUS KHUSUS
    // ==========================================================

    /**
     * Deteksi Umariyatain: (suami/istri) + ibu + ayah, tanpa ahli waris lain.
     * Ibu mendapat 1/3 dari sisa (bukan 1/3 total).
     */
    private deteksiUmariyatain(ctx: AhliWarisContext): 'suami' | 'istri' | null {
        const { w, adaKeturunan, totalSemuaSaudara } = ctx;

        const adaLain = w.kakekDariAyah > 0 || w.nenekDariIbu > 0 || w.nenekDariAyah > 0 ||
            w.anakLakiSaudaraKandung > 0 || w.anakLakiSaudaraSeAyah > 0 ||
            w.pamanKandungAyah > 0 || w.pamanSeAyah > 0 ||
            w.anakLakiPamanKandung > 0 || w.anakLakiPamanSeAyah > 0;

        if (!adaKeturunan && totalSemuaSaudara === 0 && !adaLain && w.ayah === 1 && w.ibu === 1) {
            if (w.suami === 1 && w.istri === 0) return 'suami';
            if (w.istri  > 0 && w.suami === 0) return 'istri';
        }
        return null;
    }

    /**
     * Deteksi Akdariyah (Mazhab Syafi'i):
     * suami + ibu + kakek + 1 saudari (kandung ATAU se-ayah), tanpa yang lain.
     */
    private deteksiAkdariyah(ctx: AhliWarisContext): 'kandung' | 'seayah' | null {
        const { w, adaKeturunan } = ctx;

        const adaLain = w.ayah > 0 || w.istri > 0 || w.nenekDariIbu > 0 || w.nenekDariAyah > 0 ||
            w.anakLakiSaudaraKandung > 0 || w.anakLakiSaudaraSeAyah > 0 ||
            w.pamanKandungAyah > 0 || w.pamanSeAyah > 0 ||
            w.anakLakiPamanKandung > 0 || w.anakLakiPamanSeAyah > 0;

        const hanyaSatuSaudariKandung =
            w.saudaraPerempuanKandung === 1 && w.saudaraLakiKandung === 0 &&
            w.saudaraLakiSeAyah === 0 && w.saudaraPerempuanSeAyah === 0 &&
            w.saudaraLakiSeIbu === 0 && w.saudaraPerempuanSeIbu === 0;

        const hanyaSatuSaudariSeAyah =
            w.saudaraPerempuanSeAyah === 1 && w.saudaraLakiKandung === 0 &&
            w.saudaraPerempuanKandung === 0 && w.saudaraLakiSeAyah === 0 &&
            w.saudaraLakiSeIbu === 0 && w.saudaraPerempuanSeIbu === 0;

        if (w.suami === 1 && w.ibu === 1 && w.kakekDariAyah === 1 && !adaKeturunan && !adaLain) {
            if (hanyaSatuSaudariKandung) return 'kandung';
            if (hanyaSatuSaudariSeAyah)  return 'seayah';
        }
        return null;
    }

    // ==========================================================
    // PROSES KASUS KHUSUS
    // ==========================================================

    private prosesAkdariyah(type: 'kandung' | 'seayah'): void {
        this.tambahFaraidh('Suami', 1, '9/27', AKDARIYAH_SUAMI);
        this.tambahFaraidh('Ibu',   1, '6/27', AKDARIYAH_IBU);
        this.tambahFaraidh('Kakek (Ayah dari Ayah)', 1, '8/27', AKDARIYAH_KAKEK);
        const namaSaudari = type === 'kandung'
            ? 'Saudara Perempuan Kandung'
            : 'Saudara Perempuan Se-Ayah';
        this.tambahFaraidh(namaSaudari, 1, '4/27', AKDARIYAH_SAUDARI);
    }

    private prosesUmariyatain(type: 'suami' | 'istri', jumlahIstri: number): void {
        if (type === 'suami') {
            this.tambahFaraidh('Suami', 1, PECAHAN.SETENGAH.toFraction(),   PECAHAN.SETENGAH);
            this.tambahFaraidh('Ibu',   1, PECAHAN.SEPERENAM.toFraction(),  PECAHAN.SEPERENAM);
        } else {
            this.tambahFaraidh(`Istri (${jumlahIstri} orang)`, jumlahIstri, PECAHAN.SEPEREMPAT.toFraction(), PECAHAN.SEPEREMPAT);
            this.tambahFaraidh('Ibu', 1, PECAHAN.SEPEREMPAT.toFraction(), PECAHAN.SEPEREMPAT);
        }
        this.tambahAshobah('Ayah', 1, 1, "Asabah bi nafsihi (sisa Umariyatain)");
    }

    // ==========================================================
    // PROSES KOMPONEN WARIS
    // ==========================================================

    private prosesPasangan(ctx: AhliWarisContext): void {
        const { w, adaKeturunan } = ctx;
        if (w.suami > 0) {
            const f = adaKeturunan ? PECAHAN.SEPEREMPAT : PECAHAN.SETENGAH;
            this.tambahFaraidh('Suami', 1, f.toFraction(), f);
        }
        if (w.istri > 0) {
            const f = adaKeturunan ? PECAHAN.SEPERDELAPAN : PECAHAN.SEPEREMPAT;
            this.tambahFaraidh(`Istri (${w.istri} orang)`, w.istri, f.toFraction(), f);
        }
    }

    private prosesNenek(ctx: AhliWarisContext): void {
        const { w } = ctx;
        const nenekMaternalAktif = w.nenekDariIbu  > 0 && w.ibu === 0;
        const nenekPaternalAktif = w.nenekDariAyah > 0 && w.ibu === 0 && w.ayah === 0;

        if (nenekMaternalAktif && nenekPaternalAktif) {
            this.tambahFaraidh('Nenek (2 orang)', 2,             PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
        } else if (nenekMaternalAktif) {
            this.tambahFaraidh('Nenek Dari Ibu',  w.nenekDariIbu,  PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
        } else if (nenekPaternalAktif) {
            this.tambahFaraidh('Nenek Dari Ayah', w.nenekDariAyah, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
        }
    }

    private prosesKeturunan(ctx: AhliWarisContext): void {
        const { w, adaAnakLaki, adaAnakPerempuan } = ctx;

        if (adaAnakLaki) {
            const deskripsi = adaAnakPerempuan
                ? 'Asabah bi nafsihi (2:1 dengan anak perempuan)'
                : 'Asabah bi nafsihi';
            this.tambahAshobah(`Anak Laki-laki (${w.anakLaki} orang)`, w.anakLaki, 1, deskripsi);
            if (adaAnakPerempuan) {
                this.tambahAshobah(`Anak Perempuan (${w.anakPerempuan} orang)`, w.anakPerempuan, 1, "Asabah bil ghair (bersama anak laki-laki)");
            }
            return;
        }

        if (adaAnakPerempuan) {
            if (w.anakPerempuan === 1) {
                this.tambahFaraidh('Anak Perempuan', 1, PECAHAN.SETENGAH.toFraction(), PECAHAN.SETENGAH);
            } else {
                this.tambahFaraidh(`Anak Perempuan (${w.anakPerempuan} orang)`, w.anakPerempuan, PECAHAN.DUA_PERTIGA.toFraction(), PECAHAN.DUA_PERTIGA);
            }
        }

        this.prosesCucu(ctx);
    }

    private prosesCucu(ctx: AhliWarisContext): void {
        const { w, adaAnakPerempuan, adaCucuLaki, adaCucuPerempuan } = ctx;

        if (adaCucuLaki) {
            const deskripsi = adaCucuPerempuan
                ? 'Asabah bi nafsihi (2:1 dengan cucu perempuan)'
                : 'Asabah bi nafsihi';
            this.tambahAshobah(`Cucu Laki-laki (${w.cucuLakiDariAnakLaki} orang)`, w.cucuLakiDariAnakLaki, 1, deskripsi);
            if (adaCucuPerempuan) {
                this.tambahAshobah(`Cucu Perempuan (${w.cucuPerempuanDariAnakLaki} orang)`, w.cucuPerempuanDariAnakLaki, 1, "Asabah bil ghair");
            }
            return;
        }

        if (adaCucuPerempuan) {
            if (!adaAnakPerempuan) {
                if (w.cucuPerempuanDariAnakLaki === 1) {
                    this.tambahFaraidh('Cucu Perempuan (Anak dari Anak Laki)', 1, PECAHAN.SETENGAH.toFraction(), PECAHAN.SETENGAH);
                } else {
                    this.tambahFaraidh(`Cucu Perempuan (${w.cucuPerempuanDariAnakLaki} orang)`, w.cucuPerempuanDariAnakLaki, PECAHAN.DUA_PERTIGA.toFraction(), PECAHAN.DUA_PERTIGA);
                }
            } else if (w.anakPerempuan === 1) {
                // 1 anak perempuan → cucu perempuan dapat 1/6 (takmilatun-thulutsain)
                this.tambahFaraidh(`Cucu Perempuan (${w.cucuPerempuanDariAnakLaki} orang)`, w.cucuPerempuanDariAnakLaki, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
            }
            // 2+ anak perempuan → cucu perempuan terblokir
        }
    }

    private prosesAyah(ctx: AhliWarisContext): void {
        const { w, adaKeturunanLaki, adaKeturunanPerempuan } = ctx;
        if (w.ayah === 0) return;

        if (adaKeturunanLaki) {
            this.tambahFaraidh('Ayah', 1, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
        } else if (adaKeturunanPerempuan) {
            this.tambahFaraidh('Ayah', 1, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
            this.tambahAshobah('Ayah', 1, 1, 'Asabah bi nafsihi (sisa setelah faraidh)');
        } else {
            this.tambahAshobah('Ayah', 1, 1, 'Asabah bi nafsihi');
        }
    }

    private prosesSaudaraSeIbu(total: number): void {
        if (total === 1) {
            this.tambahFaraidh('Saudara Se-Ibu', 1, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
        } else {
            this.tambahFaraidh(`Saudara Se-Ibu (${total} orang)`, total, PECAHAN.SEPERTIGA.toFraction(), PECAHAN.SEPERTIGA);
        }
    }

    // ==========================================================
    // PROSES KAKEK & SAUDARA (MAZHAB SYAFI'I)
    // ==========================================================

    private prosesKakekDanSaudara(ctx: AhliWarisContext): void {
        const { adaKeturunanLaki, adaKeturunanPerempuan, adaSaudaraLakiKandung } = ctx;
        const { w } = ctx;

        const saudaraKandungTerblokir = adaKeturunanLaki;
        const saudaraSeAyahTerblokir  = adaKeturunanLaki || adaSaudaraLakiKandung ||
            (w.saudaraPerempuanKandung >= 2 && !adaKeturunanPerempuan);

        const { jenis, jumlahLaki, jumlahPerempuan } = this.tentukanSaudaraAktif(
            ctx, saudaraKandungTerblokir, saudaraSeAyahTerblokir
        );

        if (jenis === null) {
            this.prosesKakekSolo(adaKeturunanLaki, adaKeturunanPerempuan);
            return;
        }

        this.prosesKakekDenganSaudara(jenis, jumlahLaki, jumlahPerempuan);
    }

    private tentukanSaudaraAktif(
        ctx: AhliWarisContext,
        saudaraKandungTerblokir: boolean,
        saudaraSeAyahTerblokir: boolean
    ): StatusSaudara {
        const { w, adaSaudaraKandung, adaSaudaraSeAyah } = ctx;

        if (adaSaudaraKandung && !saudaraKandungTerblokir) {
            return { jenis: 'kandung', jumlahLaki: w.saudaraLakiKandung, jumlahPerempuan: w.saudaraPerempuanKandung };
        }
        if (adaSaudaraSeAyah && !saudaraSeAyahTerblokir) {
            return { jenis: 'seayah', jumlahLaki: w.saudaraLakiSeAyah, jumlahPerempuan: w.saudaraPerempuanSeAyah };
        }
        return { jenis: null, jumlahLaki: 0, jumlahPerempuan: 0 };
    }

    private prosesKakekSolo(adaKeturunanLaki: boolean, adaKeturunanPerempuan: boolean): void {
        if (adaKeturunanLaki) {
            this.tambahFaraidh('Kakek (Ayah dari Ayah)', 1, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
        } else if (adaKeturunanPerempuan) {
            this.tambahFaraidh('Kakek (Ayah dari Ayah)', 1, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
            this.tambahAshobah('Kakek (Ayah dari Ayah)', 1, 1, 'Asabah bi nafsihi (sisa setelah faraidh)');
        } else {
            this.tambahAshobah('Kakek (Ayah dari Ayah)', 1, 1, 'Asabah bi nafsihi');
        }
    }

    /**
     * Muqasamah Syafi'i: pilih opsi terbaik di antara:
     *   opt1 = 1/6 (faraidh tetap)
     *   opt2 = 1/3 dari sisa
     *   opt3 = muqasamah (bagian proporsional bersama saudara)
     *
     * Menggunakan Fraction.compare() untuk perbandingan eksak (tanpa EPSILON).
     */
    private prosesKakekDenganSaudara(
        type: 'kandung' | 'seayah',
        numBrothers: number,
        numSisters: number
    ): void {
        const totalFurudhLain = this.totalPecahanFaraidh();
        const sisa            = totalFurudhLain.gt(F_SATU)
            ? F_NOL
            : F_SATU.sub(totalFurudhLain);

        const totalUnit       = 2 + 2 * numBrothers + numSisters;
        const totalUnitFrac   = new Fraction(totalUnit);

        if (totalFurudhLain.equals(F_NOL)) {
            // Tanpa faraidh lain: pilih muqasamah vs 1/3
            const shareMuqasamah = new Fraction(2, totalUnit);
            if (shareMuqasamah.gte(PECAHAN.SEPERTIGA)) {
                this.tambahAshobah('Kakek (Ayah dari Ayah)', 1, 1, "Asabah ma'al ikhwah (Muqasamah - Syafi'i)");
            } else {
                this.tambahFaraidh('Kakek (Ayah dari Ayah)', 1, PECAHAN.SEPERTIGA.toFraction(), PECAHAN.SEPERTIGA);
            }
            this.tambahSaudaraKeAshobah(type, numBrothers, numSisters);
            return;
        }

        // Ada faraidh lain: pilih maksimum dari 3 opsi
        const opt1   = PECAHAN.SEPERENAM;
        const opt2   = sisa.div(F_TIGA);
        const opt3   = sisa.mul(new Fraction(2)).div(totalUnitFrac);
        const maxOpt = opt1.compare(opt2) >= 0
            ? (opt1.compare(opt3) >= 0 ? opt1 : opt3)
            : (opt2.compare(opt3) >= 0 ? opt2 : opt3);

        if (maxOpt.equals(opt1) || opt1.gte(opt2) && opt1.gte(opt3)) {
            this.tambahFaraidh('Kakek (Ayah dari Ayah)', 1, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
            if (sisa.sub(opt1).gt(F_NOL)) {
                this.tambahSaudaraKeAshobah(type, numBrothers, numSisters);
            }
        } else if (opt2.gte(opt3)) {
            this.tambahFaraidh('Kakek (Ayah dari Ayah)', 1, '1/3 dari sisa', opt2);
            if (sisa.sub(opt2).gt(F_NOL)) {
                this.tambahSaudaraKeAshobah(type, numBrothers, numSisters);
            }
        } else {
            this.tambahAshobah('Kakek (Ayah dari Ayah)', 1, 1, "Asabah ma'al ikhwah (Muqasamah - Syafi'i)");
            this.tambahSaudaraKeAshobah(type, numBrothers, numSisters);
        }
    }

    private tambahSaudaraKeAshobah(
        type: 'kandung' | 'seayah',
        numBrothers: number,
        numSisters: number
    ): void {
        const prefix = type === 'kandung' ? 'Kandung' : 'Se-Ayah';
        if (numBrothers > 0) {
            this.tambahAshobah(`Saudara Laki-laki ${prefix} (${numBrothers} orang)`, numBrothers, 1, 'Asabah bi nafsihi');
        }
        if (numSisters > 0) {
            const deskripsi = numBrothers > 0 ? "Asabah bil ghair" : "Asabah ma'al jadd";
            this.tambahAshobah(`Saudara Perempuan ${prefix} (${numSisters} orang)`, numSisters, 1, deskripsi);
        }
    }

    private prosesSaudaraTanpaKakek(ctx: AhliWarisContext): void {
        const { w, adaKeturunanLaki, adaKeturunanPerempuan,
                adaSaudaraKandung, adaSaudaraSeAyah, adaSaudaraLakiKandung } = ctx;

        if (adaSaudaraKandung && !adaKeturunanLaki) {
            this.prosesSaudaraKandung(ctx);
        } else if (adaSaudaraSeAyah && !adaKeturunanLaki && !adaSaudaraLakiKandung) {
            const diblokir2SaudariKandung = w.saudaraPerempuanKandung >= 2 && !adaKeturunanPerempuan;
            if (!diblokir2SaudariKandung) {
                this.prosesSaudaraSeAyah(ctx);
            }
        }
    }

    private prosesSaudaraKandung(ctx: AhliWarisContext): void {
        const { w, adaKeturunanPerempuan, adaSaudaraLakiKandung,
                adaSaudaraPerempuanKandung, adaSaudaraSeAyah,
                adaSaudaraLakiSeAyah, adaSaudaraPerempuanSeAyah } = ctx;

        if (adaSaudaraLakiKandung) {
            this.tambahAshobah(`Saudara Laki-laki Kandung (${w.saudaraLakiKandung} orang)`, w.saudaraLakiKandung, 1, 'Asabah bi nafsihi');
            if (adaSaudaraPerempuanKandung) {
                this.tambahAshobah(`Saudara Perempuan Kandung (${w.saudaraPerempuanKandung} orang)`, w.saudaraPerempuanKandung, 1, "Asabah bil ghair");
            }
            return;
        }

        // Hanya saudari kandung
        if (adaKeturunanPerempuan) {
            this.tambahAshobah(`Saudara Perempuan Kandung (${w.saudaraPerempuanKandung} orang)`, w.saudaraPerempuanKandung, 1, "Asabah ma'al ghair");
            return;
        }

        if (w.saudaraPerempuanKandung === 1) {
            this.tambahFaraidh('Saudara Perempuan Kandung', 1, PECAHAN.SETENGAH.toFraction(), PECAHAN.SETENGAH);
        } else {
            this.tambahFaraidh(`Saudara Perempuan Kandung (${w.saudaraPerempuanKandung} orang)`, w.saudaraPerempuanKandung, PECAHAN.DUA_PERTIGA.toFraction(), PECAHAN.DUA_PERTIGA);
        }

        // Periksa takmilah saudari se-ayah (hanya jika 1 saudari kandung)
        if (adaSaudaraSeAyah && w.saudaraPerempuanKandung === 1) {
            if (!adaSaudaraLakiSeAyah) {
                // Hanya saudari se-ayah → takmilah 1/6
                const label = w.saudaraPerempuanSeAyah === 1
                    ? 'Saudara Perempuan Se-Ayah'
                    : `Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`;
                this.tambahFaraidh(label, w.saudaraPerempuanSeAyah, PECAHAN.SEPERENAM.toFraction(), PECAHAN.SEPERENAM);
            } else {
                // Ada saudara laki se-ayah → asabah mengambil sisa
                this.tambahAshobah(`Saudara Laki-laki Se-Ayah (${w.saudaraLakiSeAyah} orang)`, w.saudaraLakiSeAyah, 2, 'Asabah bi nafsihi');
                if (adaSaudaraPerempuanSeAyah) {
                    this.tambahAshobah(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, 2, "Asabah bil ghair");
                }
            }
        }
        // 2+ saudari kandung → se-ayah terblokir
    }

    private prosesSaudaraSeAyah(ctx: AhliWarisContext): void {
        const { w, adaKeturunanPerempuan, adaSaudaraLakiSeAyah, adaSaudaraPerempuanSeAyah } = ctx;

        if (adaSaudaraLakiSeAyah) {
            this.tambahAshobah(`Saudara Laki-laki Se-Ayah (${w.saudaraLakiSeAyah} orang)`, w.saudaraLakiSeAyah, 1, 'Asabah bi nafsihi');
            if (adaSaudaraPerempuanSeAyah) {
                this.tambahAshobah(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, 1, "Asabah bil ghair");
            }
            return;
        }

        if (adaKeturunanPerempuan) {
            this.tambahAshobah(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, 1, "Asabah ma'al ghair");
        } else if (w.saudaraPerempuanSeAyah === 1) {
            this.tambahFaraidh('Saudara Perempuan Se-Ayah', 1, PECAHAN.SETENGAH.toFraction(), PECAHAN.SETENGAH);
        } else {
            this.tambahFaraidh(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, PECAHAN.DUA_PERTIGA.toFraction(), PECAHAN.DUA_PERTIGA);
        }
    }

    private prosesAsabahJauh(w: AhliWarisInternal): void {
        const adaAsabahTinggi = this.bagianAshobah.some(h => h.prioritas <= 2);
        if (adaAsabahTinggi) return;

        if (w.anakLakiSaudaraKandung > 0) {
            this.tambahAshobah(`Anak Laki Saudara Kandung (${w.anakLakiSaudaraKandung} orang)`, w.anakLakiSaudaraKandung, 3, 'Asabah bi nafsihi');
        } else if (w.anakLakiSaudaraSeAyah > 0) {
            this.tambahAshobah(`Anak Laki Saudara Se-Ayah (${w.anakLakiSaudaraSeAyah} orang)`, w.anakLakiSaudaraSeAyah, 4, 'Asabah bi nafsihi');
        } else if (w.pamanKandungAyah > 0) {
            this.tambahAshobah(`Paman Kandung Ayah (${w.pamanKandungAyah} orang)`, w.pamanKandungAyah, 5, 'Asabah bi nafsihi');
        } else if (w.pamanSeAyah > 0) {
            this.tambahAshobah(`Paman Se-Ayah (${w.pamanSeAyah} orang)`, w.pamanSeAyah, 6, 'Asabah bi nafsihi');
        } else if (w.anakLakiPamanKandung > 0) {
            this.tambahAshobah(`Anak Laki Paman Kandung (${w.anakLakiPamanKandung} orang)`, w.anakLakiPamanKandung, 7, 'Asabah bi nafsihi');
        } else if (w.anakLakiPamanSeAyah > 0) {
            this.tambahAshobah(`Anak Laki Paman Se-Ayah (${w.anakLakiPamanSeAyah} orang)`, w.anakLakiPamanSeAyah, 8, 'Asabah bi nafsihi');
        }
    }

    // ==========================================================
    // AUL & RADD (Menggunakan Fraction — eksak tanpa EPSILON)
    // ==========================================================

    private tanganiKasusKhusus(): void {
        const total = this.totalPecahanFaraidh();
        if (total.gt(F_SATU)) {
            this.tanganiAul(total);
        } else if (total.lt(F_SATU) && this.bagianAshobah.length === 0) {
            this.tanganiRadd(F_SATU.sub(total));
        }
    }

    private tanganiAul(totalBagian: Fraction): void {
        this.kasusKhusus = 'aul';
        this.nilaiAul    = totalBagian;
        const hartaBersih = this.hartaService.hartaBersih;

        for (const h of this.bagianFaraidh) {
            // pecahanDisesuaikan = pecahan / totalBagian (eksak)
            const disesuaikan = h.pecahanFraksi.div(totalBagian);
            h.pecahanDisesuaikan = disesuaikan.valueOf();
            h.jumlah  = Math.round(hartaBersih * disesuaikan.valueOf());
            h.catatan = `Disesuaikan karena Aul (${FaraidhFormatter.formatPecahan(totalBagian)})`;
        }
        this.bagianAshobah = [];
    }

    private tanganiRadd(pecahanTersisa: Fraction): void {
        this.kasusKhusus = 'radd';
        this.nilaiRadd   = pecahanTersisa;

        const berhakRadd = this.bagianFaraidh.filter(
            h => !h.nama.includes('Suami') && !h.nama.includes('Istri')
        );
        if (berhakRadd.length === 0) {
            this.tambahAshobah('Dzawil Arham (Kerabat Lainnya)', 1, 999, 'Menerima sisa karena tidak ada asabah maupun penerima radd (selain suami/istri)');
            return;
        }

        // Total pecahan pihak yang berhak radd (Fraction)
        const totalBerhak  = berhakRadd.reduce((s, h) => s.add(h.pecahanFraksi), F_NOL);
        const jumlahTersisa = Math.round(this.hartaService.hartaBersih * pecahanTersisa.valueOf());

        for (const h of berhakRadd) {
            // Proporsi radd = (pecahanFraksi / totalBerhak) * jumlahTersisa
            const proporsi = h.pecahanFraksi.div(totalBerhak).valueOf();
            h.jumlah  += Math.round(jumlahTersisa * proporsi);
            h.catatan  = `Termasuk Radd (${FaraidhFormatter.formatPecahan(pecahanTersisa)})`;
        }
    }

    // ==========================================================
    // HELPER: BUILDER METHODS
    // ==========================================================

    private tambahFaraidh(nama: string, jumlahOrang: number, stringPecahan: string, pecahan: Fraction): void {
        this.bagianFaraidh.push({
            nama,
            jumlah: Math.round(this.hartaService.hartaBersih * pecahan.valueOf()),
            jumlahOrang,
            stringPecahan,
            pecahanFraksi: pecahan,
            pecahan:       pecahan.valueOf(),
            jenis: 'Ashabul Furudh (أصحاب الفروض)',
        });
    }

    private tambahAshobah(nama: string, jumlahOrang: number, prioritas: number, deskripsi: string): void {
        this.bagianAshobah.push({
            nama,
            jumlahOrang,
            prioritas,
            deskripsi,
            jenis: 'Asabah (العصبة)',
        });
    }

    /** Mengembalikan total pecahan faraidh sebagai Fraction (eksak) */
    private totalPecahanFaraidh(): Fraction {
        return this.bagianFaraidh.reduce((sum, h) => sum.add(h.pecahanFraksi), F_NOL);
    }

    // ==========================================================
    // HASIL AKHIR
    // ==========================================================

    private dapatkanHasil(): HasilPerhitungan {
        const hartaBersih = this.hartaService.hartaBersih;

        // Distribusikan harta sisa ke asabah
        const totalFaraidhSementara = this.bagianFaraidh.reduce((s, h) => s + h.jumlah, 0);
        const hartaTersisa          = hartaBersih - totalFaraidhSementara;
        this.bagianAshobah          = AshobahDistributor.hitung(this.bagianAshobah, hartaTersisa);

        // Hitung pecahan untuk asabah menggunakan Fraction secara matematis
        const totalFaraidhPecahan = this.totalPecahanFaraidh();
        const sisaPecahan = totalFaraidhPecahan.compare(1) < 0
            ? F_SATU.sub(totalFaraidhPecahan)
            : F_NOL;

        if (sisaPecahan.gt(F_NOL) && this.bagianAshobah.length > 0) {
            let totalUnitAsabah = 0;
            for (const ash of this.bagianAshobah) {
                const unit = AshobahDistributor.getUnitPerOrang(ash.nama);
                totalUnitAsabah += unit * ash.jumlahOrang;
            }

            if (totalUnitAsabah > 0) {
                for (const ash of this.bagianAshobah) {
                    const unit = AshobahDistributor.getUnitPerOrang(ash.nama);
                    const unitKelompok = unit * ash.jumlahOrang;
                    const pecahanKelompok = sisaPecahan.mul(new Fraction(unitKelompok)).div(new Fraction(totalUnitAsabah));
                    ash.pecahanFraksi = pecahanKelompok;
                    ash.stringPecahan = FaraidhFormatter.formatPecahan(pecahanKelompok);
                }
            }
        }

        // Gabungkan entri asabah yang namanya sama dengan faraidh (e.g. Ayah/Kakek: 1/6 + sisa)
        this.bagianAshobah = this.bagianAshobah.filter(ash => {
            const faraidhEntry = this.bagianFaraidh.find(f => f.nama === ash.nama);
            if (faraidhEntry) {
                faraidhEntry.jumlah  += ash.jumlah ?? 0;
                faraidhEntry.catatan  = (faraidhEntry.catatan ? faraidhEntry.catatan + ' + ' : '') + 'Termasuk sisa asabah';
                if (ash.pecahanFraksi) {
                    faraidhEntry.pecahanFraksi = faraidhEntry.pecahanFraksi.add(ash.pecahanFraksi);
                    faraidhEntry.pecahan = faraidhEntry.pecahanFraksi.valueOf();
                    faraidhEntry.stringPecahan = FaraidhFormatter.formatPecahan(faraidhEntry.pecahanFraksi);
                }
                return false;
            }
            return true;
        });

        // Hitung ringkasan akhir
        const totalFaraidh       = this.bagianFaraidh.reduce((s, h) => s + h.jumlah, 0);
        const totalAshobah       = this.bagianAshobah.reduce((s, h) => s + (h.jumlah ?? 0), 0);
        const totalTerdistribusi = totalFaraidh + totalAshobah;
        const tersisa            = hartaBersih - totalTerdistribusi;

        // nilaiAul & nilaiRadd untuk output (konversi Fraction → number)
        const nilaiAulOutput  = this.nilaiAul.valueOf();
        const nilaiRaddOutput = this.nilaiRadd.valueOf();

        const penerima: PenerimaWarisan[] = [
            ...this.bagianFaraidh.map(f => ({
                nama:                   f.nama,
                jenis:                  'Ashabul Furudh (أصحاب الفروض)' as const,
                jumlahOrang:            f.jumlahOrang,
                totalBagian:            f.jumlah,
                totalBagianTerformat:   FaraidhFormatter.formatMataUang(f.jumlah),
                bagianPerOrang:         f.jumlah / (f.jumlahOrang || 1),
                bagianPerOrangTerformat: FaraidhFormatter.formatMataUang(f.jumlah / (f.jumlahOrang || 1)),
                stringPecahan:          f.stringPecahan,
                keterangan:             f.catatan,
            })),
            ...this.bagianAshobah.map(a => ({
                nama:                   a.nama,
                jenis:                  'Asabah (العصبة)' as const,
                jumlahOrang:            a.jumlahOrang,
                totalBagian:            a.jumlah ?? 0,
                totalBagianTerformat:   FaraidhFormatter.formatMataUang(a.jumlah ?? 0),
                bagianPerOrang:         (a.jumlah ?? 0) / (a.jumlahOrang || 1),
                bagianPerOrangTerformat: FaraidhFormatter.formatMataUang((a.jumlah ?? 0) / (a.jumlahOrang || 1)),
                stringPecahan:          a.stringPecahan,
                keterangan:             a.deskripsi,
            })),
        ].sort((a, b) => b.totalBagian - a.totalBagian);

        return {
            harta:     this.hartaService.toResult(),
            ahliWaris: { ...this.ahliWaris },
            distribusi: {
                penerima,
                kasusKhusus: this.kasusKhusus,
                nilaiAul:    nilaiAulOutput,
                nilaiRadd:   nilaiRaddOutput,
            },
            ringkasan: {
                totalFaraidh,
                totalAshobah,
                totalTerdistribusi,
                tersisa,
                totalAhliWaris:              this.bagianFaraidh.length + this.bagianAshobah.length,
                totalFaraidhTerformat:       FaraidhFormatter.formatMataUang(totalFaraidh),
                totalAshobahTerformat:       FaraidhFormatter.formatMataUang(totalAshobah),
                totalTerdistribusiTerformat: FaraidhFormatter.formatMataUang(totalTerdistribusi),
                tersisaTerformat:            FaraidhFormatter.formatMataUang(tersisa),
            },
        };
    }
}