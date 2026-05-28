import { ResponsiveContainer, Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'
import type { Company } from '../../types/company'
import { buildSignalsFeed, generateAnalystSignalCards, getSignalStrengthBySector } from '../../utils/signalGenerator'
import { ChartCard } from '../ui/ChartCard'
import { ScorePill } from '../ui/ScorePill'
import { SectionHeader } from '../ui/SectionHeader'
import { Badge } from '../ui/Badge'

interface SignalFeedProps {
  companies: Company[]
  selectedCompany: Company
  onSelectCompany: (company: Company) => void
}

export const SignalFeed = ({ companies, selectedCompany, onSelectCompany }: SignalFeedProps) => {
  const signalsFeed = buildSignalsFeed(companies)
  const signalRichCompanies = [...companies]
    .sort(
      (left, right) =>
        right.signalEvents.reduce((sum, signal) => sum + signal.strength, 0) -
        left.signalEvents.reduce((sum, signal) => sum + signal.strength, 0),
    )
    .slice(0, 6)
  const strengthBySector = getSignalStrengthBySector(companies)
  const analystCards = generateAnalystSignalCards(selectedCompany)

  return (
    <section id="signal-intelligence" className="mt-24 scroll-mt-32">
      <SectionHeader
        eyebrow="Signal Intelligence"
        title="Commercial signal synthesis across the market"
        description="This layer simulates analyst pattern recognition: identifying recent momentum, clustering positive signals, and converting noisy activity into a clearer why-now narrative."
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <ChartCard
          title="Recent Signals Feed"
          description="Synthetic recent events ranked by strength. Click any company to move it into the working target profile."
        >
          <div className="space-y-3">
            {signalsFeed.slice(0, 12).map((signal) => (
              <button
                key={signal.id}
                onClick={() => {
                  const company = companies.find((item) => item.id === signal.companyId)
                  if (company) {
                    onSelectCompany(company)
                  }
                }}
                className="w-full rounded-[22px] border border-white/10 bg-black/20 p-4 text-left transition hover:border-signal/25"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{signal.companyName}</p>
                    <p className="mt-1 text-sm text-slate-400">{signal.type}</p>
                  </div>
                  <div className="text-right">
                    <ScorePill score={signal.strength} />
                    <p className="mt-2 text-xs text-slate-500">{signal.timestampLabel}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{signal.detail}</p>
              </button>
            ))}
          </div>
        </ChartCard>

        <div className="space-y-6">
          <ChartCard
            title="Signal Strength by Sector"
            description="Average strength across the most relevant synthetic signals."
          >
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={strengthBySector}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="sector" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="averageStrength" fill="#60A5FA" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <ChartCard
            title="Top Signal-Rich Companies"
            description="Names showing the strongest combination of recent momentum and signal density."
          >
            <div className="space-y-3">
              {signalRichCompanies.map((company) => (
                <button
                  key={company.id}
                  onClick={() => onSelectCompany(company)}
                  className="flex w-full items-center justify-between rounded-[20px] border border-white/10 bg-black/20 px-4 py-3 text-left transition hover:border-signal/25"
                >
                  <div>
                    <p className="font-medium text-white">{company.companyName}</p>
                    <p className="mt-1 text-sm text-slate-400">{company.subsector}</p>
                  </div>
                  <ScorePill score={company.investmentScore} />
                </button>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <ChartCard title="3 reasons this company is worth a look" description={selectedCompany.companyName}>
          <div className="space-y-3">
            {analystCards.reasons.map((reason) => (
              <div key={reason} className="rounded-[20px] border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300">
                {reason}
              </div>
            ))}
          </div>
        </ChartCard>
        <ChartCard title="2 risks to validate before outreach" description={selectedCompany.companyName}>
          <div className="space-y-3">
            {analystCards.risksToValidate.map((risk) => (
              <div key={risk} className="rounded-[20px] border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300">
                {risk}
              </div>
            ))}
          </div>
        </ChartCard>
        <ChartCard title="Best first diligence question" description={selectedCompany.companyName}>
          <div className="rounded-[20px] border border-white/10 bg-black/20 p-4">
            <Badge label="Analyst cue" tone="premium" />
            <p className="mt-4 text-sm leading-7 text-slate-300">{analystCards.firstDiligenceQuestion}</p>
          </div>
        </ChartCard>
      </div>
    </section>
  )
}
