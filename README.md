# WarisanQ — Kalkulator Faraidh

WarisanQ adalah sebuah Kalkulator Faraidh (Hukum Waris Islam) yang dibangun menggunakan **Next.js 14+ (App Router)** dan **TypeScript**. Aplikasi ini dirancang secara khusus untuk menangani kompleksitas perhitungan warisan berdasarkan pandangan **Mazhab Syafi'i (Zaid bin Tsabit)**.

## 🚀 Instalasi & Menjalankan (Local Development)

1. **Clone repository ini** (atau *download* kode sumbernya).
2. **Instal dependensi** menggunakan Node.js (versi 20 atau 24 direkomendasikan):
   ```bash
   npm install
   ```
3. **Jalankan *Development Server*:**
   ```bash
   npm run dev
   ```
4. Buka di browser:
   - **Aplikasi**: `http://localhost:3000`
   - **Dokumentasi API (Swagger)**: `http://localhost:3000/api-docs`

## 📚 Endpoint API Utama

### `POST /api/faraidh`

Endpoint ini menerima *payload* JSON yang berisi informasi `harta` dan `ahliWaris`, lalu mengembalikan hasil perhitungan distribusi harta.

#### Contoh Request Body
```json
{
  "harta": {
    "totalHarta": 60000000,
    "hutang": 0,
    "biayaPemakaman": 0,
    "wasiat": 0
  },
  "ahliWaris": {
    "ibu": 1,
    "anakLaki": 1,
    "anakPerempuan": 1
  }
}
```

*Catatan: Anda tidak perlu mengirim semua parameter ahli waris. Cukup kirimkan ahli waris yang ada (nilainya > 0).*

#### Contoh Response
```json
{
  "success": true,
  "data": {
    "harta": { ... },
    "ahliWaris": { ... },
    "distribusi": {
      "penerima": [
        {
          "nama": "Anak Laki-laki (1 orang)",
          "jenis": "asabah",
          "jumlahOrang": 1,
          "totalBagian": 33333333,
          "totalBagianTerformat": "Rp 33.333.333",
          "bagianPerOrang": 33333333,
          "bagianPerOrangTerformat": "Rp 33.333.333",
          "keterangan": "Asabah bi nafsihi (2:1 dengan anak perempuan)"
        },
        {
          "nama": "Anak Perempuan (1 orang)",
          "jenis": "asabah",
          ...
        },
        {
          "nama": "Ibu",
          "jenis": "faraidh",
          "jumlahOrang": 1,
          "totalBagian": 10000000,
          "totalBagianTerformat": "Rp 10.000.000",
          ...
          "stringPecahan": "1/6"
        }
      ],
      "kasusKhusus": null,
      "nilaiAul": 0,
      "nilaiRadd": 0
    },
    "ringkasan": {
      "totalFaraidh": 10000000,
      "totalAshobah": 50000000,
      "totalTerdistribusi": 60000000,
      "tersisa": 0,
      "totalAhliWaris": 3,
      ...
    }
  }
}
```

## 🧪 Pengujian (Testing)

Proyek ini dilengkapi dengan *script* pengujian (18 Test Cases) untuk memastikan algoritma Faraidh berjalan sesuai Fiqih.
Untuk menjalankan pengujian tanpa harus menyalakan server, gunakan *tsx*:

```bash
npx tsx app/lib/test_faraidh.ts
```

## 🛠️ Stack Teknologi

- Framework: **Next.js (App Router)**
- Bahasa: **TypeScript**
- Dokumentasi: **swagger-ui-react**, **next-swagger-doc**
