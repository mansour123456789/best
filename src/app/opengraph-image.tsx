import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'BEST Conseils — Bureau d’Études et de Suivi des Travaux';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#1B2366',
          color: '#FFFFFF',
          padding: '64px 72px',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '4px solid #EB2D2E',
            paddingBottom: '28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '10px',
                backgroundColor: '#303A96',
                border: '3px solid #FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px',
                fontWeight: 800,
              }}
            >
              B
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '0.04em' }}>
                BEST CONSEILS
              </span>
              <span style={{ fontSize: '18px', color: '#CBD5E1' }}>
                Bureau d&apos;Études et de Suivi des Travaux
              </span>
            </div>
          </div>
          <div
            style={{
              backgroundColor: '#C81E24',
              padding: '10px 22px',
              borderRadius: '6px',
              fontSize: '20px',
              fontWeight: 700,
            }}
          >
            DEPUIS 2006
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div style={{ fontSize: '54px', fontWeight: 800, lineHeight: 1.12 }}>
            Des études d&apos;experts au service de vos infrastructures
          </div>
          <div style={{ fontSize: '26px', color: '#E2E8F0', lineHeight: 1.4 }}>
            Routes &amp; Autoroutes • Ouvrages d&apos;art • Aéroports &amp; Ports • Rail • Hydraulique • Suivi de chantier
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '20px',
            color: '#CBD5E1',
          }}
        >
          <span>Tunisie (Ariana) • Guinée (Conakry) • Afrique • Europe • Asie</span>
          <span style={{ color: '#FF7A7B', fontWeight: 700 }}>www.bestconseils.tn</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
