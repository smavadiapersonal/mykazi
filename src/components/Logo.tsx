import Link from 'next/link'

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="6" y="8" width="11" height="48" rx="3.5" fill="currentColor" />
      <path d="M25 34 L36 46 L57 12" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Kazi home">
      <LogoMark />
      <span className="logo-word">
        kazi<span>.ai</span>
      </span>
    </Link>
  )
}
