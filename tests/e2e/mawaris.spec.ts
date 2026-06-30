import { test, expect } from '@playwright/test';

// Halaman Fiqh Mawaris (/mawaris)
test.describe('Halaman Mawaris (/mawaris)', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/mawaris');
  });

  test('memuat dengan heading "Penjelasan Mawaris (Fiqh)"', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.locator('h1')).toContainText('Penjelasan Mawaris (Fiqh)');
  });

  test('menampilkan kotak kutipan Keutamaan Faraidh', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.getByText(/Keutamaan Faraidh/i)).toBeVisible();
    await expect(page.getByText(/HR. Ibnu Majah/i)).toBeVisible();
  });

  test('accordion "Definisi Harta Waris" terbuka by default', async ({ page }) => {
    // isOpenDefault=true pada item pertama — cek konten yang unik di dalamnya
    // Arrange
    // Assert
    await expect(
      page.getByText(/Hak-hak yang harus diselesaikan sebelum waris dibagi/i)
    ).toBeVisible();
  });

  test('accordion "Daftar Ahli Waris" dapat dibuka', async ({ page }) => {
    // Arrange
    const btn = page.getByRole('button', { name: /Daftar Ahli Waris/i });
    // Act
    await btn.click();
    // Assert
    await expect(page.getByText(/Ahli Waris Laki-laki/i)).toBeVisible();
  });

  test('accordion "Hijab / Penghalang" dapat dibuka', async ({ page }) => {
    // Arrange
    const btn = page.getByRole('button').filter({ hasText: /Hijab.*Penghalang/ });
    // Act
    await btn.click();
    // Heading definisi unik yang muncul setelah accordion terbuka
    // Assert
    await expect(page.getByRole('heading', { name: /A. Definisi Al-Hujub/i })).toBeVisible();
  });

  test('accordion "Kelebihan Harta Waris (Ar-Radd)" dapat dibuka', async ({ page }) => {
    // Arrange
    const btn = page.getByRole('button', { name: /Kelebihan Harta Waris/i });
    // Act
    await btn.click();
    // Assert
    await expect(page.getByText(/Ar-radd/i).first()).toBeVisible();
  });

  test('accordion "Kekurangan Harta Waris (Al-Aul)" dapat dibuka', async ({ page }) => {
    // Arrange
    const btn = page.getByRole('button', { name: /Kekurangan Harta Waris/i });
    // Act
    await btn.click();
    // Assert
    await expect(page.getByText(/Al-'Aul/i).first()).toBeVisible();
  });
});
