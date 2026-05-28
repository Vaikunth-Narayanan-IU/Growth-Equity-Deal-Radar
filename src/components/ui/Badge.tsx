import clsx from 'clsx'
import type { ReactNode } from 'react'

interface BadgeProps {
  label: ReactNode
  tone?: 'default' | 'positive' | 'premium' | 'danger' | 'muted'
}

const toneClasses = {
  default: 'border-signal/30 bg-signal/12 text-signal',
  positive: 'border-emerald/30 bg-emerald/12 text-emerald',
  premium: 'border-premium/35 bg-premium/10 text-premium',
  danger: 'border-danger/30 bg-danger/12 text-danger',
  muted: 'border-white/10 bg-white/5 text-slate-300',
}

export const Badge = ({ label, tone = 'default' }: BadgeProps) => (
  <span
    className={clsx(
      'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em]',
      toneClasses[tone],
    )}
  >
    {label}
  </span>
)
