import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'WarisanQ - Kalkulator Waris Islam Sesuai Syariat';
export const contentType = 'image/png';
export const size = { width: 1200, height: 630 };

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #F7F6F0 0%, #EAE7D6 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative background circles */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -120,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'rgba(197, 160, 89, 0.08)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -80,
            left: -80,
            width: 350,
            height: 350,
            borderRadius: '50%',
            background: 'rgba(30, 70, 50, 0.06)',
            display: 'flex',
          }}
        />

        {/* Arabic Bismillah */}
        <div
          style={{
            fontSize: 28,
            color: 'rgba(30, 70, 50, 0.45)',
            marginBottom: 24,
            fontStyle: 'italic',
            letterSpacing: 2,
            display: 'flex',
          }}
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </div>

        {/* Logo Text: WarisanQ */}
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: -2,
            display: 'flex',
            alignItems: 'baseline',
            gap: 0,
          }}
        >
          <span style={{ color: '#1E4632' }}>Warisan</span>
          <span style={{ color: '#C5A059' }}>Q</span>
        </div>

        {/* Divider line */}
        <div
          style={{
            width: 80,
            height: 3,
            background: '#C5A059',
            borderRadius: 4,
            marginTop: 16,
            marginBottom: 24,
            display: 'flex',
          }}
        />

        {/* Tagline */}
        <div
          style={{
            fontSize: 26,
            color: '#475A6C',
            fontWeight: 600,
            textAlign: 'center',
            maxWidth: 760,
            lineHeight: 1.4,
            display: 'flex',
          }}
        >
          Kalkulator Waris Islam · Faraidh &amp; KHI · Syariat Islam
        </div>

        {/* URL badge */}
        <div
          style={{
            marginTop: 40,
            padding: '10px 28px',
            background: 'rgba(30, 70, 50, 0.08)',
            border: '1.5px solid rgba(30, 70, 50, 0.15)',
            borderRadius: 50,
            fontSize: 18,
            color: '#1E4632',
            fontWeight: 700,
            letterSpacing: 0.5,
            display: 'flex',
          }}
        >
          warisanq.web.id
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
