import { motion } from 'framer-motion'
import { ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from 'recharts'
import { sectorDefinitions, type SectorDefinition } from '../../data/sectors'
import type { Company, Sector } from '../../types/company'
import { formatCompactCurrency, formatPercentOneDecimal } from '../../utils/formatting'
import { SectionHeader } from '../ui/SectionHeader'
import { MetricCard } from '../ui/MetricCard'
import { SectorThesisPanel } from './SectorThesisPanel'
import { Badge } from '../ui/Badge'

interface BubbleShapeProps {
  cx?: number
  cy?: number
  payload?: { company: Company; z: number }
  onSelectCompany?: (company: Company) => void
}

const getBubbleColor = (score: number) => {
  if (score >= 85) return '#10B981'
  if (score >= 70) return '#60A5FA'
  if (score >= 55) return '#F5C542'
  return '#F87171'
}

const BubbleShape = ({ cx = 0, cy = 0, payload, onSelectCompany }: BubbleShapeProps) => {
  if (!payload) {
    return null
  }

  const radius = Math.max(8, Math.min(26, payload.z / 4))
  const fill = getBubbleColor(payload.company.investmentScore)

  return (
    <g onClick={() => onSelectCompany?.(payload.company)} className="cursor-pointer">
      <circle cx={cx} cy={cy} r={radius + 6} fill={fill} opacity={0.1} />
      <circle cx={cx} cy={cy} r={radius} fill={fill} opacity={0.72} stroke="rgba(255,255,255,0.5)" strokeWidth={1} />
    </g>
  )
}

interface MarketMapProps {
  companies: Company[]
  sector: Sector
  onChangeSector: (sector: Sector) => void
  onSelectCompany: (company: Company) => void
}

export const MarketMap = ({ companies, sector, onChangeSector, onSelectCompany }: MarketMapProps) => {
  const definition = sectorDefinitions.find((item) => item.sector === sector) as SectorDefinition
  const sectorCompanies = companies.filter((company) => company.sector === sector)
  const scatterData = sectorCompanies.map((company) => ({
    x: definition.subsectors.indexOf(company.subsector) + 1,
    y: company.investmentScore,
    z: company.estimatedARR / 1_000_000,
    company,
  }))

  const averageScore = sectorCompanies.reduce((sum, company) => sum + company.investmentScore, 0) / Math.max(sectorCompanies.length, 1)
  const averageGrowth = sectorCompanies.reduce((sum, company) => sum + company.arrGrowthRate, 0) / Math.max(sectorCompanies.length, 1)
  const averageNrr = sectorCompanies.reduce((sum, company) => sum + company.netRevenueRetention, 0) / Math.max(sectorCompanies.length, 1)
  const priorityTargets = sectorCompanies.filter((company) => company.priorityCategory === 'Priority Outreach').length

  return (
    <section id="market-map" className="mt-24 scroll-mt-32">
      <SectionHeader
        eyebrow="Market Mapping"
        title="Sector heat, subsector density, and emerging priority pockets"
        description="The market map translates a broad growth-stage universe into a structured picture of sector quality, signal density, and where sourcing time should compound."
      />

      <div className="mb-6 flex flex-wrap gap-3">
        {sectorDefinitions.map((item) => (
          <button
            key={item.sector}
            onClick={() => onChangeSector(item.sector)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              item.sector === sector
                ? 'border-signal/30 bg-signal/12 text-white'
                : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {item.sector}
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <motion.div layout className="rounded-[32px] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Bubble Market Map</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Bubble size represents estimated ARR. Bubble color reflects current investment score under the active weighting model.
              </p>
            </div>
            <Badge label={`${sectorCompanies.length} companies`} tone="muted" />
          </div>
          <div className="mt-6 h-[480px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 12, right: 20, left: 0, bottom: 16 }}>
                <XAxis
                  type="number"
                  dataKey="x"
                  domain={[0.5, definition.subsectors.length + 0.5]}
                  tickFormatter={(value) => definition.subsectors[Math.max(0, Number(value) - 1)]}
                  interval={0}
                  angle={-26}
                  textAnchor="end"
                  height={80}
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                  tickLine={false}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  domain={[35, 100]}
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                  tickLine={false}
                />
                <ZAxis type="number" dataKey="z" range={[70, 1000]} />
                <Tooltip
                  cursor={{ stroke: 'rgba(255,255,255,0.08)' }}
                  content={({ active, payload }) => {
                    const company = active ? (payload?.[0]?.payload.company as Company | undefined) : undefined
                    if (!company) {
                      return null
                    }

                    return (
                      <div className="max-w-sm rounded-2xl border border-white/10 bg-ink/95 p-4 shadow-panel">
                        <p className="font-semibold text-white">{company.companyName}</p>
                        <p className="mt-1 text-sm text-slate-400">
                          {company.sector} · {company.subsector}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-slate-300">{company.productDescription}</p>
                        <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
                          <span>Score {company.investmentScore.toFixed(1)}</span>
                          <span>ARR {formatCompactCurrency(company.estimatedARR)}</span>
                          <span>NRR {formatPercentOneDecimal(company.netRevenueRetention)}</span>
                        </div>
                      </div>
                    )
                  }}
                />
                <Scatter
                  data={scatterData}
                  shape={(props: BubbleShapeProps) => <BubbleShape {...props} onSelectCompany={onSelectCompany} />}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <MetricCard label="Average score" value={averageScore.toFixed(1)} hint="Weighted sector average" />
            <MetricCard label="Average growth" value={`${averageGrowth.toFixed(1)}%`} hint="Median-style directional growth view" accent="green" />
            <MetricCard label="Average NRR" value={`${averageNrr.toFixed(1)}%`} hint="Synthetic revenue durability signal" />
            <MetricCard label="Priority targets" value={`${priorityTargets}`} hint="Companies above 85 score" accent="gold" />
          </div>
          <SectorThesisPanel definition={definition} />
        </div>
      </div>
    </section>
  )
}
