import { test, expect } from '@playwright/test';

// ============================================================
// Helper: navigasi ke Step 2 (Informasi Harta)
// ============================================================
async function goToStep2(page: any) {
  await page.getByText('Laki-laki').click();
  await page.getByText(/Ya, Sudah Menikah/i).click();
  await page.getByRole('button', { name: /Lanjutkan ke Informasi Harta/i }).click();
}

// ============================================================
// Halaman Kalkulator Waris (/kalkulator-waris) — alur multi-step
// ============================================================
test.describe('Halaman Kalkulator Waris — Step 1 (Informasi Umum)', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/kalkulator-waris');
  });

  test('memuat dengan Stepper pada Step 1', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.locator('h2')).toContainText('Informasi Umum Pewaris');
  });

  test('menampilkan tombol pilihan jenis kelamin pewaris', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.getByText('Laki-laki')).toBeVisible();
    await expect(page.getByText('Perempuan')).toBeVisible();
  });

  test('menampilkan pilihan status pernikahan', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.getByText(/Ya, Sudah Menikah/i)).toBeVisible();
    await expect(page.getByText(/Tidak \/ Belum Menikah/i)).toBeVisible();
  });

  test('validasi: klik Lanjutkan tanpa mengisi data menampilkan error', async ({ page }) => {
    // Arrange
    // Act
    await page.getByRole('button', { name: /Lanjutkan ke Informasi Harta/i }).click();
    // Cari span error merah yang spesifik
    // Assert
    await expect(
      page.locator('span.text-red-500').filter({ hasText: /jenis kelamin/i })
    ).toBeVisible();
  });

  test('dapat lanjut ke Step 2 setelah mengisi Step 1', async ({ page }) => {
    // Arrange
    // Act
    await page.getByText('Laki-laki').click();
    await page.getByText(/Ya, Sudah Menikah/i).click();
    await page.getByRole('button', { name: /Lanjutkan ke Informasi Harta/i }).click();
    // Assert
    await expect(page.locator('h2')).toContainText('Informasi Harta Pewaris');
  });
});

test.describe('Halaman Kalkulator Waris — Step 2 (Informasi Harta)', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/kalkulator-waris');
    await goToStep2(page);
  });

  test('menampilkan field harta dan tombol navigasi', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.getByText(/Tirkah \(Harta Kotor\)/i)).toBeVisible();
    await expect(page.getByText(/Hutang Pewaris/i)).toBeVisible();
    await expect(page.getByText(/Biaya Pengurusan Jenazah/i)).toBeVisible();
    await expect(page.getByText(/Wasiat Pewaris/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Kembali/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Lanjutkan ke Informasi Keluarga/i })).toBeVisible();
  });

  test('tombol Kembali mengembalikan ke Step 1', async ({ page }) => {
    // Arrange
    // Act
    await page.getByRole('button', { name: /Kembali/i }).click();
    // Assert
    await expect(page.locator('h2')).toContainText('Informasi Umum Pewaris');
  });

  test('validasi: harta kotor 0 menampilkan error', async ({ page }) => {
    // Arrange
    // Act
    await page.getByRole('button', { name: /Lanjutkan ke Informasi Keluarga/i }).click();
    // Assert
    await expect(
      page.locator('span.text-red-500').filter({ hasText: /Total harta|harta harus/i })
    ).toBeVisible();
  });
});

// ============================================================
// Alur Lengkap: Kalkulator → Hasil (full happy path)
// ============================================================
test.describe('Kalkulator Waris — Full Happy Path', () => {
  test('mengisi semua step dan mendarat di halaman hasil', async ({ page }) => {
    // Arrange
    await page.goto('/kalkulator-waris');

    // --- Step 1: Informasi Umum ---
    // Act
    await page.getByText('Laki-laki').click();
    await page.getByText(/Ya, Sudah Menikah/i).click();
    await page.getByRole('button', { name: /Lanjutkan ke Informasi Harta/i }).click();

    // --- Step 2: Informasi Harta ---
    // Assert
    await expect(page.locator('h2')).toContainText('Informasi Harta Pewaris');
    // InputRupiah tidak punya for/id — cari input di sebelah label "Tirkah"
    const hartaInput = page
      .locator('label')
      .filter({ hasText: /Tirkah \(Harta Kotor\)/ })
      .locator('~ div input, + div input');
    await hartaInput.fill('120000000');
    await page.getByRole('button', { name: /Lanjutkan ke Informasi Keluarga/i }).click();

    // --- Step 3: Informasi Keluarga ---
    await expect(page.locator('h2')).toContainText('Informasi Keluarga');
    // Langsung lanjut ke ringkasan (tanpa isi ahli waris)
    await page.getByRole('button', { name: /Lanjutkan ke Ringkasan/i }).click();

    // --- Step 4: Ringkasan ---
    await expect(page.locator('h2')).toContainText('Ringkasan');
    await page.getByRole('button', { name: /Hitung Pembagian Warisan/i }).click();

    // --- Hasil ---
    await page.waitForURL('**/kalkulator-waris/hasil', { timeout: 15000 });
    await expect(page.locator('h1')).toContainText('Hasil Pembagian Faraidh');
  });
});
