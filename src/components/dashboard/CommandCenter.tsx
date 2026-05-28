import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Building2,
  FileText,
  Mail,
  Radar,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'
import type { Company } from '../../types/company'
import { formatCompactCurrency, formatNumber } from '../../utils/formatting'
import { Badge } from '../ui/Badge'
import { KpiCard } from './KpiCard'
import { DealFlowNetwork } from '../layout/DealFlowNetwork'

interface CommandCenterProps {
  companies: Company[]
  outreachDraftCount: number
  highestScoringSector: string
  onNavigate: (sectionId: string) => void
}

export const CommandCenter = ({
  companies,
  outreachDraftCount,
  highestScoringSector,
  onNavigate,
}: CommandCenterProps) => {
  const priorityTargets = companies.filter((company) => company.priorityCategory === 'Priority Outreach').length
  const diligenceWatchlist = companies.filter((company) => company.priorityCategory === 'Diligence Watchlist').length
  const averageScore = companies.reduce((sum, company) => sum + company.investmentScore, 0) / Math.max(companies.length, 1)
  const totalArr = companies.reduce((sum, company) => sum + company.estimatedARR, 0)
  const memoReadyTargets = companies.filter((company) => company.pipelineStage === 'Memo Drafted' || company.investmentScore >= 90).length

  return (
    <section id="command-center" className="scroll-mt-32">
      <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[38px] border border-white/10 bg-white/[0.045] p-8 shadow-glow backdrop-blur"
        >
          <div className="pointer-events-none absolute inset-0 bg-hero-radial" />
          <div className="relative">
            <Badge label="Synthetic Internal Workbench" tone="premium" />
            <h2 className="mt-6 max-w-4xl font-display text-4xl leading-tight text-white sm:text-5xl xl:text-6xl">
              Growth Equity Deal Radar
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Synthetic sourcing and screening workbench for growth-stage technology companies.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('company-screener')}
                className="inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Review Target List
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('investment-memo')}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Generate Memo
                <Sparkles className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <KpiCard icon={Building2} label="Companies screened" value={companies.length} formatter={formatNumber} hint="Synthetic growth-stage universe" />
              <KpiCard icon={Target} label="Priority outreach targets" value={priorityTargets} formatter={formatNumber} hint="Highest-ranked first touch candidates" />
              <KpiCard icon={Radar} label="Diligence watchlist companies" value={diligenceWatchlist} formatter={formatNumber} hint="Worth deeper work after initial screen" />
              <KpiCard icon={TrendingUp} label="Average investment score" value={averageScore} formatter={(value) => value.toFixed(1)} hint="Current weighted prioritization output" />
              <KpiCard icon={Activity} label="Total synthetic ARR screened" value={totalArr} formatter={formatCompactCurrency} hint="Aggregate synthetic revenue base" />
              <KpiCard icon={Sparkles} label="Highest-scoring sector" value={0} formatter={() => highestScoringSector} hint="Sector with strongest weighted average score" />
              <KpiCard icon={Mail} label="Founder outreach drafts generated" value={outreachDraftCount} formatter={formatNumber} hint="Deterministic offline drafting engine" />
              <KpiCard icon={FileText} label="Memo-ready targets" value={memoReadyTargets} formatter={formatNumber} hint="Highest-conviction candidates" />
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="rounded-[34px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Deal-flow Network</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Animated representation of signal capture, screening, and diligence conversion across the market map.
                </p>
              </div>
              <Badge label="Always synthetic" tone="muted" />
            </div>
            <div className="mt-4">
              <DealFlowNetwork compact />
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Executive Insight</p>
              <p className="mt-4 text-lg leading-8 text-slate-100">
                The strongest opportunities combine mission-critical workflow software, clear buyer pain, strong retention signals, and practical value creation levers.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                This view emphasizes commercial relevance over abstract novelty.
              </p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Role Alignment</p>
              <p className="mt-4 text-lg leading-8 text-slate-100">
                This project mirrors the work of a technology investing analyst: mapping markets, screening companies, identifying commercial signals, drafting founder outreach, and turning analysis into investment memos.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                Built to demonstrate structured sourcing judgment, not just data visualization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
