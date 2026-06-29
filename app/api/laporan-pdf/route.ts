import { NextRequest, NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import { LaporanPdf } from './LaporanPdf';
import type { HasilPerhitungan } from '@/app/lib/faraidh/types';
import React from 'react';
import { checkRateLimit } from '@/app/lib/rateLimit';

/**
 * POST /api/laporan-pdf
 *
 * Menerima body berisi HasilPerhitungan dan mengembalikan file PDF.
 */
export async function POST(req: NextRequest) {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
    if (!checkRateLimit(ip, { limit: 5, windowMs: 60000 })) {
        return NextResponse.json({ error: 'Too Many Requests' }, { status: 429 });
    }

    try {
        const body = await req.json();
        
        // Validasi body secara sederhana
        if (!body || !body.distribusi || !body.harta || !body.ringkasan) {
            return NextResponse.json(
                { error: 'Invalid payload: HasilPerhitungan is required.' },
                { status: 400 }
            );
        }

        const hasil: HasilPerhitungan = body;

        // Render komponen React PDF menjadi stream Node.js
        // @ts-ignore - renderToStream expects DocumentProps but LaporanPdf returns a Document
        const stream = await renderToStream(React.createElement(LaporanPdf, { hasil }));

        // Convert Node.js Readable stream ke Web ReadableStream
        // (Next.js App Router API membutuhkan Web Streams)
        const webStream = new ReadableStream({
            start(controller) {
                stream.on('data', (chunk) => {
                    controller.enqueue(chunk);
                });
                stream.on('end', () => {
                    controller.close();
                });
                stream.on('error', (err) => {
                    controller.error(err);
                });
            },
        });

        // Set response headers agar browser mendownload file
        const headers = new Headers();
        headers.set('Content-Type', 'application/pdf');
        headers.set('Content-Disposition', 'attachment; filename="laporan_warisanq.pdf"');

        return new NextResponse(webStream, {
            status: 200,
            headers,
        });

    } catch (error) {
        console.error('Failed to generate PDF:', error);
        return NextResponse.json(
            { error: 'Internal Server Error while generating PDF.' },
            { status: 500 }
        );
    }
}
