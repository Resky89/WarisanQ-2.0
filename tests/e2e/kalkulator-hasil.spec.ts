import { test, expect } from '@playwright/test';

// ============================================================
// Mock data hasil perhitungan faraidh (Istri + Ayah + Ibu)
// ============================================================
const injectMockData = async (page: any) => {
  await page.addInitScript(() => {
    const mockResult = {
      harta: {
        totalHarta: 120000000,
        hutang: 0,
        biayaPemakaman: 0,
        wasiat: 0,
        hartaBersih: 120000000,
      },
      ahliWaris: {
        suami: 0, istri: 1, anakLaki: 0, anakPerempuan: 0,
        cucuLakiDariAnakLaki: 0, cucuPerempuanDariAnakLaki: 0,
        ayah: 1, ibu: 1, kakekDariAyah: 0, nenekDariIbu: 0,
        nenekDariAyah: 0, saudaraLakiKandung: 0, saudaraPerempuanKandung: 0,
        saudaraLakiSeAyah: 0, saudaraPerempuanSeAyah: 0, saudaraLakiSeIbu: 0,
        saudaraPerempuanSeIbu: 0, anakLakiSaudaraKandung: 0, anakLakiSaudaraSeAyah: 0,
        pamanKandungAyah: 0, pamanSeAyah: 0, anakLakiPamanKandung: 0,
        anakLakiPamanSeAyah: 0,
      },
      distribusi: {
        penerima: [
          {
            nama: 'Istri',
            jenis: 'Ashabul Furudh (أصحاب الفروض)',
            jumlahOrang: 1,
            totalBagian: 30000000,
            totalBagianTerformat: 'Rp 30.000.000',
            bagianPerOrang: 30000000,
            bagianPerOrangTerformat: 'Rp 30.000.000',
            stringPecahan: '1/4',
          },
          {
            nama: 'Ayah',
            jenis: 'Asabah (العصبة)',
            jumlahOrang: 1,
            totalBagian: 60000000,
            totalBagianTerformat: 'Rp 60.000.000',
            bagianPerOrang: 60000000,
            bagianPerOrangTerformat: 'Rp 60.000.000',
          },
          {
            nama: 'Ibu',
            jenis: 'Ashabul Furudh (أصحاب الفروض)',
            jumlahOrang: 1,
            totalBagian: 30000000,
            totalBagianTerformat: 'Rp 30.000.000',
            bagianPerOrang: 30000000,
            bagianPerOrangTerformat: 'Rp 30.000.000',
            stringPecahan: '1/4',
          },
        ],
        kasusKhusus: null,
        nilaiAul: 0,
        nilaiRadd: 0,
      },
      ringkasan: {
        totalFaraidh: 60000000,
        totalAshobah: 60000000,
        totalTerdistribusi: 120000000,
        tersisa: 0,
        totalAhliWaris: 3,
        totalFaraidhTerformat: 'Rp 60.000.000',
        totalAshobahTerformat: 'Rp 60.000.000',
        totalTerdistribusiTerformat: 'Rp 120.000.000',
        tersisaTerformat: 'Rp 0',
      },
    };
    const mockInput = { istri: 1, ayah: 1, ibu: 1 };
    sessionStorage.setItem('warisanq_result', JSON.stringify(mockResult));
    sessionStorage.setItem('warisanq_input_ahli_waris', JSON.stringify(mockInput));
  });
};

// ============================================================
// Akses langsung tanpa sessionStorage
// ============================================================
test.describe('Halaman Hasil — akses langsung (tanpa data)', () => {
  test('menampilkan pesan "Data Hasil Tidak Ditemukan" jika sessionStorage kosong', async ({ page }) => {
    // Arrange
    await page.goto('/kalkulator-waris/hasil');
    // Assert
    await expect(page.locator('h2')).toContainText('Data Hasil Tidak Ditemukan');
    await expect(page.getByRole('link', { name: /Kembali ke Kalkulator/i })).toBeVisible();
  });

  test('link "Kembali ke Kalkulator" mengarah ke /kalkulator-waris', async ({ page }) => {
    // Arrange
    await page.goto('/kalkulator-waris/hasil');
    const link = page.getByRole('link', { name: /Kembali ke Kalkulator/i });
    // Assert
    await expect(link).toHaveAttribute('href', '/kalkulator-waris');
  });
});

// ============================================================
// Halaman Hasil dengan data mock di sessionStorage
// ============================================================
test.describe('Halaman Hasil — dengan data mock', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange
    await injectMockData(page);
    await page.goto('/kalkulator-waris/hasil');
  });

  test('menampilkan heading "Hasil Pembagian Faraidh"', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.locator('h1')).toContainText('Hasil Pembagian Faraidh');
  });

  test('menampilkan rincian harta dan nilai harta bersih yang benar', async ({ page }) => {
    // Harta Siap Dibagi
    // Arrange
    // Assert
    await expect(page.getByText(/Rp 120\.000\.000/i).first()).toBeVisible();
    
    // Card Rincian Harta
    await expect(page.getByText('Total Harta', { exact: true })).toBeVisible();
    await expect(page.getByText('Hutang', { exact: true })).toBeVisible();
    await expect(page.getByText('Biaya Pemakaman', { exact: true })).toBeVisible();
    await expect(page.getByText('Wasiat', { exact: true })).toBeVisible();
  });

  test('menampilkan tabel pembagian ahli waris dengan 3 baris', async ({ page }) => {
    // Arrange
    const rows = page.locator('tbody tr');
    // Assert
    await expect(rows).toHaveCount(3);
  });

  test('tabel berisi nama ahli waris yang benar', async ({ page }) => {
    // Arrange
    const tabel = page.getByRole('table');
    // Assert
    await expect(tabel.getByText('Istri')).toBeVisible();
    await expect(tabel.getByText('Ayah')).toBeVisible();
    await expect(tabel.getByText('Ibu')).toBeVisible();
  });

  test('menampilkan porsi bagian dalam format pecahan', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.getByText('1/4').first()).toBeVisible();
  });

  test('tidak menampilkan alert kasus khusus (kasusKhusus: null)', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.getByText(/Terjadi Kasus Khusus/i)).not.toBeVisible();
  });

  test('menampilkan section diagram silsilah', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.locator('h3').filter({ hasText: /Visualisasi Silsilah/i })).toBeVisible();
  });

  test('tombol "Unduh PDF" ada dan dapat diklik', async ({ page }) => {
    // Arrange
    const btn = page.getByRole('button', { name: /Unduh PDF/i });
    // Assert
    await expect(btn).toBeVisible();
    await expect(btn).toBeEnabled();
  });

  test('tombol "Hitung Ulang" membersihkan sessionStorage dan redirect ke kalkulator', async ({ page }) => {
    // Arrange
    // Act
    await page.getByRole('button', { name: /Hitung Ulang/i }).first().click();
    // Assert
    await expect(page).toHaveURL('/kalkulator-waris');
    // sessionStorage harus bersih
    const stored = await page.evaluate(() => sessionStorage.getItem('warisanq_result'));
    expect(stored).toBeNull();
  });
});
