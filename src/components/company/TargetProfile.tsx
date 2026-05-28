import { ArrowRight, BarChart3, FileText, Mail } from 'lucide-react'
import type { Company } from '../../types/company'
import { formatCompactCurrency, formatPercentOneDecimal } from '../../utils/formatting'
import { Badge } from '../ui/Badge'
import { MetricCard } from '../ui/MetricCard'
import { ScorePill } from '../ui/ScorePill'
import { SectionHeader } from '../ui/SectionHeader'

interface TargetProfileProps {
  company: Company
  onOpenDrawer: () => void
  onNavigate: (sectionId: string) => void
}

const metricBars = [
  ['Market attractiveness', 'marketAttractiveness'],
  ['Product differentiation', 'productDifferentiation'],
  ['Revenue quality', 'revenueQuality'],
  ['Buyer urgency', 'buyerUrgency'],
  ['AI leverage', 'aiLeverage'],
  ['GTM efficiency', 'gtmEfficiency'],
  ['Founder signal', 'founderSignal'],
  ['Switching costs', 'switchingCosts'],
  ['Competitive risk', 'competitiveIntensityPenalty'],
  ['Execution risk', 'executionRiskPenalty'],
] as const

export const TargetProfile = ({ company, onOpenDrawer, onNavigate }: TargetProfileProps) => (
  <section id="target-profile" className="mt-24 scroll-mt-32">
    <SectionHeader
      eyebrow="Target Profile"
      title="Selected company profile for outreach, diligence, and memo work"
      description="This panel is the working target sheet. It keeps the core commercial narrative, operating metrics, score drivers, and diligence prompts in one place."
      action={
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('founder-outreach')}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Founder Outreach
            <Mail className="h-4 w-4" />
          </button>
          <button
            onClick={() => onNavigate('investment-memo')}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Investment Memo
            <FileText className="h-4 w-4" />
          </button>
          <button
            onClick={onOpenDrawer}
            className="inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            Open Full Drawer
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      }
    />

    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <Badge label={company.priorityCategory} tone={company.priorityCategory === 'Priority Outreach' ? 'positive' : company.priorityCategory === 'Diligence Watchlist' ? 'default' : company.priorityCategory === 'Market Monitor' ? 'premium' : 'danger'} />
          <Badge label={company.pipelineStage} tone="muted" />
          <ScorePill score={company.investmentScore} />
        </div>
        <h3 className="mt-5 font-display text-3xl text-white">{company.companyName}</h3>
        <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-500">
          {company.sector} · {company.subsector} · {company.stage}
        </p>
        <p className="mt-5 text-base leading-7 text-slate-300">{company.productDescription}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <MetricCard label="Target customer" value={company.targetCustomer} hint="Primary buyer profile today" />
          <MetricCard label="Commercial pain point" value={company.commercialPainPoint} hint="Workflow pressure that creates urgency" accent="gold" />
          <MetricCard label="Estimated ARR" value={formatCompactCurrency(company.estimatedARR)} hint={`${formatPercentOneDecimal(company.arrGrowthRate)} growth`} accent="green" />
          <MetricCard label="Retention profile" value={`${formatPercentOneDecimal(company.netRevenueRetention)} NRR`} hint={`${formatPercentOneDecimal(company.grossMargin)} gross margin`} />
        </div>

        <div className="mt-8 rounded-[26px] border border-white/10 bg-black/20 p-5">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-signal" />
            <h4 className="font-display text-xl text-white">Why now</h4>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">{company.whyNow}</p>
        </div>
      </div>

      <div className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur">
        <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Score Breakdown</p>
        <div className="mt-6 space-y-4">
          {metricBars.map(([label, key]) => {
            const value = company.scoreBreakdown[key]
            const isPenalty = key.includes('Penalty')
            return (
              <div key={key}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-300">{label}</span>
                  <span className="font-semibold text-white">{value.toFixed(1)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/8">
                  <div
                    className={`h-full rounded-full ${isPenalty ? 'bg-danger' : 'bg-gradient-to-r from-signal to-emerald'}`}
                    style={{ width: `${Math.min(value, 100)}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-8 rounded-[24px] border border-white/10 bg-black/20 p-5">
          <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Top current signals</p>
          <div className="mt-4 space-y-3">
            {company.signalEvents.slice(0, 4).map((signal) => (
              <div key={signal.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-white">{signal.type}</p>
                  <ScorePill score={signal.strength} />
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-400">{signal.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)
