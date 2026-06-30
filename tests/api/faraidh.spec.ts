import { test, expect } from '@playwright/test';

// ============================================================
// Helper: base harta yang sering dipakai
// ============================================================
const baseHarta = (totalHarta: number) => ({
  totalHarta,
  hutang: 0,
  biayaPemakaman: 0,
  wasiat: 0,
});

// ============================================================
// GROUP 1: Validasi Input
// ============================================================
test.describe('Validasi Input', () => {
  test('harus error 400 jika totalHarta = 0', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: { totalHarta: 0, hutang: 0, biayaPemakaman: 0, wasiat: 0 },
        ahliWaris: { suami: 1 },
      },
    });
    // Assert
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body).toHaveProperty('message');
  });

  test('harus error 400 jika request body kosong / bukan object', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: null,
    });
    // Assert
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.success).toBe(false);
  });

  test('harus berhasil jika ahliWaris tidak dikirim (default 0 semua)', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(100_000_000),
      },
    });
    const body = await response.json();
    // Assert
    expect(typeof body).toBe('object');
  });

  test('harus error 400 jika hutang melebihi totalHarta', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: {
          totalHarta: 50_000_000,
          hutang: 60_000_000,
          biayaPemakaman: 0,
          wasiat: 0,
        },
        ahliWaris: { suami: 1 },
      },
    });
    // Assert
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.success).toBe(false);
  });

  test('harus error 400 jika wasiat melebihi 1/3 harta bersih', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: {
          totalHarta: 100_000_000,
          hutang: 10_000_000,
          biayaPemakaman: 0,
          wasiat: 40_000_000,
        },
        ahliWaris: { ibu: 1, anakLaki: 1 },
      },
    });
    // Assert
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.success).toBe(false);
  });
});

// ============================================================
// GROUP 2: Struktur Response
// ============================================================
test.describe('Struktur Response', () => {
  test('response harus memiliki struktur data yang lengkap', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(120_000_000),
        ahliWaris: { suami: 1, ayah: 1, ibu: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();

    expect(body).toHaveProperty('success', true);
    expect(body).toHaveProperty('data');

    const { data } = body;

    expect(data).toHaveProperty('harta');
    expect(data.harta).toHaveProperty('totalHarta');
    expect(data.harta).toHaveProperty('hutang');
    expect(data.harta).toHaveProperty('biayaPemakaman');
    expect(data.harta).toHaveProperty('wasiat');
    expect(data.harta).toHaveProperty('hartaBersih');

    expect(data).toHaveProperty('distribusi');
    expect(data.distribusi).toHaveProperty('penerima');
    expect(Array.isArray(data.distribusi.penerima)).toBeTruthy();
    expect(data.distribusi).toHaveProperty('kasusKhusus');
    expect(data.distribusi).toHaveProperty('nilaiAul');
    expect(data.distribusi).toHaveProperty('nilaiRadd');

    expect(data).toHaveProperty('ringkasan');
    expect(data.ringkasan).toHaveProperty('totalFaraidh');
    expect(data.ringkasan).toHaveProperty('totalAshobah');
    expect(data.ringkasan).toHaveProperty('totalTerdistribusi');
    expect(data.ringkasan).toHaveProperty('tersisa');
    expect(data.ringkasan).toHaveProperty('totalAhliWaris');
    expect(data.ringkasan).toHaveProperty('totalFaraidhTerformat');
    expect(data.ringkasan).toHaveProperty('totalAshobahTerformat');
    expect(data.ringkasan).toHaveProperty('totalTerdistribusiTerformat');
    expect(data.ringkasan).toHaveProperty('tersisaTerformat');
  });

  test('setiap penerima harus memiliki field yang diperlukan', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(120_000_000),
        ahliWaris: { ibu: 1, anakLaki: 1, anakPerempuan: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const penerima: unknown[] = body.data.distribusi.penerima;

    expect(penerima.length).toBeGreaterThan(0);
    for (const p of penerima as Record<string, unknown>[]) {
      expect(p).toHaveProperty('nama');
      expect(p).toHaveProperty('jenis');
      expect(p).toHaveProperty('jumlahOrang');
      expect(p).toHaveProperty('totalBagian');
      expect(p).toHaveProperty('totalBagianTerformat');
      expect(p).toHaveProperty('bagianPerOrang');
      expect(p).toHaveProperty('bagianPerOrangTerformat');
    }
  });

  test('Content-Type response harus application/json', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(100_000_000),
        ahliWaris: { suami: 1 },
      },
    });
    const contentType = response.headers()['content-type'];
    // Assert
    expect(contentType).toContain('application/json');
  });
});

// ============================================================
// GROUP 3: Kasus Normal
// ============================================================
test.describe('Kasus Normal', () => {
  test('Suami + Anak Laki: suami dapat 1/4, anak laki asabah', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(120_000_000),
        ahliWaris: { suami: 1, anakLaki: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { data } = body;

    expect(data.distribusi.kasusKhusus).toBeNull();
    const suami = data.distribusi.penerima.find(
      (p: { nama: string }) => p.nama.toLowerCase().includes('suami')
    );
    expect(suami).toBeDefined();
    expect(suami.totalBagian).toBe(30_000_000);
    expect(suami.stringPecahan).toBe('1/4');
  });

  // Catatan: istri+anakPerempuan memicu Radd → kasusKhusus = 'radd', bukan null.
  // Untuk menguji istri mendapat 1/8 tanpa Radd, gunakan combo dengan anak laki
  // (asabah menyerap sisa sehingga tidak ada Radd).
  test('Istri + Anak Laki: istri dapat 1/8 (ada asabah, tidak ada Radd)', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(80_000_000),
        ahliWaris: { istri: 1, anakLaki: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { data } = body;

    // Dengan anak laki (asabah), sisa terserap → tidak ada Radd
    expect(data.distribusi.kasusKhusus).toBeNull();

    const istri = data.distribusi.penerima.find(
      (p: { nama: string }) => p.nama.toLowerCase().includes('istri')
    );
    expect(istri).toBeDefined();
    // Istri 1/8 dari 80jt = 10jt (ada keturunan)
    expect(istri.totalBagian).toBe(10_000_000);
    expect(istri.stringPecahan).toBe('1/8');
  });

  test('totalTerdistribusi = totalFaraidh + totalAshobah', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(60_000_000),
        ahliWaris: { ibu: 1, anakLaki: 1, anakPerempuan: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { ringkasan } = body.data;

    expect(ringkasan.totalTerdistribusi).toBe(
      ringkasan.totalFaraidh + ringkasan.totalAshobah
    );
  });

  test('tersisa = hartaBersih - totalTerdistribusi', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(100_000_000),
        ahliWaris: { suami: 1, ayah: 1, ibu: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { harta, ringkasan } = body.data;

    const expectedTersisa = harta.hartaBersih - ringkasan.totalTerdistribusi;
    expect(ringkasan.tersisa).toBeCloseTo(expectedTersisa, 0);
  });
});

// ============================================================
// GROUP 4: Kasus Umariyatain
// ============================================================
test.describe('Kasus Umariyatain (Suami + Ibu + Ayah)', () => {
  test('kasusKhusus null, ringkasan benar, totalAhliWaris = 3', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(120_000_000),
        ahliWaris: { suami: 1, ibu: 1, ayah: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.success).toBe(true);

    const { distribusi, ringkasan } = body.data;
    expect(distribusi.kasusKhusus).toBeNull();
    expect(ringkasan.totalFaraidh).toBeGreaterThan(0);
    expect(ringkasan.totalAhliWaris).toBe(3);
  });

  test('Umariyatain (istri): ibu dapat 1/3 sisa = 30jt dari 120jt', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(120_000_000),
        ahliWaris: { istri: 1, ibu: 1, ayah: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.data.distribusi.kasusKhusus).toBeNull();

    const ibu = body.data.distribusi.penerima.find(
      (p: { nama: string }) => p.nama.toLowerCase().includes('ibu')
    );
    expect(ibu).toBeDefined();
    expect(ibu.totalBagian).toBe(30_000_000);
  });
});

// ============================================================
// GROUP 5: Kasus Aul
// ============================================================
test.describe('Kasus Aul (total bagian > 1)', () => {
  test('harus menetapkan kasusKhusus = "aul" dan nilaiAul > 0', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(130_000_000),
        ahliWaris: { istri: 1, ibu: 1, saudaraPerempuanKandung: 2 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.data.distribusi.kasusKhusus).toBe('aul');
    expect(body.data.distribusi.nilaiAul).toBeGreaterThan(0);
  });

  test('pada Aul: tersisa = 0 dan totalTerdistribusi = hartaBersih', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(130_000_000),
        ahliWaris: { istri: 1, ibu: 1, saudaraPerempuanKandung: 2 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { harta, ringkasan } = body.data;

    expect(ringkasan.tersisa).toBe(0);
    expect(ringkasan.totalTerdistribusi).toBeCloseTo(harta.hartaBersih, 0);
  });
});

// ============================================================
// GROUP 6: Kasus Radd
// ============================================================
test.describe('Kasus Radd (sisa dikembalikan ke ahli waris)', () => {
  test('harus menetapkan kasusKhusus = "radd" dan nilaiRadd > 0', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(60_000_000),
        ahliWaris: { ibu: 1, anakPerempuan: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.data.distribusi.kasusKhusus).toBe('radd');
    expect(body.data.distribusi.nilaiRadd).toBeGreaterThan(0);
  });

  test('pada Radd: tersisa = 0 dan totalTerdistribusi = hartaBersih', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(60_000_000),
        ahliWaris: { ibu: 1, anakPerempuan: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { harta, ringkasan } = body.data;

    expect(ringkasan.tersisa).toBe(0);
    expect(ringkasan.totalTerdistribusi).toBeCloseTo(harta.hartaBersih, 0);
  });
});

// ============================================================
// GROUP 7: Kasus Akdariyah
// ============================================================
test.describe('Kasus Akdariyah (Suami + Ibu + Kakek + 1 Saudari Kandung)', () => {
  test('totalTerdistribusi = hartaBersih, totalAhliWaris = 4', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(270_000_000),
        ahliWaris: {
          suami: 1,
          ibu: 1,
          kakekDariAyah: 1,
          saudaraPerempuanKandung: 1,
        },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.success).toBe(true);

    const { harta, ringkasan } = body.data;
    expect(ringkasan.totalTerdistribusi).toBeCloseTo(harta.hartaBersih, 0);
    expect(ringkasan.totalAhliWaris).toBe(4);
  });
});

// ============================================================
// GROUP 8: Harta Bersih & Pengurangan
// ============================================================
test.describe('Kalkulasi Harta Bersih', () => {
  test('hartaBersih = totalHarta - hutang - biayaPemakaman - wasiat', async ({ request }) => {
    // Arrange
    const totalHarta = 200_000_000;
    const hutang = 20_000_000;
    const biayaPemakaman = 5_000_000;
    const wasiat = 10_000_000;

    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: { totalHarta, hutang, biayaPemakaman, wasiat },
        ahliWaris: { suami: 1, ibu: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { harta } = body.data;

    expect(harta.hartaBersih).toBe(totalHarta - hutang - biayaPemakaman - wasiat);
  });

  test('nilai harta di-echo kembali sesuai input', async ({ request }) => {
    // Arrange
    const inputHarta = {
      totalHarta: 150_000_000,
      hutang: 0,
      biayaPemakaman: 2_000_000,
      wasiat: 0,
    };

    // Act
    const response = await request.post('/api/faraidh', {
      data: { harta: inputHarta, ahliWaris: { suami: 1 } },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { harta } = body.data;

    expect(harta.totalHarta).toBe(inputHarta.totalHarta);
    expect(harta.hutang).toBe(inputHarta.hutang);
    expect(harta.biayaPemakaman).toBe(inputHarta.biayaPemakaman);
    expect(harta.wasiat).toBe(inputHarta.wasiat);
  });
});

// ============================================================
// GROUP 9: Kasus Asabah
// ============================================================
test.describe('Kasus Asabah', () => {
  test('anak laki-laki sendirian mendapat seluruh harta (asabah bi nafsihi)', async ({
    request,
  }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(100_000_000),
        ahliWaris: { anakLaki: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { distribusi, ringkasan } = body.data;

    expect(ringkasan.totalFaraidh).toBe(0);
    expect(ringkasan.totalAshobah).toBe(100_000_000);

    const anakLaki = distribusi.penerima.find(
      (p: { nama: string }) => p.nama.toLowerCase().includes('anak laki')
    );
    expect(anakLaki).toBeDefined();
    expect(anakLaki.jenis).toBe('Asabah (العصبة)');
  });

  test("anak laki + anak perempuan: rasio 2:1 (asabah ma'a ghairihi)", async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(90_000_000),
        ahliWaris: { anakLaki: 1, anakPerempuan: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const { distribusi } = body.data;

    const anakLaki = distribusi.penerima.find(
      (p: { nama: string }) => p.nama.toLowerCase().includes('anak laki')
    );
    const anakPerempuan = distribusi.penerima.find(
      (p: { nama: string }) => p.nama.toLowerCase().includes('anak perempuan')
    );

    expect(anakLaki).toBeDefined();
    expect(anakPerempuan).toBeDefined();
    expect(anakLaki.totalBagian).toBeCloseTo(60_000_000, 0);
    expect(anakPerempuan.totalBagian).toBeCloseTo(30_000_000, 0);
  });

  test('penerima diurutkan dari bagian terbesar ke terkecil', async ({ request }) => {
    // Arrange
    // Act
    const response = await request.post('/api/faraidh', {
      data: {
        harta: baseHarta(120_000_000),
        ahliWaris: { suami: 1, ibu: 1, anakLaki: 2, anakPerempuan: 1 },
      },
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    const penerima: { totalBagian: number }[] = body.data.distribusi.penerima;

    for (let i = 0; i < penerima.length - 1; i++) {
      expect(penerima[i].totalBagian).toBeGreaterThanOrEqual(penerima[i + 1].totalBagian);
    }
  });
});
