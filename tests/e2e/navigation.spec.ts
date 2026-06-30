import { test, expect } from '@playwright/test';

// Navigasi Global & Halaman Not Found (404)
test.describe('Navigasi Global', () => {
  test('navbar terlihat di semua halaman utama', async ({ page }) => {
    // Arrange
    // Assert
    for (const url of ['/', '/mawaris', '/hukum-mawaris', '/kalkulator-waris']) {
      await page.goto(url);
      await expect(page.locator('nav, header').first()).toBeVisible();
    }
  });

  test('navigasi dari beranda ke kalkulator via CTA berfungsi', async ({ page }) => {
    // Arrange
    await page.goto('/');
    // Act
    await page.locator('#hero').getByRole('link', { name: /Mulai Hitung Waris/i }).click();
    // Assert
    await expect(page).toHaveURL('/kalkulator-waris');
    await expect(page.locator('h2')).toContainText('Informasi Umum Pewaris');
  });

  test('navigasi dari beranda ke mawaris via CTA berfungsi', async ({ page }) => {
    // Arrange
    await page.goto('/');
    // Act
    await page.locator('#hero').getByRole('link', { name: /Pelajari Ilmu Faraidh/i }).click();
    // Assert
    await expect(page).toHaveURL('/mawaris');
    await expect(page.locator('h1')).toContainText('Penjelasan Mawaris');
  });
});

test.describe('Halaman Not Found (404)', () => {
  test('akses rute tidak ada mengembalikan halaman 404', async ({ page }) => {
    // Arrange
    const response = await page.goto('/rute-tidak-ada-sama-sekali-xyz');
    // Assert
    expect(response?.status()).toBe(404);
  });
});
