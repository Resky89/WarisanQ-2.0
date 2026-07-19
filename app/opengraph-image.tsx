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
          background: '#1E4632',
          position: 'relative',
          overflow: 'hidden',
          padding: '0 60px',
        }}
      >
        {/* Background Dot Grid Pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(#C5A059 1.5px, transparent 1.5px)',
            backgroundSize: '32px 32px',
            opacity: 0.12,
            display: 'flex',
          }}
        />

        {/* Mockup Appbar Glassmorphism */}
        <div
          style={{
            display: 'flex',
            width: '1080px',
            height: '66px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1.5px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '50px',
            padding: '0 28px',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'absolute',
            top: '32px',
            boxSizing: 'border-box',
          }}
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: '24px', fontWeight: '900', letterSpacing: '-0.5px' }}>
            <span style={{ color: '#F7F6F0' }}>Warisan</span>
            <span style={{ color: '#C5A059' }}>Q</span>
          </div>
          {/* Menu links mock */}
          <div style={{ display: 'flex', gap: '28px', fontSize: '11px', fontWeight: '800', color: 'rgba(247, 246, 240, 0.8)', letterSpacing: '1px' }}>
            <span>BERANDA</span>
            <span>LAYANAN</span>
            <span>SEJARAH</span>
            <span>DIAGRAM</span>
          </div>
          {/* Right button */}
          <div
            style={{
              background: '#C5A059',
              color: '#1B2921',
              padding: '8px 20px',
              borderRadius: '30px',
              fontSize: '12px',
              fontWeight: '800',
              display: 'flex',
            }}
          >
            Mulai Hitung
          </div>
        </div>

        {/* Split Content Area */}
        <div
          style={{
            display: 'flex',
            width: '1080px',
            marginTop: '110px',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxSizing: 'border-box',
          }}
        >
          {/* Left Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '560px',
            }}
          >
            {/* Lencana */}
            <div
              style={{
                display: 'flex',
                border: '1.5px solid rgba(197, 160, 89, 0.35)',
                borderRadius: '30px',
                padding: '4px 14px',
                fontSize: '11px',
                color: '#C5A059',
                fontWeight: '800',
                letterSpacing: '1px',
                marginBottom: '16px',
                alignSelf: 'flex-start',
              }}
            >
              ⚙ KALKULATOR FARAIDH & KHI ⚙
            </div>

            {/* Headline */}
            <div
              style={{
                fontSize: '52px',
                fontWeight: '900',
                color: '#FFFFFF',
                lineHeight: '1.15',
                marginBottom: '20px',
                display: 'flex',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ marginRight: '10px' }}>Pembagian Harta Adil</span>
              <span>Sesuai <span style={{ color: '#C5A059' }}>Hukum Syariat</span></span>
            </div>

            {/* Tagline */}
            <div
              style={{
                fontSize: '15px',
                color: 'rgba(247, 246, 240, 0.75)',
                lineHeight: '1.45',
                marginBottom: '28px',
                display: 'flex',
              }}
            >
              Simulasikan porsi ahli waris secara transparan berdasarkan Mazhab Syafi'i dan Kompilasi Hukum Islam (KHI). Dapatkan perhitungan akurat tirkah serta visualisasi bagan silsilah otomatis.
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '14px' }}>
              <div
                style={{
                  background: '#C5A059',
                  color: '#1B2921',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '800',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                Mulai Hitung Waris <span style={{ marginLeft: '6px' }}>→</span>
              </div>
              <div
                style={{
                  border: '1.5px solid rgba(255, 255, 255, 0.15)',
                  background: 'rgba(255, 255, 255, 0.04)',
                  color: '#FFFFFF',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '800',
                  display: 'flex',
                }}
              >
                Pelajari Ilmu Faraidh
              </div>
            </div>
          </div>

          {/* Right Column (Faraidh Report Card Mockup) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '450px',
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
              boxSizing: 'border-box',
            }}
          >
            {/* Header Card */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div
                style={{
                  background: 'rgba(30, 70, 50, 0.08)',
                  color: '#1E4632',
                  fontSize: '10px',
                  fontWeight: '800',
                  padding: '4px 10px',
                  borderRadius: '30px',
                  display: 'flex',
                }}
              >
                SIMULASI KASUS
              </div>
              <div style={{ display: 'flex', width: '20px', height: '20px', border: '1.5px solid #C5A059', borderRadius: '4px', transform: 'rotate(45deg)', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '8px', height: '8px', background: '#C5A059', borderRadius: '50%' }} />
              </div>
            </div>

            <div style={{ fontSize: '20px', fontWeight: '800', color: '#1B2921', marginBottom: '16px', display: 'flex' }}>
              Perhitungan Faraidh
            </div>

            {/* Tirkah Box */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                background: '#F7F6F0',
                borderRadius: '12px',
                padding: '12px 16px',
                border: '1px solid rgba(30, 70, 50, 0.05)',
                marginBottom: '16px',
              }}
            >
              <span style={{ fontSize: '10px', fontWeight: '700', color: 'rgba(27, 41, 33, 0.5)', letterSpacing: '0.5px' }}>HARTA BERSIH (TIRKAH)</span>
              <span style={{ fontSize: '28px', fontWeight: '900', color: '#1E4632', margin: '4px 0 2px 0', display: 'flex' }}>Rp 120.000.000</span>
              <span style={{ fontSize: '9px', color: 'rgba(27, 41, 33, 0.4)' }}>Ahli Waris: Istri, Ibu, &amp; 2 Anak Laki-Laki</span>
            </div>

            {/* Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Row 1: Istri */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: '700', color: '#1B2921' }}>
                  <span>Istri (Dzawil Furud)</span>
                  <span>1/8 (12.5%)</span>
                </div>
                <div style={{ width: '100%', height: '5px', background: '#F1EFE9', borderRadius: '3px', margin: '6px 0', display: 'flex', overflow: 'hidden' }}>
                  <div style={{ width: '12.5%', height: '100%', background: '#C5A059' }} />
                </div>
                <div style={{ fontSize: '12px', fontWeight: '800', color: '#1E4632', alignSelf: 'flex-end', display: 'flex' }}>Rp 15.000.000</div>
              </div>

              {/* Row 2: Ibu */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: '700', color: '#1B2921' }}>
                  <span>Ibu (Dzawil Furud)</span>
                  <span>1/6 (16.67%)</span>
                </div>
                <div style={{ width: '100%', height: '5px', background: '#F1EFE9', borderRadius: '3px', margin: '6px 0', display: 'flex', overflow: 'hidden' }}>
                  <div style={{ width: '16.67%', height: '100%', background: '#C5A059' }} />
                </div>
                <div style={{ fontSize: '12px', fontWeight: '800', color: '#1E4632', alignSelf: 'flex-end', display: 'flex' }}>Rp 20.000.000</div>
              </div>

              {/* Row 3: Anak */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: '700', color: '#1B2921' }}>
                  <span>2 Anak Laki-Laki (Ashabah)</span>
                  <span>Sisa (70.83%)</span>
                </div>
                <div style={{ width: '100%', height: '5px', background: '#F1EFE9', borderRadius: '3px', margin: '6px 0', display: 'flex', overflow: 'hidden' }}>
                  <div style={{ width: '70.83%', height: '100%', background: '#1E4632' }} />
                </div>
                <div style={{ fontSize: '12px', fontWeight: '800', color: '#1E4632', alignSelf: 'flex-end', display: 'flex' }}>Rp 85.000.000</div>
              </div>
            </div>

            {/* Card Footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #F1EFE9', marginTop: '16px', paddingTop: '10px', fontSize: '9px', fontWeight: '800', color: 'rgba(27, 41, 33, 0.4)', letterSpacing: '0.5px' }}>
              <span>RUJUKAN: KHI &amp; SYARIAT</span>
              <span style={{ color: '#1E4632' }}>KALKULASI SAH ✓</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
