import { NextRequest, NextResponse } from 'next/server';
import { KalkulatorFaraidh, HartaData, AhliWarisData } from '../../lib/KalkulatorFaraidh';
import { checkRateLimit, isTestBypass } from '../../lib/rateLimit';

/**
 * Data payload untuk request kalkulator faraidh.
 * 
 * @typedef {Object} RequestBody
 * @property {HartaData} [harta] - Data harta peninggalan
 * @property {AhliWarisData} [ahliWaris] - Data jumlah ahli waris
 */
interface RequestBody {
    harta?: HartaData;
    ahliWaris?: AhliWarisData;
}

/**
 * @swagger
 * /api/faraidh:
 *   post:
 *     tags:
 *       - Faraidh
 *     summary: Hitung pembagian warisan Islam (Faraidh)
 *     description: |
 *       Menghitung pembagian harta warisan berdasarkan hukum Islam Mazhab Syafi'i.
 *       Mendukung perhitungan Aul, Radd, Umariyatain, Akdariyah, dan Muqasamah Kakek–Saudara.
 *
 *       **Catatan:** Kakek hanya diperhitungkan bila ayah sudah meninggal (tidak ada dalam daftar ahli waris).
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               harta:
 *                 type: object
 *                 description: Data harta peninggalan
 *                 properties:
 *                   totalHarta:
 *                     type: number
 *                     description: Total nilai harta sebelum pengurangan (Rupiah)
 *                     example: 120000000
 *                   hutang:
 *                     type: number
 *                     description: Total hutang almarhum yang wajib dilunasi
 *                     example: 0
 *                   biayaPemakaman:
 *                     type: number
 *                     description: Biaya pemakaman yang ditanggung dari harta
 *                     example: 0
 *                   wasiat:
 *                     type: number
 *                     description: Nilai wasiat (maks 1/3 dari sisa setelah hutang & pemakaman)
 *                     example: 0
 *               ahliWaris:
 *                 type: object
 *                 description: Jumlah masing-masing ahli waris (isi 0 atau tidak diisi jika tidak ada)
 *                 properties:
 *                   suami:
 *                     type: integer
 *                     example: 1
 *                   istri:
 *                     type: integer
 *                     example: 0
 *                   anakLaki:
 *                     type: integer
 *                     example: 0
 *                   anakPerempuan:
 *                     type: integer
 *                     example: 0
 *                   cucuLakiDariAnakLaki:
 *                     type: integer
 *                     example: 0
 *                   cucuPerempuanDariAnakLaki:
 *                     type: integer
 *                     example: 0
 *                   ayah:
 *                     type: integer
 *                     example: 1
 *                   ibu:
 *                     type: integer
 *                     example: 1
 *                   kakekDariAyah:
 *                     type: integer
 *                     description: Kakek dari pihak ayah (hanya diperhitungkan bila ayah sudah wafat)
 *                     example: 0
 *                   nenekDariIbu:
 *                     type: integer
 *                     example: 0
 *                   nenekDariAyah:
 *                     type: integer
 *                     example: 0
 *                   saudaraLakiKandung:
 *                     type: integer
 *                     example: 0
 *                   saudaraPerempuanKandung:
 *                     type: integer
 *                     example: 0
 *                   saudaraLakiSeAyah:
 *                     type: integer
 *                     example: 0
 *                   saudaraPerempuanSeAyah:
 *                     type: integer
 *                     example: 0
 *                   saudaraLakiSeIbu:
 *                     type: integer
 *                     example: 0
 *                   saudaraPerempuanSeIbu:
 *                     type: integer
 *                     example: 0
 *                   anakLakiSaudaraKandung:
 *                     type: integer
 *                     example: 0
 *                   anakLakiSaudaraSeAyah:
 *                     type: integer
 *                     example: 0
 *                   pamanKandungAyah:
 *                     type: integer
 *                     example: 0
 *                   pamanSeAyah:
 *                     type: integer
 *                     example: 0
 *                   anakLakiPamanKandung:
 *                     type: integer
 *                     example: 0
 *                   anakLakiPamanSeAyah:
 *                     type: integer
 *                     example: 0
 *           examples:
 *             Umariyatain:
 *               summary: "Kasus Umariyatain (Suami + Ibu + Ayah)"
 *               value:
 *                 harta:
 *                   totalHarta: 120000000
 *                   hutang: 0
 *                   biayaPemakaman: 0
 *                   wasiat: 0
 *                 ahliWaris:
 *                   suami: 1
 *                   ibu: 1
 *                   ayah: 1
 *             Aul:
 *               summary: "Kasus Aul (total bagian > 1)"
 *               value:
 *                 harta:
 *                   totalHarta: 130000000
 *                   hutang: 0
 *                   biayaPemakaman: 0
 *                   wasiat: 0
 *                 ahliWaris:
 *                   istri: 1
 *                   ibu: 1
 *                   saudaraPerempuanKandung: 2
 *             Radd:
 *               summary: "Kasus Radd (sisa dikembalikan ke ahli waris)"
 *               value:
 *                 harta:
 *                   totalHarta: 60000000
 *                   hutang: 0
 *                   biayaPemakaman: 0
 *                   wasiat: 0
 *                 ahliWaris:
 *                   ibu: 1
 *                   anakPerempuan: 1
 *             Akdariyah:
 *               summary: "Kasus Akdariyah (Suami + Ibu + Kakek + 1 Saudari Kandung)"
 *               value:
 *                 harta:
 *                   totalHarta: 270000000
 *                   hutang: 0
 *                   biayaPemakaman: 0
 *                   wasiat: 0
 *                 ahliWaris:
 *                   suami: 1
 *                   ibu: 1
 *                   kakekDariAyah: 1
 *                   saudaraPerempuanKandung: 1
 *     responses:
 *       200:
 *         description: Perhitungan berhasil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     harta:
 *                       type: object
 *                       properties:
 *                         totalHarta:
 *                           type: number
 *                         hutang:
 *                           type: number
 *                         biayaPemakaman:
 *                           type: number
 *                         wasiat:
 *                           type: number
 *                         hartaBersih:
 *                           type: number
 *                     distribusi:
 *                       type: object
 *                       properties:
 *                         penerima:
 *                           type: array
 *                           description: Daftar gabungan semua ahli waris yang mendapat bagian (baik Faraidh maupun Asabah), diurutkan dari yang mendapat bagian terbesar. Sangat direkomendasikan untuk digunakan oleh Frontend.
 *                           items:
 *                             type: object
 *                             properties:
 *                               nama:
 *                                 type: string
 *                               jenis:
 *                                 type: string
 *                                 enum: ["Ashabul Furudh (أصحاب الفروض)", "Asabah (العصبة)"]
 *                               jumlahOrang:
 *                                 type: integer
 *                               totalBagian:
 *                                 type: number
 *                               totalBagianTerformat:
 *                                 type: string
 *                               bagianPerOrang:
 *                                 type: number
 *                               bagianPerOrangTerformat:
 *                                 type: string
 *                               stringPecahan:
 *                                 type: string
 *                               keterangan:
 *                                 type: string
 *                         kasusKhusus:
 *                           type: string
 *                           nullable: true
 *                           enum: [aul, radd, null]
 *                           description: Menandai apakah terjadi kasus Aul atau Radd
 *                         nilaiAul:
 *                           type: number
 *                         nilaiRadd:
 *                           type: number
 *                     ringkasan:
 *                       type: object
 *                       properties:
 *                         totalFaraidh:
 *                           type: number
 *                         totalAshobah:
 *                           type: number
 *                         totalTerdistribusi:
 *                           type: number
 *                         tersisa:
 *                           type: number
 *                         totalAhliWaris:
 *                           type: number
 *             example:
 *               success: true
 *               data:
 *                 harta:
 *                   totalHarta: 60000000
 *                   hutang: 0
 *                   biayaPemakaman: 0
 *                   wasiat: 0
 *                   hartaBersih: 60000000
 *                 ahliWaris:
 *                   suami: 0
 *                   istri: 0
 *                   anakLaki: 1
 *                   anakPerempuan: 1
 *                   cucuLakiDariAnakLaki: 0
 *                   cucuPerempuanDariAnakLaki: 0
 *                   ayah: 0
 *                   ibu: 1
 *                   kakekDariAyah: 0
 *                   nenekDariIbu: 0
 *                   nenekDariAyah: 0
 *                   saudaraLakiKandung: 0
 *                   saudaraPerempuanKandung: 0
 *                   saudaraLakiSeAyah: 0
 *                   saudaraPerempuanSeAyah: 0
 *                   saudaraLakiSeIbu: 0
 *                   saudaraPerempuanSeIbu: 0
 *                   anakLakiSaudaraKandung: 0
 *                   anakLakiSaudaraSeAyah: 0
 *                   pamanKandungAyah: 0
 *                   pamanSeAyah: 0
 *                   anakLakiPamanKandung: 0
 *                   anakLakiPamanSeAyah: 0
 *                 distribusi:
 *                   penerima:
 *                     - nama: "Anak Laki-laki (1 orang)"
 *                       jenis: "Asabah (العصبة)"
 *                       jumlahOrang: 1
 *                       totalBagian: 33333333
 *                       totalBagianTerformat: "Rp 33.333.333"
 *                       bagianPerOrang: 33333333
 *                       bagianPerOrangTerformat: "Rp 33.333.333"
 *                       keterangan: "Asabah bi nafsihi (2:1 dengan anak perempuan)"
 *                     - nama: "Anak Perempuan (1 orang)"
 *                       jenis: "Asabah (العصبة)"
 *                       jumlahOrang: 1
 *                       totalBagian: 16666667
 *                       totalBagianTerformat: "Rp 16.666.667"
 *                       bagianPerOrang: 16666667
 *                       bagianPerOrangTerformat: "Rp 16.666.667"
 *                       keterangan: "Asabah ma'a ghairihi (bersama anak laki-laki)"
 *                     - nama: "Ibu"
 *                       jenis: "Ashabul Furudh (أصحاب الفروض)"
 *                       jumlahOrang: 1
 *                       totalBagian: 10000000
 *                       totalBagianTerformat: "Rp 10.000.000"
 *                       bagianPerOrang: 10000000
 *                       bagianPerOrangTerformat: "Rp 10.000.000"
 *                       stringPecahan: "1/6"
 *                   kasusKhusus: null
 *                   nilaiAul: 0
 *                   nilaiRadd: 0
 *                 ringkasan:
 *                   totalFaraidh: 10000000
 *                   totalAshobah: 50000000
 *                   totalTerdistribusi: 60000000
 *                   tersisa: 0
 *                   totalAhliWaris: 3
 *                   totalFaraidhTerformat: "Rp 10.000.000"
 *                   totalAshobahTerformat: "Rp 50.000.000"
 *                   totalTerdistribusiTerformat: "Rp 60.000.000"
 *                   tersisaTerformat: "Rp 0"
 *       400:
 *         description: Input tidak valid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Total harta harus lebih besar dari 0"
 */

/**
 * Memproses permintaan POST untuk menghitung pembagian harta warisan.
 * 
 * @async
 * @param {NextRequest} req - Object request Next.js yang berisi JSON payload
 * @returns {Promise<NextResponse>} JSON response berisi hasil perhitungan atau pesan error
 * @throws {Error} Saat request body tidak valid
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';

    // Bypass rate limit untuk test environment (header khusus, tidak aktif di production)
    const bypassHeader = req.headers.get('x-test-bypass');
    if (!isTestBypass(bypassHeader) && !checkRateLimit(ip)) {
        return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 });
    }

    try {
        const body: RequestBody = await req.json();

        if (!body || typeof body !== 'object') {
            throw new Error('Request body harus berupa JSON object yang valid');
        }

        const dataHarta: HartaData =
            body.harta && typeof body.harta === 'object' ? body.harta : {};
        const dataAhliWaris: AhliWarisData =
            body.ahliWaris && typeof body.ahliWaris === 'object' ? body.ahliWaris : {};

        const kalkulator = new KalkulatorFaraidh();
        kalkulator.setHarta(dataHarta);
        kalkulator.setAhliWaris(dataAhliWaris);

        const hasil = kalkulator.hitung();

        return NextResponse.json({ success: true, data: hasil });

    } catch (err) {
        const message = err instanceof Error ? err.message : 'Terjadi kesalahan tidak diketahui';
        return NextResponse.json(
            { success: false, message },
            { status: 400 }
        );
    }
}