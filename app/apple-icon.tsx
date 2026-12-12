import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F5F5F0',
          padding: '18px',
        }}
      >
        <div
          style={{
            width: '132px',
            height: '132px',
            background: '#111110',
            boxShadow: '12px 12px 0 #FF4A1C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'monospace',
            fontWeight: 900,
            fontSize: '64px',
            letterSpacing: '-0.06em',
          }}
        >
          <span style={{ color: '#F5F5F0' }}>&gt;</span>
          <span style={{ color: '#FF4A1C' }}>_</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
