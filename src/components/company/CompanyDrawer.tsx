import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Company } from '../../types/company'
import { formatCompactCurrency, formatMultiple, formatPercentOneDecimal } from '../../utils/formatting'
import { Badge } from '../ui/Badge'
import { ScorePill } from '../ui/ScorePill'

interface CompanyDrawerProps {
  company: Company | null
  onClose: () => void
}

const drawerMetrics = [
  ['Market attractiveness', 'marketAttractiveness'],
  ['Product differentiation', 'productDifferentiation'],
  ['Revenue quality', 'revenueQuality'],
  ['Buyer urgency', 'buyerUrgency'],
  ['AI leverage', 'aiLeverage'],
  ['GTM efficiency', 'gtmEfficiency'],
  ['Founder signal', 'founderSignal'],
  ['Switching costs', 'switchingCosts'],
  ['Competitive intensity', 'competitiveIntensityPenalty'],
  ['Execution risk', 'executionRiskPenalty'],
] as const

export const CompanyDrawer = ({ company, onClose }: CompanyDrawerProps) => (
  <AnimatePresence>
    {company ? (
      <>
        <motion.button
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        <motion.aside
          className="fixed right-0 top-0 z-50 h-screen w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-ink/95 p-6 shadow-2xl"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 190, damping: 25 }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge label={company.priorityCategory} tone={company.priorityCategory === 'Priority Outreach' ? 'positive' : company.priorityCategory === 'Diligence Watchlist' ? 'default' : company.priorityCategory === 'Market Monitor' ? 'premium' : 'danger'} />
                <Badge label={company.pipelineStage} tone="muted" />
                <ScorePill score={company.investmentScore} />
              </div>
              <h3 className="mt-5 font-display text-3xl text-white">{company.companyName}</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-500">
                {company.sector} · {company.subsector} · {company.stage}
              </p>
            </div>
            <button onClick={onClose} className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:bg-white/10">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[22px] border border-white/10 bg-white/[0.045] p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Overview</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{company.productDescription}</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{company.whyNow}</p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/[0.045] p-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Key metrics</p>
              <div className="mt-3 grid gap-3 text-sm text-slate-300">
                <p>ARR: {formatCompactCurrency(company.estimatedARR)}</p>
                <p>Growth: {formatPercentOneDecimal(company.arrGrowthRate)}</p>
                <p>NRR: {formatPercentOneDecimal(company.netRevenueRetention)}</p>
                <p>Gross margin: {formatPercentOneDecimal(company.grossMargin)}</p>
                <p>Rule of 40: {formatPercentOneDecimal(company.ruleOf40)}</p>
                <p>Burn multiple: {formatMultiple(company.burnMultiple)}</p>
                <p>Funding raised: {formatCompactCurrency(company.fundingRaised)}</p>
                <p>Target customer: {company.targetCustomer}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[26px] border border-white/10 bg-white/[0.045] p-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Score breakdown</p>
            <div className="mt-5 space-y-4">
              {drawerMetrics.map(([label, key]) => (
                <div key={key}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-300">{label}</span>
                    <span className="font-semibold text-white">{company.scoreBreakdown[key].toFixed(1)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/8">
                    <motion.div
                      className={`h-full rounded-full ${key.includes('Penalty') ? 'bg-danger' : 'bg-gradient-to-r from-signal to-emerald'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(company.scoreBreakdown[key], 100)}%` }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[26px] border border-white/10 bg-white/[0.045] p-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Signal timeline</p>
              <div className="mt-4 space-y-4">
                {company.signalEvents.map((signal) => (
                  <div key={signal.id} className="rounded-[20px] border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-white">{signal.type}</p>
                      <span className="text-xs text-slate-500">{signal.timestampLabel}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{signal.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-[26px] border border-white/10 bg-white/[0.045] p-5">
                <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Risks</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  {company.keyRisks.map((risk) => (
                    <li key={risk}>{risk}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-white/[0.045] p-5">
                <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Diligence questions</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  {company.diligenceQuestions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-white/[0.045] p-5">
                <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Value creation angles</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  {company.valueCreationAngles.map((angle) => (
                    <li key={angle}>{angle}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.aside>
      </>
    ) : null}
  </AnimatePresence>
)
