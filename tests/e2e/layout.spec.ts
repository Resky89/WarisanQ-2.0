import { test, expect } from '@playwright/test';

// ============================================================
// NAVBAR
// ============================================================

test.describe('Navbar — Layout Subpage (bukan beranda)', () => {
  // Gunakan /mawaris sebagai halaman subpage representatif
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/mawaris');
  });

  test('menampilkan logo WarisanQ yang dapat diklik', async ({ page }) => {
    // Arrange
    const logo = page.locator('header').getByRole('img', { name: /WarisanQ Logo/i }).first();
    // Assert
    await expect(logo).toBeVisible();
    // Logo dibungkus link ke /
    const logoLink = page.locator('header a[href="/"]').first();
    await expect(logoLink).toBeVisible();
  });

  test('logo mengarah ke halaman beranda', async ({ page }) => {
    // Arrange
    // Act
    await page.locator('header a[href="/"]').first().click();
    // Assert
    await expect(page).toHaveURL('/');
  });

  test('menampilkan 4 link navigasi pada subpage', async ({ page }) => {
    // Arrange
    const nav = page.locator('header nav');
    // Assert
    await expect(nav.getByRole('link', { name: /Beranda/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /Kalkulator/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /Dasar Hukum/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /Edukasi Mawaris/i })).toBeVisible();
  });

  test('link navigasi memiliki href yang benar', async ({ page }) => {
    // Arrange
    const nav = page.locator('header nav');
    // Assert
    await expect(nav.getByRole('link', { name: /Beranda/i })).toHaveAttribute('href', '/');
    await expect(nav.getByRole('link', { name: /Kalkulator/i })).toHaveAttribute('href', '/kalkulator-waris');
    await expect(nav.getByRole('link', { name: /Dasar Hukum/i })).toHaveAttribute('href', '/hukum-mawaris');
    await expect(nav.getByRole('link', { name: /Edukasi Mawaris/i })).toHaveAttribute('href', '/mawaris');
  });

  test('link aktif mendapat class highlight pada halaman yang sedang dibuka', async ({ page }) => {
    // Di halaman /mawaris, link "Edukasi Mawaris" harus aktif (class text-[#8B6914])
    // Arrange
    const activeLink = page.locator('header nav a[href="/mawaris"]');
    // Assert
    await expect(activeLink).toHaveClass(/text-\[#8B6914\]/);
  });

  test('link tidak aktif tidak mendapat class highlight', async ({ page }) => {
    // Link "Kalkulator" tidak aktif di /mawaris
    // Split by space agar 'hover:text-[#8B6914]' tidak dikira sama dengan 'text-[#8B6914]'
    // Arrange
    const inactiveLink = page.locator('header nav a[href="/kalkulator-waris"]');
    const className = await inactiveLink.getAttribute('class') ?? '';
    const classes = className.trim().split(/\s+/);
    // Assert
    expect(classes).not.toContain('text-[#8B6914]');
  });

  test('klik link Kalkulator navigasi ke /kalkulator-waris', async ({ page }) => {
    // Arrange
    // Act
    await page.locator('header nav').getByRole('link', { name: /Kalkulator/i }).click();
    // Assert
    await expect(page).toHaveURL('/kalkulator-waris');
  });

  test('klik link Dasar Hukum navigasi ke /hukum-mawaris', async ({ page }) => {
    // Arrange
    // Act
    await page.locator('header nav').getByRole('link', { name: /Dasar Hukum/i }).click();
    // Assert
    await expect(page).toHaveURL('/hukum-mawaris');
  });
});

test.describe('Navbar — Layout Beranda (homepage)', () => {
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/');
  });

  test('menampilkan scroll-buttons (bukan link) untuk section di beranda', async ({ page }) => {
    // Arrange
    const nav = page.locator('header nav');
    // Di homepage, nav berisi <button> bukan <a> untuk scroll ke section
    // Assert
    await expect(nav.getByRole('button', { name: /Beranda/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Layanan/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Sejarah/i })).toBeVisible();
    await expect(nav.getByRole('button', { name: /Diagram/i })).toBeVisible();
  });

  test('menampilkan tombol CTA "Mulai Hitung" di kanan navbar', async ({ page }) => {
    // Arrange
    const ctaLink = page.locator('header').getByRole('link', { name: /Mulai Hitung/i });
    // Assert
    await expect(ctaLink).toBeVisible();
    await expect(ctaLink).toHaveAttribute('href', '/kalkulator-waris');
  });

  test('tidak menampilkan link /mawaris di nav beranda (bukan NAV_LINKS)', async ({ page }) => {
    // Arrange
    const nav = page.locator('header nav');
    // Di homepage nav berisi tombol scroll, bukan link halaman lain
    // Assert
    await expect(nav.getByRole('link', { name: /Edukasi Mawaris/i })).not.toBeVisible();
  });
});

test.describe('Navbar — Mobile Viewport', () => {
  test('nav links tersembunyi di layar mobile (hidden md:flex)', async ({ page }) => {
    // Arrange
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/mawaris');
    // nav memiliki class hidden md:flex sehingga tidak terlihat di mobile
    const nav = page.locator('header nav');
    // Assert
    await expect(nav).not.toBeVisible();
  });

  test('logo tetap terlihat di mobile', async ({ page }) => {
    // Arrange
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/mawaris');
    // Assert
    await expect(page.locator('header').getByRole('img', { name: /WarisanQ Logo/i }).first()).toBeVisible();
  });
});

test.describe('Navbar — Keberadaan di Semua Halaman', () => {
  const pages = [
    { label: 'Beranda', url: '/' },
    { label: 'Kalkulator', url: '/kalkulator-waris' },
    { label: 'Hukum Mawaris', url: '/hukum-mawaris' },
    { label: 'Mawaris', url: '/mawaris' },
  ];

  for (const { label, url } of pages) {
    test(`navbar terlihat di halaman ${label}`, async ({ page }) => {
      // Arrange
      await page.goto(url);
      // Assert
      await expect(page.locator('header')).toBeVisible();
    });
  }
});

// ============================================================
// FOOTER
// ============================================================

test.describe('Footer — Konten & Keberadaan', () => {
  // Gunakan /mawaris agar footer mudah di-scroll ke
  test.beforeEach(async ({ page }) => {
    // Arrange
    await page.goto('/mawaris');
    await page.locator('footer').scrollIntoViewIfNeeded();
  });

  test('footer terlihat setelah scroll', async ({ page }) => {
    // Arrange
    // Assert
    await expect(page.locator('footer')).toBeVisible();
  });

  test('menampilkan logo WarisanQ di footer', async ({ page }) => {
    // Arrange
    const footer = page.locator('footer');
    const logo = footer.getByRole('img', { name: /WarisanQ Logo/i }).first();
    // Assert
    await expect(logo).toBeVisible();
  });

  test('menampilkan section "Fitur Utama" dengan 3 link', async ({ page }) => {
    // Arrange
    const footer = page.locator('footer');
    // Assert
    await expect(footer.getByText('Fitur Utama')).toBeVisible();
    await expect(footer.getByRole('link', { name: /Kalkulator Waris/i })).toBeVisible();
    await expect(footer.getByRole('link', { name: /Edukasi Mawaris/i })).toBeVisible();
    await expect(footer.getByRole('link', { name: /Dasar Hukum/i })).toBeVisible();
  });

  test('link Fitur Utama mengarah ke halaman yang benar', async ({ page }) => {
    // Arrange
    const footer = page.locator('footer');
    // Assert
    await expect(footer.getByRole('link', { name: /Kalkulator Waris/i })).toHaveAttribute('href', '/kalkulator-waris');
    await expect(footer.getByRole('link', { name: /Edukasi Mawaris/i })).toHaveAttribute('href', '/mawaris');
    await expect(footer.getByRole('link', { name: /Dasar Hukum/i })).toHaveAttribute('href', '/hukum-mawaris');
  });

  test('menampilkan section "Navigasi" dengan 3 anchor link ke beranda', async ({ page }) => {
    // Arrange
    const footer = page.locator('footer');
    // Assert
    await expect(footer.getByText('Navigasi')).toBeVisible();
    await expect(footer.getByRole('link', { name: /Layanan/i })).toHaveAttribute('href', '/#layanan');
    await expect(footer.getByRole('link', { name: /Sejarah/i })).toHaveAttribute('href', '/#sejarah');
    await expect(footer.getByRole('link', { name: /Diagram/i })).toHaveAttribute('href', '/#diagram');
  });

  test('menampilkan section "Mengenai Kami"', async ({ page }) => {
    // Arrange
    const footer = page.locator('footer');
    // Assert
    await expect(footer.getByText(/Mengenai Kami/i)).toBeVisible();
    await expect(footer.getByText(/WarisanQ 2\.0/i)).toBeVisible();
  });

  test('menampilkan copyright dengan tahun saat ini', async ({ page }) => {
    // Arrange
    const footer = page.locator('footer');
    const year = new Date().getFullYear().toString();
    // Assert
    await expect(footer.getByText(new RegExp(year))).toBeVisible();
    await expect(footer.getByText(/WarisanQ\. All Rights Reserved/i)).toBeVisible();
  });

  test('menampilkan tagline "Sesuai Syariat"', async ({ page }) => {
    // Arrange
    const footer = page.locator('footer');
    // Assert
    await expect(footer.getByText(/Sesuai Syariat/i)).toBeVisible();
  });
});

test.describe('Footer — Keberadaan di Semua Halaman', () => {
  const pages = [
    { label: 'Beranda', url: '/' },
    { label: 'Kalkulator', url: '/kalkulator-waris' },
    { label: 'Hukum Mawaris', url: '/hukum-mawaris' },
    { label: 'Mawaris', url: '/mawaris' },
  ];

  for (const { label, url } of pages) {
    test(`footer tampil di halaman ${label}`, async ({ page }) => {
      // Arrange
      await page.goto(url);
      await page.locator('footer').scrollIntoViewIfNeeded();
      // Assert
      await expect(page.locator('footer')).toBeVisible();
    });
  }
});

test.describe('Footer — Navigasi Fungsional', () => {
  test('klik "Kalkulator Waris" di footer navigasi ke /kalkulator-waris', async ({ page }) => {
    // Arrange
    await page.goto('/mawaris');
    await page.locator('footer').scrollIntoViewIfNeeded();
    // Act
    await page.locator('footer').getByRole('link', { name: /Kalkulator Waris/i }).click();
    // Assert
    await expect(page).toHaveURL('/kalkulator-waris');
  });

  test('klik "Dasar Hukum" di footer navigasi ke /hukum-mawaris', async ({ page }) => {
    // Arrange
    await page.goto('/mawaris');
    await page.locator('footer').scrollIntoViewIfNeeded();
    // Act
    await page.locator('footer').getByRole('link', { name: /Dasar Hukum/i }).click();
    // Assert
    await expect(page).toHaveURL('/hukum-mawaris');
  });

  test('klik "Edukasi Mawaris" di footer navigasi ke /mawaris', async ({ page }) => {
    // Arrange
    await page.goto('/kalkulator-waris');
    await page.locator('footer').scrollIntoViewIfNeeded();
    // Act
    await page.locator('footer').getByRole('link', { name: /Edukasi Mawaris/i }).click();
    // Assert
    await expect(page).toHaveURL('/mawaris');
  });
});
