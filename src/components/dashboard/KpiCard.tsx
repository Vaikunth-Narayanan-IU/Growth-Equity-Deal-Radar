import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { useCountUp } from '../../hooks/useCountUp'

interface KpiCardProps {
  icon: LucideIcon
  label: string
  value: number
  formatter: (value: number) => string
  hint: string
}

export const KpiCard = ({ icon: Icon, label, value, formatter, hint }: KpiCardProps) => {
  const animatedValue = useCountUp(value)

  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      className="rounded-[26px] border border-white/10 bg-black/20 p-5 shadow-panel backdrop-blur"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">{label}</p>
          <p className="mt-3 font-display text-2xl text-white">{formatter(animatedValue)}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{hint}</p>
        </div>
        <span className="rounded-2xl border border-white/10 bg-white/5 p-3 text-slate-100">
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </motion.div>
  )
}
