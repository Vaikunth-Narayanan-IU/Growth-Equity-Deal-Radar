import { motion } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Company } from '../../types/company'
import type { PriorityWeights } from '../../types/scoring'
import { ChartCard } from '../ui/ChartCard'
import { ScorePill } from '../ui/ScorePill'
import { SectionHeader } from '../ui/SectionHeader'
import { SliderControl } from '../ui/SliderControl'

interface PriorityEngineProps {
  companies: Company[]
  selectedCompany: Company
  weights: PriorityWeights
  onChangeWeights: (weights: PriorityWeights) => void
  onSelectCompany: (company: Company) => void
}

const sliderMeta: Array<{
  key: keyof PriorityWeights
  label: string
  description: string
}> = [
  { key: 'marketAttractiveness', label: 'Market attractiveness', description: 'How strongly the category is pulling today.' },
  { key: 'productDifferentiation', label: 'Product differentiation', description: 'Quality of technical and workflow edge.' },
  { key: 'revenueQuality', label: 'Revenue quality', description: 'Durability of margins, retention, and cohort behavior.' },
  { key: 'buyerUrgency', label: 'Buyer urgency', description: 'How acute and budgeted the problem appears.' },
  { key: 'aiLeverage', label: 'AI leverage', description: 'Practical ability to turn AI into product and GTM advantage.' },
  { key: 'gtmEfficiency', label: 'GTM efficiency', description: 'Quality of growth versus commercial spend.' },
  { key: 'founderSignal', label: 'Founder signal', description: 'Execution credibility and founder-led momentum.' },
  { key: 'switchingCosts', label: 'Switching costs', description: 'Durability once the product is embedded.' },
  { key: 'valueCreationPotential', label: 'Value creation potential', description: 'How much a sponsor could improve the business post-investment.' },
  { key: 'competitiveIntensityPenalty', label: 'Competitive intensity penalty', description: 'Penalty for crowded markets and bundled alternatives.' },
  { key: 'executionRiskPenalty', label: 'Execution risk penalty', description: 'Penalty for scaling and product complexity risk.' },
  { key: 'burnMultiplePenalty', label: 'Burn multiple penalty', description: 'Penalty for weaker capital efficiency.' },
]

const chartColors = ['#10B981', '#60A5FA', '#F5C542', '#F87171']

export const PriorityEngine = ({
  companies,
  selectedCompany,
  weights,
  onChangeWeights,
  onSelectCompany,
}: PriorityEngineProps) => {
  const topCompanies = companies.slice(0, 15)
  const categoryDistribution = Object.entries(
    companies.reduce<Record<string, number>>((accumulator, company) => {
      accumulator[company.priorityCategory] = (accumulator[company.priorityCategory] ?? 0) + 1
      return accumulator
    }, {}),
  ).map(([name, value]) => ({ name, value }))

  const radarData = [
    { driver: 'Market', value: selectedCompany.scoreBreakdown.marketAttractiveness },
    { driver: 'Product', value: selectedCompany.scoreBreakdown.productDifferentiation },
    { driver: 'Revenue', value: selectedCompany.scoreBreakdown.revenueQuality },
    { driver: 'Urgency', value: selectedCompany.scoreBreakdown.buyerUrgency },
    { driver: 'AI', value: selectedCompany.scoreBreakdown.aiLeverage },
    { driver: 'GTM', value: selectedCompany.scoreBreakdown.gtmEfficiency },
    { driver: 'Founder', value: selectedCompany.scoreBreakdown.founderSignal },
    { driver: 'Switching', value: selectedCompany.scoreBreakdown.switchingCosts },
  ]

  return (
    <section id="priority-engine" className="mt-24 scroll-mt-32">
      <SectionHeader
        eyebrow="Priority Engine"
        title="Transparent scoring model for outreach and diligence prioritization"
        description="This score is not a valuation model. It is a prioritization framework to help an analyst decide where to spend sourcing and diligence time first."
      />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <ChartCard
          title="Scoring Weights"
          description="Adjust the model and watch rankings reorder in real time."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {sliderMeta.map((item) => (
              <SliderControl
                key={item.key}
                label={item.label}
                value={weights[item.key]}
                description={item.description}
                max={item.key.includes('Penalty') ? 12 : 30}
                onChange={(value) => onChangeWeights({ ...weights, [item.key]: value })}
              />
            ))}
          </div>
        </ChartCard>

        <div className="space-y-6">
          <ChartCard title="Top 15 Ranked Companies" description="Dynamic ranking under the active weight mix.">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topCompanies.map((company) => ({ name: company.companyName, score: company.investmentScore }))}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} interval={0} angle={-20} textAnchor="end" height={60} />
                  <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#60A5FA" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Selected Company Driver Radar" description={selectedCompany.companyName}>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.12)" />
                    <PolarAngleAxis dataKey="driver" tick={{ fill: '#CBD5E1', fontSize: 11 }} />
                    <Radar dataKey="value" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
            <ChartCard title="Priority Category Distribution">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryDistribution} dataKey="value" nameKey="name" innerRadius={56} outerRadius={92} paddingAngle={4}>
                      {categoryDistribution.map((entry, index) => (
                        <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>
        </div>
      </div>

      <ChartCard
        className="mt-6"
        title="Live Ranking Order"
        description="Animated list view showing how ranking changes as the model is adjusted."
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {topCompanies.slice(0, 12).map((company, index) => (
            <motion.button
              layout
              key={company.id}
              onClick={() => onSelectCompany(company)}
              className="flex items-center justify-between rounded-[20px] border border-white/10 bg-black/20 px-4 py-4 text-left transition hover:border-signal/25"
            >
              <div>
                <p className="font-medium text-white">
                  {index + 1}. {company.companyName}
                </p>
                <p className="mt-1 text-sm text-slate-400">{company.subsector}</p>
              </div>
              <ScorePill score={company.investmentScore} />
            </motion.button>
          ))}
        </div>
      </ChartCard>
    </section>
  )
}
