/**
 * Kalkulator Faraidh - Implementasi Hukum Waris Islam
 * @version 3.0.0 - Mazhab Syafi'i (Zaid bin Tsabit) untuk Kakek-Saudara
 */

// =============================================================
// INTERFACES & TYPES
// =============================================================

export interface HartaData {
    totalHarta?: number;
    hutang?: number;
    biayaPemakaman?: number;
    wasiat?: number;
}

export interface AhliWarisData {
    // Pasangan
    suami?: number;
    istri?: number;

    // Keturunan langsung
    anakLaki?: number;
    anakPerempuan?: number;
    cucuLakiDariAnakLaki?: number;
    cucuPerempuanDariAnakLaki?: number;

    // Orang tua dan kakek-nenek
    ayah?: number;
    ibu?: number;
    kakekDariAyah?: number;
    nenekDariIbu?: number;
    nenekDariAyah?: number;

    // Saudara
    saudaraLakiKandung?: number;
    saudaraPerempuanKandung?: number;
    saudaraLakiSeAyah?: number;
    saudaraPerempuanSeAyah?: number;
    saudaraLakiSeIbu?: number;
    saudaraPerempuanSeIbu?: number;

    // Keponakan
    anakLakiSaudaraKandung?: number;
    anakLakiSaudaraSeAyah?: number;

    // Paman
    pamanKandungAyah?: number;
    pamanSeAyah?: number;

    // Sepupu
    anakLakiPamanKandung?: number;
    anakLakiPamanSeAyah?: number;
}

/** Data ahli waris dengan semua nilai default 0 (untuk dipakai internal) */
type AhliWarisInternal = Required<AhliWarisData>;

export interface BagianFaraidh {
    nama: string;
    jumlah: number;
    jumlahOrang: number;
    stringPecahan: string;
    pecahan: number;
    jenis: 'Ashabul Furudh (أصحاب الفروض)';
    pecahanDisesuaikan?: number;
    catatan?: string;
}

export interface BagianAshobah {
    nama: string;
    jumlah?: number;
    jumlahOrang: number;
    prioritas: number;
    deskripsi: string;
    jenis: 'Asabah (العصبة)';
    _unitPerOrang?: number;
}

export interface HasilHarta {
    totalHarta: number;
    hutang: number;
    biayaPemakaman: number;
    wasiat: number;
    hartaBersih: number;
}

export interface HasilDistribusi {
    penerima: PenerimaWarisan[];
    kasusKhusus: 'aul' | 'radd' | null;
    nilaiAul: number;
    nilaiRadd: number;
}

export interface PenerimaWarisan {
    nama: string;
    jenis: 'Ashabul Furudh (أصحاب الفروض)' | 'Asabah (العصبة)';
    jumlahOrang: number;
    totalBagian: number;
    totalBagianTerformat: string;
    bagianPerOrang: number;
    bagianPerOrangTerformat: string;
    stringPecahan?: string;
    keterangan?: string;
}

export interface HasilRingkasan {
    totalFaraidh: number;
    totalAshobah: number;
    totalTerdistribusi: number;
    tersisa: number;
    totalAhliWaris: number;
    totalFaraidhTerformat: string;
    totalAshobahTerformat: string;
    totalTerdistribusiTerformat: string;
    tersisaTerformat: string;
}

export interface HasilPerhitungan {
    harta: HasilHarta;
    ahliWaris: AhliWarisInternal;
    distribusi: HasilDistribusi;
    ringkasan: HasilRingkasan;
}

// =============================================================
// KALKULATOR CLASS
// =============================================================

export class KalkulatorFaraidh {
    // --- Harta ---
    private totalHarta: number = 0;
    private hutang: number = 0;
    private biayaPemakaman: number = 0;
    private wasiat: number = 0;
    private hartaBersih: number = 0;

    // --- Ahli Waris ---
    private ahliWaris: AhliWarisInternal;

    // --- Hasil ---
    private bagianFaraidh: BagianFaraidh[] = [];
    private bagianAshobah: BagianAshobah[] = [];
    private kasusKhusus: 'aul' | 'radd' | null = null;
    private nilaiAul: number = 0;
    private nilaiRadd: number = 0;

    constructor() {
        this.ahliWaris = this._defaultAhliWaris();
    }

    /** Buat objek ahli waris dengan semua nilai default 0 */
    private _defaultAhliWaris(): AhliWarisInternal {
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

    // ==========================================================
    // PUBLIC API
    // ==========================================================

    /** Set nilai harta */
    setHarta(data: HartaData): void {
        this.totalHarta = data.totalHarta ?? 0;
        this.hutang = data.hutang ?? 0;
        this.biayaPemakaman = data.biayaPemakaman ?? 0;
        this.wasiat = data.wasiat ?? 0;
        this.hartaBersih = this.totalHarta - this.hutang - this.biayaPemakaman - this.wasiat;
    }

    /** Set jumlah ahli waris */
    setAhliWaris(data: AhliWarisData): void {
        Object.assign(this.ahliWaris, data);
    }

    /** Jalankan perhitungan dan kembalikan hasil */
    hitung(): HasilPerhitungan {
        this._validasiInput();

        // Reset hasil
        this.bagianFaraidh = [];
        this.bagianAshobah = [];
        this.kasusKhusus = null;
        this.nilaiAul = 0;
        this.nilaiRadd = 0;

        this._mulaiPohonKeputusan();
        this._tanganiKasusKhusus();

        return this._dapatkanHasil();
    }

    // ==========================================================
    // VALIDASI
    // ==========================================================

    private _validasiInput(): void {
        if (this.totalHarta <= 0) {
            throw new Error('Total harta harus lebih besar dari 0');
        }

        const sisaSebelumWasiat = this.totalHarta - this.hutang - this.biayaPemakaman;
        if (sisaSebelumWasiat < 0) {
            throw new Error('Harta tidak mencukupi setelah dikurangi hutang dan biaya pemakaman');
        }
        if (this.wasiat > sisaSebelumWasiat / 3) {
            throw new Error(
                `Wasiat tidak boleh melebihi 1/3 dari harta setelah dikurangi hutang dan biaya pemakaman (maksimal: ${(sisaSebelumWasiat / 3).toFixed(0)})`
            );
        }
        if (this.hartaBersih <= 0) {
            throw new Error('Harta bersih tidak mencukupi setelah dikurangi hutang, biaya pemakaman, dan wasiat');
        }
        if (this.ahliWaris.suami > 0 && this.ahliWaris.istri > 0) {
            throw new Error('Tidak boleh ada suami dan istri sekaligus sebagai ahli waris');
        }
        if (this.ahliWaris.suami > 1) {
            throw new Error('Suami tidak boleh lebih dari satu orang');
        }
    }

    // ==========================================================
    // DETEKSI KASUS KHUSUS
    // ==========================================================

    /**
     * Deteksi Umariyatain: (suami/istri) + ibu + ayah, tanpa ahli waris lain.
     * Ibu mendapat 1/3 dari sisa (bukan 1/3 total).
     */
    private _apakahUmariyatain(): 'suami' | 'istri' | null {
        const w = this.ahliWaris;
        const adaKeturunan = w.anakLaki > 0 || w.anakPerempuan > 0 ||
            w.cucuLakiDariAnakLaki > 0 || w.cucuPerempuanDariAnakLaki > 0;
        const totalSaudara = w.saudaraLakiKandung + w.saudaraPerempuanKandung +
            w.saudaraLakiSeAyah + w.saudaraPerempuanSeAyah +
            w.saudaraLakiSeIbu + w.saudaraPerempuanSeIbu;
        const adaLain = w.kakekDariAyah > 0 || w.nenekDariIbu > 0 || w.nenekDariAyah > 0 ||
            w.anakLakiSaudaraKandung > 0 || w.anakLakiSaudaraSeAyah > 0 ||
            w.pamanKandungAyah > 0 || w.pamanSeAyah > 0 ||
            w.anakLakiPamanKandung > 0 || w.anakLakiPamanSeAyah > 0;

        if (!adaKeturunan && totalSaudara === 0 && !adaLain && w.ayah === 1 && w.ibu === 1) {
            if (w.suami === 1 && w.istri === 0) return 'suami';
            if (w.istri > 0 && w.suami === 0) return 'istri';
        }
        return null;
    }

    /**
     * Deteksi Akdariyah (Mazhab Syafi'i):
     * suami + ibu + kakek + 1 saudari (kandung ATAU se-ayah), tanpa yang lain.
     */
    private _apakahAkdariyah(): 'kandung' | 'seayah' | null {
        const w = this.ahliWaris;
        const adaKeturunan = w.anakLaki > 0 || w.anakPerempuan > 0 ||
            w.cucuLakiDariAnakLaki > 0 || w.cucuPerempuanDariAnakLaki > 0;

        const hanyaSatuSaudariKandung =
            w.saudaraPerempuanKandung === 1 && w.saudaraLakiKandung === 0 &&
            w.saudaraLakiSeAyah === 0 && w.saudaraPerempuanSeAyah === 0 &&
            w.saudaraLakiSeIbu === 0 && w.saudaraPerempuanSeIbu === 0;

        const hanyaSatuSaudariSeAyah =
            w.saudaraPerempuanSeAyah === 1 && w.saudaraLakiKandung === 0 &&
            w.saudaraPerempuanKandung === 0 && w.saudaraLakiSeAyah === 0 &&
            w.saudaraLakiSeIbu === 0 && w.saudaraPerempuanSeIbu === 0;

        const adaLain = w.ayah > 0 || w.istri > 0 || w.nenekDariIbu > 0 || w.nenekDariAyah > 0 ||
            w.anakLakiSaudaraKandung > 0 || w.anakLakiSaudaraSeAyah > 0 ||
            w.pamanKandungAyah > 0 || w.pamanSeAyah > 0 ||
            w.anakLakiPamanKandung > 0 || w.anakLakiPamanSeAyah > 0;

        if (w.suami === 1 && w.ibu === 1 && w.kakekDariAyah === 1 && !adaKeturunan && !adaLain) {
            if (hanyaSatuSaudariKandung) return 'kandung';
            if (hanyaSatuSaudariSeAyah) return 'seayah';
        }
        return null;
    }

    // ==========================================================
    // POHON KEPUTUSAN UTAMA
    // ==========================================================

    private _mulaiPohonKeputusan(): void {
        const w = this.ahliWaris;

        const adaAnakLaki = w.anakLaki > 0;
        const adaAnakPerempuan = w.anakPerempuan > 0;
        const adaCucuLaki = w.cucuLakiDariAnakLaki > 0;
        const adaCucuPerempuan = w.cucuPerempuanDariAnakLaki > 0;
        const adaKeturunanLaki = adaAnakLaki || adaCucuLaki;
        const adaKeturunanPerempuan = adaAnakPerempuan || adaCucuPerempuan;
        const adaKeturunan = adaKeturunanLaki || adaKeturunanPerempuan;

        const totalSemuaSaudara =
            w.saudaraLakiKandung + w.saudaraPerempuanKandung +
            w.saudaraLakiSeAyah + w.saudaraPerempuanSeAyah +
            w.saudaraLakiSeIbu + w.saudaraPerempuanSeIbu;

        // 1. AKDARIYAH
        const akdariyahType = this._apakahAkdariyah();
        if (akdariyahType) {
            this._tambahBagianFaraidh('Suami', 1, '9/27', 9 / 27);
            this._tambahBagianFaraidh('Ibu', 1, '6/27', 6 / 27);
            this._tambahBagianFaraidh('Kakek (Ayah dari Ayah)', 1, '8/27', 8 / 27);
            const namaSaudari = akdariyahType === 'kandung'
                ? 'Saudara Perempuan Kandung'
                : 'Saudara Perempuan Se-Ayah';
            this._tambahBagianFaraidh(namaSaudari, 1, '4/27', 4 / 27);
            return;
        }

        // 2. UMARIYATAIN
        const umariyatainType = this._apakahUmariyatain();
        if (umariyatainType) {
            if (umariyatainType === 'suami') {
                this._tambahBagianFaraidh('Suami', 1, '1/2', 0.5);
                this._tambahBagianFaraidh('Ibu', 1, '1/6', 1 / 6);
                this._tambahBagianAshobah('Ayah', 1, 1, 'Asabah bi nafsihi (sisa Umariyatain)');
            } else {
                this._tambahBagianFaraidh(`Istri (${w.istri} orang)`, w.istri, '1/4', 0.25);
                this._tambahBagianFaraidh('Ibu', 1, '1/4', 0.25);
                this._tambahBagianAshobah('Ayah', 1, 1, 'Asabah bi nafsihi (sisa Umariyatain)');
            }
            return;
        }

        // 3. PASANGAN
        if (w.suami > 0) {
            this._tambahBagianFaraidh('Suami', 1, adaKeturunan ? '1/4' : '1/2', adaKeturunan ? 0.25 : 0.5);
        }
        if (w.istri > 0) {
            this._tambahBagianFaraidh(
                `Istri (${w.istri} orang)`, w.istri,
                adaKeturunan ? '1/8' : '1/4',
                adaKeturunan ? 0.125 : 0.25
            );
        }

        // 4. IBU (hujub oleh 2+ saudara)
        if (w.ibu > 0) {
            if (adaKeturunan || totalSemuaSaudara >= 2) {
                this._tambahBagianFaraidh('Ibu', 1, '1/6', 1 / 6);
            } else {
                this._tambahBagianFaraidh('Ibu', 1, '1/3', 1 / 3);
            }
        }

        // 5. NENEK
        const nenekMaternalAktif = w.nenekDariIbu > 0 && w.ibu === 0;
        const nenekPaternalAktif = w.nenekDariAyah > 0 && w.ibu === 0 && w.ayah === 0;

        if (nenekMaternalAktif && nenekPaternalAktif) {
            this._tambahBagianFaraidh('Nenek (2 orang)', 2, '1/6', 1 / 6);
        } else if (nenekMaternalAktif) {
            this._tambahBagianFaraidh('Nenek Dari Ibu', w.nenekDariIbu, '1/6', 1 / 6);
        } else if (nenekPaternalAktif) {
            this._tambahBagianFaraidh('Nenek Dari Ayah', w.nenekDariAyah, '1/6', 1 / 6);
        }

        // 6. KETURUNAN
        if (adaAnakLaki) {
            if (adaAnakPerempuan) {
                this._tambahBagianAshobah(`Anak Laki-laki (${w.anakLaki} orang)`, w.anakLaki, 1, 'Asabah bi nafsihi (2:1 dengan anak perempuan)');
                this._tambahBagianAshobah(`Anak Perempuan (${w.anakPerempuan} orang)`, w.anakPerempuan, 1, "Asabah ma'a ghairihi (bersama anak laki-laki)");
            } else {
                this._tambahBagianAshobah(`Anak Laki-laki (${w.anakLaki} orang)`, w.anakLaki, 1, 'Asabah bi nafsihi');
            }
        } else {
            if (adaAnakPerempuan) {
                if (w.anakPerempuan === 1) {
                    this._tambahBagianFaraidh('Anak Perempuan', 1, '1/2', 0.5);
                } else {
                    this._tambahBagianFaraidh(`Anak Perempuan (${w.anakPerempuan} orang)`, w.anakPerempuan, '2/3', 2 / 3);
                }
            }

            if (adaCucuLaki) {
                if (adaCucuPerempuan) {
                    this._tambahBagianAshobah(`Cucu Laki-laki (${w.cucuLakiDariAnakLaki} orang)`, w.cucuLakiDariAnakLaki, 1, 'Asabah bi nafsihi (2:1 dengan cucu perempuan)');
                    this._tambahBagianAshobah(`Cucu Perempuan (${w.cucuPerempuanDariAnakLaki} orang)`, w.cucuPerempuanDariAnakLaki, 1, "Asabah ma'a ghairihi");
                } else {
                    this._tambahBagianAshobah(`Cucu Laki-laki (${w.cucuLakiDariAnakLaki} orang)`, w.cucuLakiDariAnakLaki, 1, 'Asabah bi nafsihi');
                }
            } else if (adaCucuPerempuan) {
                if (!adaAnakPerempuan) {
                    if (w.cucuPerempuanDariAnakLaki === 1) {
                        this._tambahBagianFaraidh('Cucu Perempuan (Anak dari Anak Laki)', 1, '1/2', 0.5);
                    } else {
                        this._tambahBagianFaraidh(`Cucu Perempuan (${w.cucuPerempuanDariAnakLaki} orang)`, w.cucuPerempuanDariAnakLaki, '2/3', 2 / 3);
                    }
                } else if (w.anakPerempuan === 1) {
                    // 1 anak perempuan → cucu perempuan dapat 1/6 (takmilatun-thulutsain)
                    this._tambahBagianFaraidh(`Cucu Perempuan (${w.cucuPerempuanDariAnakLaki} orang)`, w.cucuPerempuanDariAnakLaki, '1/6', 1 / 6);
                }
                // 2+ anak perempuan → cucu perempuan terblokir
            }
        }

        // 7. AYAH
        if (w.ayah > 0) {
            if (adaKeturunanLaki) {
                this._tambahBagianFaraidh('Ayah', 1, '1/6', 1 / 6);
            } else if (adaKeturunanPerempuan) {
                this._tambahBagianFaraidh('Ayah', 1, '1/6', 1 / 6);
                this._tambahBagianAshobah('Ayah', 1, 1, 'Asabah bi nafsihi (sisa setelah faraidh)');
            } else {
                this._tambahBagianAshobah('Ayah', 1, 1, 'Asabah bi nafsihi');
            }
        }

        // 8. KAKEK & SAUDARA (Mazhab Syafi'i)
        if (w.kakekDariAyah > 0 && w.ayah === 0) {
            this._prosesKakekDanSaudara(adaKeturunanLaki, adaKeturunanPerempuan);
        } else if (w.ayah === 0) {
            this._prosesSaudaraTanpaKakek(adaKeturunanLaki, adaKeturunanPerempuan);
        }

        // 9. SAUDARA SE-IBU (diblokir oleh keturunan, ayah, ATAU kakek)
        const totalSaudaraSeIbu = w.saudaraLakiSeIbu + w.saudaraPerempuanSeIbu;
        if (totalSaudaraSeIbu > 0 && !adaKeturunan && w.ayah === 0 && w.kakekDariAyah === 0) {
            if (totalSaudaraSeIbu === 1) {
                this._tambahBagianFaraidh('Saudara Se-Ibu', 1, '1/6', 1 / 6);
            } else {
                this._tambahBagianFaraidh(`Saudara Se-Ibu (${totalSaudaraSeIbu} orang)`, totalSaudaraSeIbu, '1/3', 1 / 3);
            }
        }

        // 10. ASABAH JAUH
        this._prosesAshobahJauh();
    }

    // ==========================================================
    // PROSES KAKEK & SAUDARA (SYAFI'I)
    // ==========================================================

    private _prosesKakekDanSaudara(adaKeturunanLaki: boolean, adaKeturunanPerempuan: boolean): void {
        const w = this.ahliWaris;

        const adaSaudaraLakiKandung = w.saudaraLakiKandung > 0;
        const adaSaudaraPerempuanKandung = w.saudaraPerempuanKandung > 0;
        const adaSaudaraKandung = adaSaudaraLakiKandung || adaSaudaraPerempuanKandung;

        const adaSaudaraLakiSeAyah = w.saudaraLakiSeAyah > 0;
        const adaSaudaraPerempuanSeAyah = w.saudaraPerempuanSeAyah > 0;
        const adaSaudaraSeAyah = adaSaudaraLakiSeAyah || adaSaudaraPerempuanSeAyah;

        const saudaraKandungTerblokir = adaKeturunanLaki;
        const saudaraSeAyahTerblokir = adaKeturunanLaki || adaSaudaraLakiKandung ||
            (w.saudaraPerempuanKandung >= 2 && !adaKeturunanPerempuan);

        let activeSiblingType: 'kandung' | 'seayah' | 'none' = 'none';
        let numBrothers = 0;
        let numSisters = 0;

        if (adaSaudaraKandung && !saudaraKandungTerblokir) {
            activeSiblingType = 'kandung';
            numBrothers = w.saudaraLakiKandung;
            numSisters = w.saudaraPerempuanKandung;
        } else if (adaSaudaraSeAyah && !saudaraSeAyahTerblokir) {
            activeSiblingType = 'seayah';
            numBrothers = w.saudaraLakiSeAyah;
            numSisters = w.saudaraPerempuanSeAyah;
        }

        if (activeSiblingType === 'none') {
            // Kakek solo
            if (adaKeturunanLaki) {
                this._tambahBagianFaraidh('Kakek (Ayah dari Ayah)', 1, '1/6', 1 / 6);
            } else if (adaKeturunanPerempuan) {
                this._tambahBagianFaraidh('Kakek (Ayah dari Ayah)', 1, '1/6', 1 / 6);
                this._tambahBagianAshobah('Kakek (Ayah dari Ayah)', 1, 1, 'Asabah bi nafsihi (sisa setelah faraidh)');
            } else {
                this._tambahBagianAshobah('Kakek (Ayah dari Ayah)', 1, 1, 'Asabah bi nafsihi');
            }
            return;
        }

        // Muqasamah Syafi'i: pilih opsi terbaik
        const totalFurudhLain = this.bagianFaraidh.reduce((s, h) => s + h.pecahan, 0);
        const sisa = Math.max(0, 1 - totalFurudhLain);

        if (totalFurudhLain === 0) {
            const totalUnit = 2 + 2 * numBrothers + numSisters;
            const shareMuqasamah = 2 / totalUnit;
            if (shareMuqasamah >= 1 / 3) {
                this._tambahBagianAshobah('Kakek (Ayah dari Ayah)', 1, 1, "Asabah ma'al ikhwah (Muqasamah - Syafi'i)");
                this._tambahSaudaraKeAshobah(activeSiblingType, numBrothers, numSisters);
            } else {
                this._tambahBagianFaraidh('Kakek (Ayah dari Ayah)', 1, '1/3', 1 / 3);
                this._tambahSaudaraKeAshobah(activeSiblingType, numBrothers, numSisters);
            }
        } else {
            const opt1 = 1 / 6;
            const opt2 = sisa / 3;
            const totalUnit = 2 + 2 * numBrothers + numSisters;
            const opt3 = sisa * (2 / totalUnit);
            const maxOpt = Math.max(opt1, opt2, opt3);

            if (maxOpt <= opt1 + 0.0001) {
                this._tambahBagianFaraidh('Kakek (Ayah dari Ayah)', 1, '1/6', 1 / 6);
                if (sisa - opt1 > 0) {
                    this._tambahSaudaraKeAshobah(activeSiblingType, numBrothers, numSisters);
                }
            } else if (opt2 >= opt3 - 0.0001) {
                this._tambahBagianFaraidh('Kakek (Ayah dari Ayah)', 1, '1/3 dari sisa', opt2);
                if (sisa - opt2 > 0) {
                    this._tambahSaudaraKeAshobah(activeSiblingType, numBrothers, numSisters);
                }
            } else {
                this._tambahBagianAshobah('Kakek (Ayah dari Ayah)', 1, 1, "Asabah ma'al ikhwah (Muqasamah - Syafi'i)");
                this._tambahSaudaraKeAshobah(activeSiblingType, numBrothers, numSisters);
            }
        }
    }

    private _tambahSaudaraKeAshobah(type: 'kandung' | 'seayah', numBrothers: number, numSisters: number): void {
        const prefix = type === 'kandung' ? 'Kandung' : 'Se-Ayah';
        if (numBrothers > 0) {
            this._tambahBagianAshobah(`Saudara Laki-laki ${prefix} (${numBrothers} orang)`, numBrothers, 1, 'Asabah bi nafsihi');
        }
        if (numSisters > 0) {
            const deskripsi = numBrothers > 0 ? "Asabah ma'a ghairihi" : "Asabah ma'al jadd";
            this._tambahBagianAshobah(`Saudara Perempuan ${prefix} (${numSisters} orang)`, numSisters, 1, deskripsi);
        }
    }

    private _prosesSaudaraTanpaKakek(adaKeturunanLaki: boolean, adaKeturunanPerempuan: boolean): void {
        const w = this.ahliWaris;

        const adaSaudaraLakiKandung = w.saudaraLakiKandung > 0;
        const adaSaudaraPerempuanKandung = w.saudaraPerempuanKandung > 0;
        const adaSaudaraKandung = adaSaudaraLakiKandung || adaSaudaraPerempuanKandung;

        const adaSaudaraLakiSeAyah = w.saudaraLakiSeAyah > 0;
        const adaSaudaraPerempuanSeAyah = w.saudaraPerempuanSeAyah > 0;
        const adaSaudaraSeAyah = adaSaudaraLakiSeAyah || adaSaudaraPerempuanSeAyah;

        if (adaSaudaraKandung && !adaKeturunanLaki) {
            if (adaSaudaraLakiKandung) {
                // Saudara laki kandung → asabah; saudara perempuan ikut; se-ayah terblokir
                this._tambahBagianAshobah(`Saudara Laki-laki Kandung (${w.saudaraLakiKandung} orang)`, w.saudaraLakiKandung, 1, 'Asabah bi nafsihi');
                if (adaSaudaraPerempuanKandung) {
                    this._tambahBagianAshobah(`Saudara Perempuan Kandung (${w.saudaraPerempuanKandung} orang)`, w.saudaraPerempuanKandung, 1, "Asabah ma'a ghairihi");
                }
            } else {
                // Hanya saudari kandung
                if (adaKeturunanPerempuan) {
                    this._tambahBagianAshobah(`Saudara Perempuan Kandung (${w.saudaraPerempuanKandung} orang)`, w.saudaraPerempuanKandung, 1, "Asabah ma'al ghair");
                } else {
                    if (w.saudaraPerempuanKandung === 1) {
                        this._tambahBagianFaraidh('Saudara Perempuan Kandung', 1, '1/2', 0.5);
                    } else {
                        this._tambahBagianFaraidh(`Saudara Perempuan Kandung (${w.saudaraPerempuanKandung} orang)`, w.saudaraPerempuanKandung, '2/3', 2 / 3);
                    }

                    // Periksa takmilah saudari se-ayah
                    if (adaSaudaraSeAyah && w.saudaraPerempuanKandung === 1) {
                        if (!adaSaudaraLakiSeAyah) {
                            // Hanya saudari se-ayah → takmilah 1/6
                            const label = w.saudaraPerempuanSeAyah === 1
                                ? 'Saudara Perempuan Se-Ayah'
                                : `Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`;
                            this._tambahBagianFaraidh(label, w.saudaraPerempuanSeAyah, '1/6', 1 / 6);
                        } else {
                            // Ada saudara laki se-ayah → asabah mengambil sisa
                            this._tambahBagianAshobah(`Saudara Laki-laki Se-Ayah (${w.saudaraLakiSeAyah} orang)`, w.saudaraLakiSeAyah, 2, 'Asabah bi nafsihi');
                            if (adaSaudaraPerempuanSeAyah) {
                                this._tambahBagianAshobah(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, 2, "Asabah ma'a ghairihi");
                            }
                        }
                    }
                    // 2+ saudari kandung → se-ayah terblokir
                }
            }
        } else if (adaSaudaraSeAyah && !adaKeturunanLaki && !adaSaudaraLakiKandung) {
            const diblokir2SaudariKandung = w.saudaraPerempuanKandung >= 2 && !adaKeturunanPerempuan;
            if (!diblokir2SaudariKandung) {
                if (adaSaudaraLakiSeAyah) {
                    this._tambahBagianAshobah(`Saudara Laki-laki Se-Ayah (${w.saudaraLakiSeAyah} orang)`, w.saudaraLakiSeAyah, 1, 'Asabah bi nafsihi');
                    if (adaSaudaraPerempuanSeAyah) {
                        this._tambahBagianAshobah(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, 1, "Asabah ma'a ghairihi");
                    }
                } else {
                    if (adaKeturunanPerempuan) {
                        this._tambahBagianAshobah(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, 1, "Asabah ma'al ghair");
                    } else {
                        if (w.saudaraPerempuanSeAyah === 1) {
                            this._tambahBagianFaraidh('Saudara Perempuan Se-Ayah', 1, '1/2', 0.5);
                        } else {
                            this._tambahBagianFaraidh(`Saudara Perempuan Se-Ayah (${w.saudaraPerempuanSeAyah} orang)`, w.saudaraPerempuanSeAyah, '2/3', 2 / 3);
                        }
                    }
                }
            }
        }
    }

    private _prosesAshobahJauh(): void {
        const adaAshobahTinggi = this.bagianAshobah.some(h => h.prioritas <= 2);
        if (adaAshobahTinggi) return;

        const w = this.ahliWaris;

        if (w.anakLakiSaudaraKandung > 0) {
            this._tambahBagianAshobah(`Anak Laki Saudara Kandung (${w.anakLakiSaudaraKandung} orang)`, w.anakLakiSaudaraKandung, 3, 'Asabah bi nafsihi');
        } else if (w.anakLakiSaudaraSeAyah > 0) {
            this._tambahBagianAshobah(`Anak Laki Saudara Se-Ayah (${w.anakLakiSaudaraSeAyah} orang)`, w.anakLakiSaudaraSeAyah, 4, 'Asabah bi nafsihi');
        } else if (w.pamanKandungAyah > 0) {
            this._tambahBagianAshobah(`Paman Kandung Ayah (${w.pamanKandungAyah} orang)`, w.pamanKandungAyah, 5, 'Asabah bi nafsihi');
        } else if (w.pamanSeAyah > 0) {
            this._tambahBagianAshobah(`Paman Se-Ayah (${w.pamanSeAyah} orang)`, w.pamanSeAyah, 6, 'Asabah bi nafsihi');
        } else if (w.anakLakiPamanKandung > 0) {
            this._tambahBagianAshobah(`Anak Laki Paman Kandung (${w.anakLakiPamanKandung} orang)`, w.anakLakiPamanKandung, 7, 'Asabah bi nafsihi');
        } else if (w.anakLakiPamanSeAyah > 0) {
            this._tambahBagianAshobah(`Anak Laki Paman Se-Ayah (${w.anakLakiPamanSeAyah} orang)`, w.anakLakiPamanSeAyah, 8, 'Asabah bi nafsihi');
        }
    }

    // ==========================================================
    // AUL & RADD
    // ==========================================================

    private _tanganiKasusKhusus(): void {
        const total = this.bagianFaraidh.reduce((s, h) => s + h.pecahan, 0);
        if (total > 1 + 0.0001) {
            this._tanganiAul(total);
        } else if (total < 1 - 0.0001 && this.bagianAshobah.length === 0) {
            this._tanganiRadd(1 - total);
        }
    }

    private _tanganiAul(totalBagian: number): void {
        this.kasusKhusus = 'aul';
        this.nilaiAul = totalBagian;
        for (const h of this.bagianFaraidh) {
            h.pecahanDisesuaikan = h.pecahan / totalBagian;
            h.jumlah = Math.round(this.hartaBersih * h.pecahanDisesuaikan);
            h.catatan = `Disesuaikan karena Aul (${this._formatPecahan(totalBagian)})`;
        }
        this.bagianAshobah = [];
    }

    private _tanganiRadd(pecahanTersisa: number): void {
        this.kasusKhusus = 'radd';
        this.nilaiRadd = pecahanTersisa;

        const berhakRadd = this.bagianFaraidh.filter(
            h => !h.nama.includes('Suami') && !h.nama.includes('Istri')
        );

        if (berhakRadd.length > 0) {
            const totalBerhak = berhakRadd.reduce((s, h) => s + h.pecahan, 0);
            const jumlahTersisa = Math.round(this.hartaBersih * pecahanTersisa);
            for (const h of berhakRadd) {
                h.jumlah += Math.round((jumlahTersisa * h.pecahan) / totalBerhak);
                h.catatan = `Termasuk Radd (${this._formatPecahan(pecahanTersisa)})`;
            }
        }
    }

    // ==========================================================
    // HELPER: TAMBAH BAGIAN
    // ==========================================================

    private _tambahBagianFaraidh(nama: string, jumlah: number, stringPecahan: string, pecahan: number): void {
        this.bagianFaraidh.push({
            nama,
            jumlah: Math.round(this.hartaBersih * pecahan),
            jumlahOrang: jumlah,
            stringPecahan,
            pecahan,
            jenis: 'Ashabul Furudh (أصحاب الفروض)',
        });
    }

    private _tambahBagianAshobah(nama: string, jumlah: number, prioritas: number, deskripsi: string): void {
        this.bagianAshobah.push({
            nama,
            jumlahOrang: jumlah,
            prioritas,
            deskripsi,
            jenis: 'Asabah (العصبة)',
        });
    }

    // ==========================================================
    // HELPER: DISTRIBUSI ASABAH
    // ==========================================================

    private _hitungJumlahAshobah(): void {
        if (this.bagianAshobah.length === 0) return;

        const totalFaraidh = this.bagianFaraidh.reduce((s, h) => s + h.jumlah, 0);
        const hartaTersisa = this.hartaBersih - totalFaraidh;
        if (hartaTersisa <= 0) return;

        const terurut = [...this.bagianAshobah].sort((a, b) => a.prioritas - b.prioritas);
        const prioritasTertinggi = terurut[0].prioritas;
        const grupTertinggi = terurut.filter(h => h.prioritas === prioritasTertinggi);

        if (grupTertinggi.length === 1) {
            grupTertinggi[0].jumlah = hartaTersisa;
        } else {
            this._distribusikanDiantaraAshobah(grupTertinggi, hartaTersisa);
        }
        this.bagianAshobah = grupTertinggi;
    }

    private _distribusikanDiantaraAshobah(ahliWaris: BagianAshobah[], jumlah: number): void {
        let totalUnit = 0;
        for (const waris of ahliWaris) {
            const unitPerOrang =
                waris.nama.toLowerCase().includes('laki') ||
                waris.nama.toLowerCase().includes('ayah') ||
                waris.nama.toLowerCase().includes('paman') ||
                waris.nama.toLowerCase().includes('kakek') ? 2 : 1;
            totalUnit += unitPerOrang * waris.jumlahOrang;
            waris._unitPerOrang = unitPerOrang;
        }
        for (const waris of ahliWaris) {
            waris.jumlah = Math.round((jumlah * (waris._unitPerOrang ?? 1) * waris.jumlahOrang) / totalUnit);
        }
    }

    // ==========================================================
    // FORMAT & HASIL
    // ==========================================================

    private _formatPecahan(desimal: number): string {
        const peta: Record<string, string> = {
            '0.5': '1/2', '0.25': '1/4', '0.125': '1/8',
            '0.333333': '1/3', '0.166667': '1/6', '0.666667': '2/3', '0.75': '3/4',
        };
        const dibulatkan = Math.round(desimal * 1000000) / 1000000;
        for (const [k, v] of Object.entries(peta)) {
            if (Math.abs(dibulatkan - parseFloat(k)) < 0.001) return v;
        }
        return desimal.toFixed(4);
    }

    private _formatMataUang(jumlah: number): string {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency', currency: 'IDR',
            minimumFractionDigits: 0, maximumFractionDigits: 0,
        }).format(jumlah);
    }

    private _dapatkanHasil(): HasilPerhitungan {
        this._hitungJumlahAshobah();

        // Gabungkan asabah yang namanya sama dengan faraidh (Ayah / Kakek 1/6 + sisa)
        this.bagianAshobah = this.bagianAshobah.filter(ash => {
            const faraidhEntry = this.bagianFaraidh.find(f => f.nama === ash.nama);
            if (faraidhEntry) {
                faraidhEntry.jumlah += ash.jumlah ?? 0;
                faraidhEntry.catatan = (faraidhEntry.catatan ? faraidhEntry.catatan + ' + ' : '') + 'Termasuk sisa asabah';
                return false;
            }
            return true;
        });

        const totalFaraidh = this.bagianFaraidh.reduce((s, h) => s + h.jumlah, 0);
        const totalAshobah = this.bagianAshobah.reduce((s, h) => s + (h.jumlah ?? 0), 0);
        const totalTerdistribusi = totalFaraidh + totalAshobah;
        const tersisa = this.hartaBersih - totalTerdistribusi;

        const faraidhEnhanced = this.bagianFaraidh.map(h => {
            const jumlahPerOrang = h.jumlah / (h.jumlahOrang || 1);
            return {
                ...h,
                jumlahTerformat: this._formatMataUang(h.jumlah),
                jumlahPerOrang,
                jumlahPerOrangTerformat: this._formatMataUang(jumlahPerOrang)
            };
        });

        const asabahEnhanced = this.bagianAshobah.map(h => {
            const jumlahAsabah = h.jumlah ?? 0;
            const jumlahPerOrang = jumlahAsabah / (h.jumlahOrang || 1);
            return {
                ...h,
                jumlahTerformat: this._formatMataUang(jumlahAsabah),
                jumlahPerOrang,
                jumlahPerOrangTerformat: this._formatMataUang(jumlahPerOrang)
            };
        });

        const penerima: PenerimaWarisan[] = [
            ...faraidhEnhanced.map(f => ({
                nama: f.nama,
                jenis: 'Ashabul Furudh (أصحاب الفروض)' as const,
                jumlahOrang: f.jumlahOrang,
                totalBagian: f.jumlah,
                totalBagianTerformat: f.jumlahTerformat,
                bagianPerOrang: f.jumlahPerOrang,
                bagianPerOrangTerformat: f.jumlahPerOrangTerformat,
                stringPecahan: f.stringPecahan,
                keterangan: f.catatan
            })),
            ...asabahEnhanced.map(a => ({
                nama: a.nama,
                jenis: 'Asabah (العصبة)' as const,
                jumlahOrang: a.jumlahOrang,
                totalBagian: a.jumlah ?? 0,
                totalBagianTerformat: a.jumlahTerformat,
                bagianPerOrang: a.jumlahPerOrang,
                bagianPerOrangTerformat: a.jumlahPerOrangTerformat,
                keterangan: a.deskripsi
            }))
        ].sort((a, b) => b.totalBagian - a.totalBagian); // Urutkan dari bagian terbesar

        return {
            harta: {
                totalHarta: this.totalHarta,
                hutang: this.hutang,
                biayaPemakaman: this.biayaPemakaman,
                wasiat: this.wasiat,
                hartaBersih: this.hartaBersih,
            },
            ahliWaris: { ...this.ahliWaris },
            distribusi: {
                penerima,
                kasusKhusus: this.kasusKhusus,
                nilaiAul: this.nilaiAul,
                nilaiRadd: this.nilaiRadd,
            },
            ringkasan: {
                totalFaraidh,
                totalAshobah,
                totalTerdistribusi,
                tersisa,
                totalAhliWaris: this.bagianFaraidh.length + this.bagianAshobah.length,
                totalFaraidhTerformat: this._formatMataUang(totalFaraidh),
                totalAshobahTerformat: this._formatMataUang(totalAshobah),
                totalTerdistribusiTerformat: this._formatMataUang(totalTerdistribusi),
                tersisaTerformat: this._formatMataUang(tersisa),
            },
        };
    }
}