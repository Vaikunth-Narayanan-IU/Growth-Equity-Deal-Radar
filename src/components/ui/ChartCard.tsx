import type { ReactNode } from 'react'

interface ChartCardProps {
  title: string
  description?: string
  children: ReactNode
  action?: ReactNode
  className?: string
}

export const ChartCard = ({ title, description, children, action, className }: ChartCardProps) => (
  <div className={`rounded-[30px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur ${className ?? ''}`}>
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">{title}</p>
        {description ? <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{description}</p> : null}
      </div>
      {action}
    </div>
    <div className="mt-6">{children}</div>
  </div>
)
