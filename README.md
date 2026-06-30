<p align="center">
  <img src="public/Logo-teks.svg" alt="WarisanQ Logo" width="320px" />
</p>

<p align="center">
  <strong>Kalkulator Waris Islam Sesuai Syariat (Faraidh & KHI)</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Framework-Next.js%2016-green?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Language-TypeScript-blue?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Styling-Tailwind%20CSS-38bdf8?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Licence-MIT-yellow?style=flat-square" alt="MIT License" />
</p>

---

## 📖 Tentang WarisanQ

**WarisanQ** adalah sebuah platform digital interaktif dan kalkulator waris syariah online yang dirancang untuk membantu masyarakat Muslim, akademisi, praktisi hukum, dan lembaga sosial dalam menghitung pembagian harta warisan secara adil, akurat, transparan, dan sesuai dengan ketentuan hukum Islam.

Aplikasi ini dibangun menggunakan teknologi modern **Next.js 16 (App Router)** dan **TypeScript**, serta dilengkapi dengan diagram silsilah keluarga interaktif menggunakan **React Flow** untuk memvisualisasikan hubungan kekerabatan dan porsi pembagian waris secara langsung.

---

## ✨ Fitur Utama

- 📐 **Kalkulator Waris Syariah Interaktif**: Input aset kotor, biaya pengurusan jenazah, pelunasan utang, dan wasiat untuk mendapatkan harta bersih siap bagi (*tirkah*).
- 🌿 **Dua Rujukan Hukum**:
  - **Fiqh Mazhab Syafi'i**: Mengikuti hukum faraidh klasik mazhab Syafi'i untuk ahli waris tetap (*Dzawil Furud*) dan penerima sisa (*Ashabah*).
  - **Kompilasi Hukum Islam (KHI)**: Mengakomodasi hukum perdata Islam Indonesia (Inpres No. 1 Tahun 1991), termasuk pranata *Ahli Waris Pengganti* (Pasal 185) dan *Wasiat Wajibah*.
- 📊 **Visualisasi Silsilah Interaktif**: Menggunakan *React Flow* untuk menggambar bagan silsilah keluarga ahli waris beserta persentase dan nilai nominal rupiah bagian mereka secara real-time.
- ⚖️ **Penyelesaian Kasus Fiqh Khusus**: Otomatis mendeteksi dan menyelesaikan kasus ketidakseimbangan harta seperti *Aul* (harta kurang) dan *Radd* (harta sisa), serta kasus klasik seperti *Gharrawain*, *Musyarakah*, dan *Akdariah*.
- 📄 **Unduh Laporan PDF**: Pengguna dapat mengunduh ringkasan hasil perhitungan lengkap dalam berkas PDF yang dirancang rapi dan profesional untuk arsip keluarga.
- 🔌 **Dokumentasi API Terintegrasi**: Menyediakan Swagger UI (`/api-docs`) untuk integrasi API bagi developer pihak ketiga.

---

## 🚀 Panduan Memulai (Local Development)

### Prasyarat
Pastikan Anda sudah menginstal **Node.js** (versi 20 atau 24 direkomendasikan).

### Langkah Instalasi
1. Clone repositori ini atau unduh kode sumbernya:
   ```bash
   git clone https://github.com/Resky89/WarisanQ-2.0.git
   cd WarisanQ-2.0
   ```
2. Instal semua dependensi proyek:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses alamat berikut:
   - **Aplikasi Web**: `http://localhost:3000`
   - **Dokumentasi API Swagger**: `http://localhost:3000/api-docs`

---

## 🛠️ Arsitektur Proyek

```text
├── app/                  # Rute Next.js App Router (Layout, Halaman, API)
│   ├── api/              # Endpoint API (kalkulasi faraidh, kontak, pdf)
│   ├── kalkulator-waris/ # Modul kalkulator waris utama & hasil bagan
│   ├── privacy-policy/   # Dokumen kebijakan privasi (Bahasa Indonesia)
│   └── terms-of-service/ # Dokumen ketentuan layanan (Bahasa Indonesia)
├── components/           # Komponen UI Reusable (Diagram React Flow, Layout)
│   ├── diagram/          # Custom Node, Edge, dan Canvas React Flow
│   └── ui/               # Elemen UI (Accordion, Tabs, Buttons)
├── lib/                  # Utilitas logic perhitungan dan transformasi diagram
├── public/               # Aset statis (Logo, SVG, Dokumen)
└── tests/                # Unit test untuk validasi algoritma faraidh
```

---

## 🧪 Pengujian Algoritma Faraidh (Testing)

Proyek ini dilengkapi dengan unit test otomatis (lebih dari 18 kasus uji) untuk menjamin akurasi perhitungan faraidh sesuai kaidah syariat.

Untuk menjalankan pengujian algoritma:
```bash
npm run test
```

---

## 🔌 Endpoint API Utama: `POST /api/faraidh`

Endpoint ini menerima data aset serta susunan ahli waris, lalu mengembalikan hasil perhitungan lengkap beserta rincian penerima dan jenis bagiannya.

### Contoh Request Body
```json
{
  "harta": {
    "totalHarta": 120000000,
    "hutang": 10000000,
    "biayaPemakaman": 5000000,
    "wasiat": 5000000
  },
  "ahliWaris": {
    "istri": 1,
    "anakLaki": 1,
    "anakPerempuan": 2,
    "ibu": 1
  }
}
```

### Contoh Response Body (Ringkas)
```json
{
  "success": true,
  "data": {
    "distribusi": {
      "penerima": [
        {
          "nama": "Istri",
          "jenis": "faraidh",
          "totalBagianTerformat": "Rp 12.500.000",
          "bagianPerOrangTerformat": "Rp 12.500.000",
          "stringPecahan": "1/8"
        },
        {
          "nama": "Ibu",
          "jenis": "faraidh",
          "totalBagianTerformat": "Rp 16.666.667",
          "bagianPerOrangTerformat": "Rp 16.666.667",
          "stringPecahan": "1/6"
        },
        {
          "nama": "Anak Laki-laki (1 orang)",
          "jenis": "asabah",
          "totalBagianTerformat": "Rp 35.416.667",
          "bagianPerOrangTerformat": "Rp 35.416.667",
          "keterangan": "Asabah bi ghairihi (rasio 2:1 dengan anak perempuan)"
        },
        {
          "nama": "Anak Perempuan (2 orang)",
          "jenis": "asabah",
          "totalBagianTerformat": "Rp 35.416.667",
          "bagianPerOrangTerformat": "Rp 17.708.333"
        }
      ]
    }
  }
}
```

---

## 📜 Lisensi

Aplikasi ini didistribusikan di bawah lisensi **MIT**.

```text
MIT License

Copyright (c) 2026 Muhammad Resky Prabowo Sutejo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
