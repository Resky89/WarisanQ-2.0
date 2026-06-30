import { test, expect } from '@playwright/test';

// Halaman Hukum Mawaris (/hukum-mawaris)
test.describe('Halaman Hukum Mawaris (/hukum-mawaris)', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/hukum-mawaris');
  });

  test('memuat dengan heading "Dasar Hukum Mawaris"', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.locator('h1')).toContainText('Dasar Hukum Mawaris');
  });

  test('menampilkan tiga tab: Dalil Al-Quran, Hadits Nabi, KHI', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.getByRole('button', { name: /Dalil Al-Qur.an/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Hadits Nabi/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /KHI/i })).toBeVisible();
  });

  test('tab Dalil Al-Quran aktif by default dan menampilkan konten', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.locator('h3')).toContainText("Dalil Al-Qur'an Al-Karim");
  });

  test('klik tab Hadits Nabi menampilkan konten hadits', async ({ page }) => {
    // Arrange
    // Act
    await page.getByRole('button', { name: /Hadits Nabi/i }).click();
    // Assert
    await expect(page.locator('h3')).toContainText('Hadits Rasulullah SAW');
  });

  test('klik tab KHI menampilkan konten KHI', async ({ page }) => {
    // Arrange
    // Act
    await page.getByRole('button', { name: /KHI/i }).click();
    // Assert
    await expect(page.locator('h3')).toContainText('Kompilasi Hukum Islam (KHI)');
  });

  test('accordion pada tab KHI dapat dibuka', async ({ page }) => {
    // Arrange
    // Act
    await page.getByRole('button', { name: /KHI/i }).click();
    const accordionBtn = page.getByRole('button').filter({ hasText: /Pasangan Pewaris/ });
    // Assert
    await expect(accordionBtn).toBeVisible();
    await accordionBtn.click();
    await expect(page.getByText(/Pasal 179/i).first()).toBeVisible();
  });

  test('accordion pada tab Dalil dapat dibuka', async ({ page }) => {
    // Arrange
    const accordionBtn = page.getByRole('button', { name: /An-Nisa Ayat 7/i });
    // Assert
    await expect(accordionBtn).toBeVisible();
    await accordionBtn.click();
    await expect(page.getByText(/Bagi laki-laki ada hak bagian/i)).toBeVisible();
  });
});
