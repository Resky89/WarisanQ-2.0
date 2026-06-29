# Plan: API Laporan PDF Faraidh

## Overview
Menambahkan API endpoint `POST /api/laporan-pdf` yang menerima `HasilPerhitungan` (JSON) dan mengembalikan file PDF laporan pembagian waris yang langsung bisa diunduh.

## Stack
- **Library**: `@react-pdf/renderer` (server-side, jalan di Node.js/Next.js API route)
- **Route**: `app/api/laporan-pdf/route.ts`
- **Template PDF**: `app/api/laporan-pdf/LaporanPdf.tsx` (React component untuk layout PDF)

## Langkah Implementasi

### 1. Install dependency
```bash
npm install @react-pdf/renderer
npm install -D @types/react-pdf
```

### 2. Buat template PDF
`app/api/laporan-pdf/LaporanPdf.tsx`
- Header: Nama "WarisanQ", tanggal, badge kasus khusus (aul/radd)
- Ringkasan harta: total harta, hutang, wasiat, hartaBersih
- Tabel pembagian ahli waris: nama, jenis, stringPecahan, jumlahOrang, totalBagian, bagianPerOrang
- Catatan kaki: Mazhab Syafi'i, disclaimer

### 3. Buat API route
`app/api/laporan-pdf/route.ts`
- `POST` handler yang:
  - Menerima body `HasilPerhitungan`
  - Memanggil `renderToBuffer()` dari @react-pdf/renderer
  - Mengembalikan `Response` dengan header `Content-Type: application/pdf` dan `Content-Disposition: attachment`

### 4. Tambahkan tombol Download di halaman hasil
`app/kalkulator-waris/hasil/page.tsx`
- Tambahkan fungsi `handleDownloadPdf()` yang:
  - Ambil data dari `result` state
  - POST ke `/api/laporan-pdf`
  - Buat Blob dan trigger download

## Verifikasi
- Test API via browser / curl
- Test download PDF di halaman hasil
- Pastikan semua 145 test masih hijau
