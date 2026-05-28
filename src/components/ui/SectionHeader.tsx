import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  description: string
  action?: ReactNode
}

export const SectionHeader = ({ eyebrow, title, description, action }: SectionHeaderProps) => (
  <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{description}</p>
    </motion.div>
    {action}
  </div>
)
