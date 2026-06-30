import { test, expect } from '@playwright/test';

// Halaman Beranda (/)
test.describe('Halaman Beranda (/)', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/');
  });

  test('memuat dengan title dan heading utama yang benar', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page).toHaveTitle(/WarisanQ/i);
    await expect(page.locator('h1')).toContainText('Pembagian Harta Adil');
  });

  test('menampilkan section hero dengan CTA utama', async ({ page }) => {
    // Arrange
    const hero = page.locator('#hero');
    // Assert
    await expect(hero).toBeVisible();
    await expect(hero.getByRole('link', { name: /Mulai Hitung Waris/i })).toBeVisible();
    await expect(hero.getByRole('link', { name: /Pelajari Ilmu Faraidh/i })).toBeVisible();
  });

  test('tombol "Mulai Hitung Waris" mengarah ke /kalkulator-waris', async ({ page }) => {
    // Arrange
    const link = page.locator('#hero').getByRole('link', { name: /Mulai Hitung Waris/i });
    // Assert
    await expect(link).toHaveAttribute('href', '/kalkulator-waris');
  });

  test('tombol "Pelajari Ilmu Faraidh" mengarah ke /mawaris', async ({ page }) => {
    // Arrange
    const link = page.locator('#hero').getByRole('link', { name: /Pelajari Ilmu Faraidh/i });
    // Assert
    await expect(link).toHaveAttribute('href', '/mawaris');
  });

  test('section Layanan menampilkan 3 kartu fitur', async ({ page }) => {
    // Arrange
    const section = page.locator('#layanan');
    await section.scrollIntoViewIfNeeded();
    // Assert
    await expect(section.locator('h3')).toHaveCount(3);
    await expect(section.locator('h3').nth(0)).toContainText('Dasar Hukum Mawaris');
    await expect(section.locator('h3').nth(1)).toContainText('Ulasan Fiqh Mawaris');
    await expect(section.locator('h3').nth(2)).toContainText('Kalkulator Ahli Waris');
  });

  test('kartu layanan memiliki link ke halaman yang sesuai', async ({ page }) => {
    // Arrange
    const section = page.locator('#layanan');
    await section.scrollIntoViewIfNeeded();
    // Assert
    await expect(section.getByRole('link', { name: /Baca Selengkapnya/i })).toHaveAttribute('href', '/hukum-mawaris');
    await expect(section.getByRole('link', { name: /Pelajari Konsep/i })).toHaveAttribute('href', '/mawaris');
    await expect(section.getByRole('link', { name: /Mulai Hitung/i })).toHaveAttribute('href', '/kalkulator-waris');
  });

  test('section Sejarah menampilkan tab toggle Pra-Islam dan Syariat Islam', async ({ page }) => {
    // Arrange
    const section = page.locator('#sejarah');
    await section.scrollIntoViewIfNeeded();
    const btnPra = section.getByRole('button', { name: /Masa Pra-Islam/i });
    const btnSyariat = section.getByRole('button', { name: /Masa Syariat Islam/i });
    // Assert
    await expect(btnPra).toBeVisible();
    await expect(btnSyariat).toBeVisible();
  });

  test('tab Pra-Islam menampilkan konten yang benar', async ({ page }) => {
    // Arrange
    const section = page.locator('#sejarah');
    await section.scrollIntoViewIfNeeded();
    // Act
    await section.getByRole('button', { name: /Masa Pra-Islam/i }).click();
    // Assert
    await expect(section.locator('h3')).toContainText('Sistem Jahiliah Diskriminatif');
  });

  test('tab Syariat Islam menampilkan konten yang benar', async ({ page }) => {
    // Arrange
    const section = page.locator('#sejarah');
    await section.scrollIntoViewIfNeeded();
    // Act
    await section.getByRole('button', { name: /Masa Syariat Islam/i }).click();
    // Assert
    await expect(section.locator('h3')).toContainText('Syariat Islam yang Adil dan Inklusif');
  });

  test('section Diagram menampilkan judul Silsilah Ahli Waris', async ({ page }) => {
    // Arrange
    const section = page.locator('#diagram');
    await section.scrollIntoViewIfNeeded();
    // Assert
    await expect(section.locator('h2')).toContainText('Silsilah Ahli Waris');
  });
});
