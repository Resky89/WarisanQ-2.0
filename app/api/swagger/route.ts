import { NextResponse } from 'next/server';
import { createSwaggerSpec } from 'next-swagger-doc';

export async function GET(): Promise<NextResponse> {
    const spec = createSwaggerSpec({
        apiFolder: 'app/api',
        definition: {
            openapi: '3.0.0',
            info: {
                title: 'Warisanq API — Kalkulator Faraidh',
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
