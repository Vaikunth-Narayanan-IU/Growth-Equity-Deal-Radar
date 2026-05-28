import { motion } from 'framer-motion'
import { pipelineStages, sectorDefinitions } from '../../data/sectors'
import type { Company, Sector } from '../../types/company'
import { ScorePill } from '../ui/ScorePill'
import { Badge } from '../ui/Badge'
import { SectionHeader } from '../ui/SectionHeader'

interface DealPipelineProps {
  companies: Company[]
  sectorFilter: Sector | 'All'
  onChangeSectorFilter: (sector: Sector | 'All') => void
  onSelectCompany: (company: Company) => void
}

export const DealPipeline = ({
  companies,
  sectorFilter,
  onChangeSectorFilter,
  onSelectCompany,
}: DealPipelineProps) => {
  const visibleCompanies = sectorFilter === 'All' ? companies : companies.filter((company) => company.sector === sectorFilter)

  return (
    <section id="deal-pipeline" className="mt-24 scroll-mt-32">
      <SectionHeader
        eyebrow="Deal Pipeline"
        title="Current synthetic workflow from first signal to memo-ready"
        description="The pipeline translates prioritization into sequencing. It answers which companies deserve immediate founder outreach, where to spend diligence time, and what to keep on passive watch."
        action={
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onChangeSectorFilter('All')}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                sectorFilter === 'All' ? 'border-signal/30 bg-signal/12 text-white' : 'border-white/10 bg-white/5 text-slate-300'
              }`}
            >
              All sectors
            </button>
            {sectorDefinitions.map((definition) => (
              <button
                key={definition.sector}
                onClick={() => onChangeSectorFilter(definition.sector)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  sectorFilter === definition.sector
                    ? 'border-signal/30 bg-signal/12 text-white'
                    : 'border-white/10 bg-white/5 text-slate-300'
                }`}
              >
                {definition.sector}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-7">
        {pipelineStages.map((stage) => {
          const stageCompanies = visibleCompanies.filter((company) => company.pipelineStage === stage).slice(0, 6)

          return (
            <div key={stage} className="rounded-[28px] border border-white/10 bg-white/[0.045] p-4 shadow-panel backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg text-white">{stage}</h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  {visibleCompanies.filter((company) => company.pipelineStage === stage).length}
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {stageCompanies.map((company) => (
                  <motion.button
                    layout
                    whileHover={{ y: -4 }}
                    key={company.id}
                    onClick={() => onSelectCompany(company)}
                    className="w-full rounded-[22px] border border-white/10 bg-black/20 p-4 text-left transition hover:border-signal/25"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-white">{company.companyName}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500">{company.sector}</p>
                      </div>
                      <ScorePill score={company.investmentScore} />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-300 line-clamp-3">{company.whyNow}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge label={company.recommendedNextStep} tone="muted" />
                      <Badge label={company.outreachStatus} tone="default" />
                    </div>
                  </motion.button>
                ))}
                {stageCompanies.length === 0 ? <p className="text-sm text-slate-500">No companies in this stage under the current sector view.</p> : null}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
