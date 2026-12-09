import type { ReactNode } from 'react'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

const buttonBase =
  'inline-flex items-center justify-center rounded-xl px-5 py-3 text-[15px] font-semibold transition-colors'

export const buttonStyles = {
  // On light backgrounds
  dark: `${buttonBase} bg-night text-white hover:bg-charcoal`,
  outlineDark: `${buttonBase} border border-ink text-ink hover:bg-ink hover:text-paper`,
  // On dark backgrounds
  light: `${buttonBase} bg-white text-ink hover:bg-paper-2`,
  outlineLight: `${buttonBase} border border-white/60 text-white hover:border-white hover:bg-white/10`,
}

export const headingStyles = 'font-serif font-normal leading-[1.05] tracking-[-0.01em] text-balance'
