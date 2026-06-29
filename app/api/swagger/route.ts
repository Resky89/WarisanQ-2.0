import { NextResponse } from 'next/server';
import { createSwaggerSpec } from 'next-swagger-doc';

/**
 * Menghasilkan dan menyajikan spesifikasi Swagger/OpenAPI.
 *
 * @async
 * @returns {Promise<NextResponse>} JSON response berisi spesifikasi Swagger
 */
export async function GET(): Promise<NextResponse> {
    if (process.env.NODE_ENV === 'production') {
        return new NextResponse(null, { status: 404 });
    }

    const spec = createSwaggerSpec({
        apiFolder: 'app/api',
        definition: {
            openapi: '3.0.0',
            info: {
                title: 'Warisanq — Kalkulator Faraidh',
                version: '3.0.0',
                description:
                    'API untuk menghitung warisan Islam (Faraidh) berdasarkan Mazhab Syafi\'i. ' +
                    'Mendukung perhitungan Aul, Radd, Umariyatain, Akdariyah, dan Muqasamah untuk Kakek–Saudara.',
                contact: {
                    name: 'Warisanq',
                },
                license: {
                    name: 'MIT',
                },
            },
            tags: [
                {
                    name: 'Faraidh',
                    description: 'Endpoint untuk perhitungan hukum waris Islam',
                },
            ],
        },
    });

    return NextResponse.json(spec);
}
