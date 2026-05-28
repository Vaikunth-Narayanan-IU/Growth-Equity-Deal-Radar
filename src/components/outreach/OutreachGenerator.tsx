import { useState } from 'react'
import type { Company, OutreachTone } from '../../types/company'
import { generateOutreachDraft, type OutreachDraft } from '../../utils/outreachGenerator'
import { Badge } from '../ui/Badge'
import { ChartCard } from '../ui/ChartCard'
import { SectionHeader } from '../ui/SectionHeader'

interface OutreachGeneratorProps {
  companies: Company[]
  company: Company
  onSelectCompany: (company: Company) => void
  onDraftGenerated: () => void
}

const tones: OutreachTone[] = ['Casual', 'Investor professional', 'Founder-friendly', 'Concise']

export const OutreachGenerator = ({
  companies,
  company,
  onSelectCompany,
  onDraftGenerated,
}: OutreachGeneratorProps) => {
  const [tone, setTone] = useState<OutreachTone>('Investor professional')
  const [angleIndex, setAngleIndex] = useState(0)
  const [draft, setDraft] = useState<OutreachDraft | null>(null)

  const generateDraft = (nextAngleIndex = angleIndex) => {
    setDraft(generateOutreachDraft(company, tone, nextAngleIndex))
    onDraftGenerated()
  }

  return (
    <section id="founder-outreach" className="mt-24 scroll-mt-32">
      <SectionHeader
        eyebrow="Founder Outreach"
        title="Offline, AI-assisted outreach drafting with founder-level specificity"
        description="The generator simulates how an analyst can turn signal work into a concise founder note, plus a first set of discovery and diligence questions."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <ChartCard title="Draft Controls" description="Select a company and tone, then generate a targeted first-touch note.">
          <div className="space-y-4">
            <select
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none"
              value={company.id}
              onChange={(event) => {
                const nextCompany = companies.find((item) => item.id === event.target.value)
                if (nextCompany) {
                  onSelectCompany(nextCompany)
                  setDraft(null)
                }
              }}
            >
              {companies.slice(0, 40).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.companyName} · {item.priorityCategory}
                </option>
              ))}
            </select>
            <div className="grid gap-3 sm:grid-cols-2">
              {tones.map((toneOption) => (
                <button
                  key={toneOption}
                  onClick={() => setTone(toneOption)}
                  className={`rounded-2xl border px-4 py-3 text-sm transition ${
                    tone === toneOption ? 'border-signal/30 bg-signal/12 text-white' : 'border-white/10 bg-black/20 text-slate-300'
                  }`}
                >
                  {toneOption}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => generateDraft()}
                className="rounded-full border border-signal/30 bg-signal px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Generate outreach
              </button>
              <button
                onClick={() => {
                  const nextAngleIndex = angleIndex + 1
                  setAngleIndex(nextAngleIndex)
                  setDraft(generateOutreachDraft(company, tone, nextAngleIndex))
                  onDraftGenerated()
                }}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Regenerate angle
              </button>
              <button
                onClick={async () => {
                  if (!draft) return
                  await navigator.clipboard.writeText(draft.message)
                }}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Copy to clipboard
              </button>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
              <Badge label="Why this message works" tone="premium" />
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {draft?.whyThisWorks ??
                  'Generated drafts stay short, specific, and grounded in current commercial signals instead of generic flattery.'}
              </p>
            </div>
          </div>
        </ChartCard>

        <div className="space-y-6">
          <ChartCard title="Outreach Draft" description={company.companyName}>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-[24px] border border-white/10 bg-black/20 p-5 font-body text-sm leading-7 text-slate-200">
              {draft?.message ?? 'Generate a draft to view a founder-ready outreach note.'}
            </pre>
          </ChartCard>

          <div className="grid gap-6 lg:grid-cols-3">
            <ChartCard title="3 custom discovery questions">
              <div className="space-y-3">
                {(draft?.discoveryQuestions ?? company.diligenceQuestions.slice(0, 3)).map((question) => (
                  <div key={question} className="rounded-[20px] border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300">
                    {question}
                  </div>
                ))}
              </div>
            </ChartCard>
            <ChartCard title="3 customer/reference questions">
              <div className="space-y-3">
                {(draft?.customerQuestions ?? company.diligenceQuestions.slice(0, 3)).map((question) => (
                  <div key={question} className="rounded-[20px] border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300">
                    {question}
                  </div>
                ))}
              </div>
            </ChartCard>
            <ChartCard title="3 market diligence questions">
              <div className="space-y-3">
                {(draft?.marketQuestions ?? company.diligenceQuestions.slice(0, 3)).map((question) => (
                  <div key={question} className="rounded-[20px] border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300">
                    {question}
                  </div>
                ))}
              </div>
            </ChartCard>
          </div>
        </div>
      </div>
    </section>
  )
}
