import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string
  hint?: string
  icon?: LucideIcon
  accent?: 'blue' | 'green' | 'gold'
}

const accentMap = {
  blue: 'from-signal/25 to-transparent text-signal',
  green: 'from-emerald/25 to-transparent text-emerald',
  gold: 'from-premium/25 to-transparent text-premium',
}

export const MetricCard = ({ label, value, hint, icon: Icon, accent = 'blue' }: MetricCardProps) => (
  <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.045] p-5 shadow-panel backdrop-blur">
    <div className={clsx('absolute inset-x-0 top-0 h-px bg-gradient-to-r', accentMap[accent])} />
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">{label}</p>
        <p className="mt-3 font-display text-2xl text-white">{value}</p>
        {hint ? <p className="mt-2 text-sm leading-6 text-slate-400">{hint}</p> : null}
      </div>
      {Icon ? (
        <span className="rounded-2xl border border-white/10 bg-black/20 p-3 text-slate-200">
          <Icon className="h-5 w-5" />
        </span>
      ) : null}
    </div>
  </div>
)
