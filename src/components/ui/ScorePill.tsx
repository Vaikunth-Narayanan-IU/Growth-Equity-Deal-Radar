import clsx from 'clsx'
import type { PriorityCategory } from '../../types/company'

interface ScorePillProps {
  score?: number
  category?: PriorityCategory
}

const categoryClasses: Record<PriorityCategory, string> = {
  'Priority Outreach': 'border-emerald/30 bg-emerald/12 text-emerald',
  'Diligence Watchlist': 'border-signal/30 bg-signal/12 text-signal',
  'Market Monitor': 'border-premium/35 bg-premium/10 text-premium',
  'Pass for Now': 'border-danger/25 bg-danger/10 text-danger',
}

export const ScorePill = ({ score, category }: ScorePillProps) => (
  <span
    className={clsx(
      'inline-flex min-w-[88px] items-center justify-center rounded-full border px-3 py-1 text-xs font-semibold',
      category ? categoryClasses[category] : 'border-white/10 bg-white/5 text-white',
    )}
  >
    {score !== undefined ? score.toFixed(1) : category}
  </span>
)
