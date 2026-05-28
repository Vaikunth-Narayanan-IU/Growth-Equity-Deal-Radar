import type { Company } from '../../types/company'
import { generateValueCreationPlan } from '../../utils/valueCreationGenerator'
import { ChartCard } from '../ui/ChartCard'
import { SectionHeader } from '../ui/SectionHeader'

interface ValueCreationPlanProps {
  company: Company
}

export const ValueCreationPlan = ({ company }: ValueCreationPlanProps) => {
  const plan = generateValueCreationPlan(company)

  return (
    <section id="value-creation-plan" className="mt-24 scroll-mt-32">
      <SectionHeader
        eyebrow="Value Creation Plan"
        title="How an investor could help post-investment"
        description="This section shows the operational side of the thesis: what could realistically improve in the first 100 days, what should be targeted over 12 months, and which KPIs merit weekly attention."
      />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <ChartCard title="100-Day Plan" description={`${company.companyName} · ${company.subsector}`}>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] border border-white/10 bg-black/20 p-4">
              <h3 className="font-display text-lg text-white">Days 0–30</h3>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
                {plan.oneHundredDayPlan.days0to30.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-black/20 p-4">
              <h3 className="font-display text-lg text-white">Days 31–60</h3>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
                {plan.oneHundredDayPlan.days31to60.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-black/20 p-4">
              <h3 className="font-display text-lg text-white">Days 61–100</h3>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
                {plan.oneHundredDayPlan.days61to100.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </ChartCard>

        <div className="space-y-6">
          <ChartCard title="12-Month Growth Plan">
            <ul className="space-y-3 text-sm leading-6 text-slate-300">
              {plan.twelveMonthPlan.map((item) => (
                <li key={item} className="rounded-[20px] border border-white/10 bg-black/20 p-4">
                  {item}
                </li>
              ))}
            </ul>
          </ChartCard>

          <ChartCard title="Key KPIs to Track">
            <div className="flex flex-wrap gap-3">
              {plan.kpis.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </ChartCard>

          <ChartCard title="Risks to Manage">
            <ul className="space-y-3 text-sm leading-6 text-slate-300">
              {plan.risksToManage.map((risk) => (
                <li key={risk} className="rounded-[20px] border border-white/10 bg-black/20 p-4">
                  {risk}
                </li>
              ))}
            </ul>
          </ChartCard>
        </div>
      </div>
    </section>
  )
}
