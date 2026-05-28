import { motion } from 'framer-motion'
import { DealFlowNetwork } from '../layout/DealFlowNetwork'

export const LoadingIntro = () => (
  <motion.div
    className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
  >
    <div className="w-full max-w-4xl px-6 text-center">
      <div className="rounded-[34px] border border-white/10 bg-white/[0.04] p-8 shadow-glow backdrop-blur">
        <DealFlowNetwork />
        <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-slate-500">Initializing</p>
        <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">Initializing Growth Equity Deal Radar...</h2>
        <div className="mx-auto mt-6 h-1.5 w-full max-w-lg overflow-hidden rounded-full bg-white/8">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-signal via-premium to-emerald"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
          />
        </div>
      </div>
    </div>
  </motion.div>
)
