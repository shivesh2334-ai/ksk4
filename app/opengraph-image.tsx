import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'KSK Advisors — Banking Experience. Business Results.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #040e20 0%, #091a3a 50%, #132b56 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'serif',
        }}
      >
        {/* Gold accent bar */}
        <div style={{ width: 80, height: 4, background: '#C9A84C', borderRadius: 2, marginBottom: 40 }} />

        <div style={{ fontSize: 22, color: '#C9A84C', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 24 }}>
          KSK ADVISORS
        </div>

        <div style={{ fontSize: 60, fontWeight: 700, color: '#ffffff', lineHeight: 1.1, marginBottom: 16 }}>
          Banking Experience.
        </div>
        <div style={{ fontSize: 60, fontWeight: 700, color: '#C9A84C', lineHeight: 1.1, marginBottom: 40 }}>
          Business Results.
        </div>

        <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.55)', maxWidth: 700, lineHeight: 1.5 }}>
          80+ years of institutional banking expertise — DPR, capital syndication, real estate funding & corporate training.
        </div>

        <div style={{ marginTop: 60, display: 'flex', gap: 40 }}>
          {[['80+', 'Years Experience'], ['500+', 'Projects Funded'], ['₹200Cr+', 'Capital Deployed']].map(([val, label]) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#C9A84C' }}>{val}</div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Bottom right */}
        <div style={{ position: 'absolute', bottom: 50, right: 80, fontSize: 16, color: 'rgba(255,255,255,0.25)' }}>
          kskadvisors.in · Indirapuram, Ghaziabad
        </div>
      </div>
    ),
    { ...size }
  );
}
