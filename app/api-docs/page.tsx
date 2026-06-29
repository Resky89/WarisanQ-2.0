'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import 'swagger-ui-react/swagger-ui.css';

// Dynamic import agar tidak SSR (swagger-ui-react hanya berjalan di browser)
const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

/**
 * Halaman Dokumentasi API menggunakan Swagger UI.
 *
 * @returns {JSX.Element} Komponen React untuk halaman API Docs
 */
export default function ApiDocsPage() {
    if (process.env.NODE_ENV === 'production') {
        notFound();
    }

    const [spec, setSpec] = useState<object | null>(null);

    useEffect(() => {
        fetch('/api/swagger')
            .then((res) => res.json())
            .then((data) => setSpec(data));
    }, []);

    return (
        <main style={{ backgroundColor: '#F1F5F9', minHeight: '100vh', paddingBottom: '2rem' }}>
            {spec ? (
                <SwaggerUI spec={spec} />
            ) : (
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh',
                    fontFamily: 'sans-serif',
                    fontSize: '1.1rem',
                    color: '#666',
                }}>
                    Memuat dokumentasi API...
                </div>
            )}
        </main>
    );
}
