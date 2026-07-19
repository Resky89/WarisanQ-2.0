import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Ulasan Fiqh Mawaris - WarisanQ';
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

        {/* Small badge */}
        <div
          style={{
            fontSize: 18,
            color: '#C5A059',
            fontWeight: 800,
            marginBottom: 16,
            letterSpacing: 2,
            display: 'flex',
            textTransform: 'uppercase',
          }}
        >
          ۞ Panduan & Keilmuan Faraidh ۞
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 76,
            fontWeight: 900,
            letterSpacing: -1,
            color: '#1E4632',
            textAlign: 'center',
            display: 'flex',
            marginBottom: 20,
          }}
        >
          Ulasan Fiqh Mawaris
        </div>

        {/* Divider line */}
        <div
          style={{
            width: 80,
            height: 3,
            background: '#C5A059',
            borderRadius: 4,
            marginBottom: 24,
            display: 'flex',
          }}
        />

        {/* Tagline */}
        <div
          style={{
            fontSize: 24,
            color: '#475A6C',
            fontWeight: 600,
            textAlign: 'center',
            maxWidth: 800,
            lineHeight: 1.4,
            display: 'flex',
          }}
        >
          Pelajari konsep rukun waris, syarat kewarisan, pembagian hijab mahjub, serta penyelesaian masalah Aul dan Radd berdasarkan dalil Al-Qur'an dan Sunnah.
        </div>

        {/* Brand footer */}
        <div
          style={{
            marginTop: 40,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 900, color: '#1E4632' }}>Warisan</span>
          <span style={{ fontSize: 22, fontWeight: 900, color: '#C5A059' }}>Q</span>
          <span style={{ fontSize: 16, color: 'rgba(30, 70, 50, 0.4)' }}>|</span>
          <span style={{ fontSize: 16, color: '#1E4632', fontWeight: 700 }}>warisanq.web.id</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
