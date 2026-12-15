import { ImageResponse } from 'next/og'

export const alt = 'Kazi: AI automation for small businesses. Consider it done.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#0E1424', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 96 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <svg width="120" height="120" viewBox="0 0 64 64">
            <rect x="6" y="8" width="11" height="48" rx="3.5" fill="#ffffff" />
            <path d="M25 34 L36 46 L57 12" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: 'flex', fontSize: 120, fontWeight: 700, color: '#ffffff', letterSpacing: -4 }}>
            kazi<span style={{ color: '#10B981' }}>.ai</span>
          </div>
        </div>
        <div style={{ display: 'flex', marginTop: 48, fontSize: 44, color: '#C4CAD6' }}>AI that takes the repetitive work off small-business teams.</div>
        <div style={{ display: 'flex', marginTop: 20, fontSize: 44, color: '#10B981' }}>Consider it done.</div>
      </div>
    ),
    size,
  )
}
