import React from 'react'

const Mark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect x="6" y="8" width="11" height="48" rx="3" fill="currentColor" />
    <path d="M24 34 L35 46 L56 12" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Logo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--theme-text)' }}>
    <Mark size={40} />
    <span style={{ fontFamily: 'Space Grotesk, Inter, sans-serif', fontWeight: 600, fontSize: 34, letterSpacing: '-0.02em' }}>
      kazi<span style={{ color: '#10B981' }}>.ai</span>
    </span>
  </div>
)

export const Icon = () => (
  <span style={{ color: 'var(--theme-text)', display: 'inline-flex' }}>
    <Mark size={24} />
  </span>
)
